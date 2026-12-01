import { createServer } from "node:http";
const LABEL = /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/;
function normalizeName(input) {
  let v = input.trim().toLowerCase();
  v = v.replace(/^https?:\/\//, "").replace(/^www\./, "").split("/")[0];
  if (v.endsWith(".co.zw")) {
    v = v.slice(0, -".co.zw".length);
  }
  if (!LABEL.test(v) || v.slice(2, 4) === "--") {
    return null;
  }
  return `${v}.co.zw`;
}
function json(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store" }
  });
}
async function handleDomainCheck(request, env) {
  const url = new URL(request.url);
  const domain = normalizeName(url.searchParams.get("name") ?? "");
  if (!domain) {
    return json(
      { status: "error", code: "invalid", message: "Use letters, numbers and hyphens only, with no hyphen at the start or end." },
      400
    );
  }
  const key = env.NAME_CO_ZW_API_KEY;
  if (!key) {
    console.error("domain-check: NAME_CO_ZW_API_KEY is not set");
    return json({ domain, status: "error", code: "unavailable", message: "Domain search is temporarily unavailable." }, 503);
  }
  const base = (env.NAME_CO_ZW_API_URL || "https://api.name.co.zw/v1").replace(/\/+$/, "");
  try {
    const upstream = await fetch(`${base}/domains/${encodeURIComponent(domain)}`, {
      method: "HEAD",
      headers: { "API-Key": key },
      signal: AbortSignal.timeout(6e3)
    });
    if (upstream.ok) {
      const available = upstream.headers.get("domain-available")?.trim().toLowerCase();
      if (available === "true") return json({ domain, status: "available" });
      if (available === "false") return json({ domain, status: "taken" });
      console.error(`domain-check: missing DOMAIN-AVAILABLE header for ${domain} (got ${JSON.stringify(available)})`);
    } else if (upstream.status === 400 || upstream.status === 422) {
      return json({ domain, status: "error", code: "invalid", message: "That name can't be registered as a .co.zw domain." }, 400);
    } else if (upstream.status === 429) {
      return json({ domain, status: "error", code: "busy", message: "Lots of searches right now. Please try again in a moment." }, 429);
    } else {
      console.error(`domain-check: unexpected upstream status ${upstream.status} for ${domain}`);
    }
    return json({ domain, status: "error", code: "unavailable", message: "We couldn't check that right now." }, 502);
  } catch (err) {
    console.error("domain-check: upstream request failed", err);
    return json({ domain, status: "error", code: "unavailable", message: "We couldn't check that right now." }, 502);
  }
}
const PORT = Number(process.env.PORT) || 3e3;
const RATE_LIMIT = Number(process.env.DOMAIN_API_RATE_LIMIT) || 30;
const RATE_WINDOW_MS = 6e4;
const hits = /* @__PURE__ */ new Map();
const ALLOWED_ORIGINS = new Set(
  (process.env.ALLOWED_ORIGINS || "https://kuber.co.zw,https://www.kuber.co.zw").split(",").map((o) => o.trim().replace(/\/+$/, "")).filter(Boolean)
);
function applyCors(req, res) {
  const origin = req.headers.origin;
  res.setHeader("Vary", "Origin");
  if (origin && (ALLOWED_ORIGINS.has(origin) || ALLOWED_ORIGINS.has("*"))) {
    res.setHeader("Access-Control-Allow-Origin", origin);
    res.setHeader("Access-Control-Allow-Methods", "GET, HEAD, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Accept, Content-Type");
    res.setHeader("Access-Control-Max-Age", "86400");
  }
}
function clientIp(req) {
  const real = req.headers["x-real-ip"];
  const forwarded = req.headers["x-forwarded-for"];
  const firstForwarded = (Array.isArray(forwarded) ? forwarded[0] : forwarded)?.split(",")[0]?.trim();
  return (Array.isArray(real) ? real[0] : real) || firstForwarded || req.socket.remoteAddress || "unknown";
}
function overLimit(ip) {
  const now = Date.now();
  const entry = hits.get(ip);
  if (!entry || entry.resetAt <= now) {
    hits.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return false;
  }
  entry.count += 1;
  return entry.count > RATE_LIMIT;
}
setInterval(() => {
  const now = Date.now();
  for (const [ip, e] of hits) if (e.resetAt <= now) hits.delete(ip);
}, RATE_WINDOW_MS).unref();
function send(res, status, body, type = "application/json") {
  res.writeHead(status, { "Content-Type": type, "Cache-Control": "no-store" });
  res.end(body);
}
const server = createServer(async (req, res) => {
  const url = new URL(req.url ?? "/", "http://localhost");
  if (url.pathname === "/healthz") return send(res, 200, "ok\n", "text/plain");
  applyCors(req, res);
  if (req.method === "OPTIONS") {
    res.writeHead(204);
    return res.end();
  }
  if (url.pathname !== "/api/domain-check") {
    return send(res, 404, JSON.stringify({ status: "error", code: "not_found", message: "Not found." }));
  }
  if (req.method !== "GET" && req.method !== "HEAD") {
    res.setHeader("Allow", "GET, HEAD");
    return send(res, 405, JSON.stringify({ status: "error", code: "method", message: "Method not allowed." }));
  }
  if (overLimit(clientIp(req))) {
    res.setHeader("Retry-After", "60");
    return send(
      res,
      429,
      JSON.stringify({ status: "error", code: "busy", message: "Lots of searches right now. Please try again in a moment." })
    );
  }
  try {
    const response = await handleDomainCheck(new Request(url), process.env);
    send(res, response.status, await response.text(), response.headers.get("Content-Type") ?? "application/json");
  } catch (err) {
    console.error("domain-api: unhandled error", err);
    send(res, 500, JSON.stringify({ status: "error", code: "unavailable", message: "We couldn't check that right now." }));
  }
});
server.listen(PORT, () => {
  if (!process.env.NAME_CO_ZW_API_KEY) console.warn("domain-api: NAME_CO_ZW_API_KEY is not set; searches will fail");
  console.log(`domain-api: listening on port ${PORT}`);
});
for (const signal of ["SIGTERM", "SIGINT"]) {
  process.on(signal, () => server.close(() => process.exit(0)));
}

/**
 * Small Node server for the Docker/VPS deploy. It answers the domain search API only;
 * nginx in the website container serves the site and forwards /api/ here.
 *
 *   GET /api/domain-check?name=acme   -> same JSON as the Vercel function (api/domain-check.ts)
 *   GET /healthz                      -> "ok" (Docker health check)
 *
 * No dependencies: built with `npm run build:api` into dist-server/domain-api.js and run
 * with plain `node`. Reads NAME_CO_ZW_API_KEY (and optional NAME_CO_ZW_API_URL) from the
 * environment. The key never reaches the browser. ALLOWED_ORIGINS (comma-separated) sets which
 * sites may call it from the browser; defaults to https://kuber.co.zw and https://www.kuber.co.zw.
 */

import { createServer, type IncomingMessage, type ServerResponse } from "node:http";
import { handleDomainCheck } from "../api/domain-check";

const PORT = Number(process.env.PORT) || 3000;

// Each search calls the registrar, so cap searches per visitor. Generous for people, stops scripts.
const RATE_LIMIT = Number(process.env.DOMAIN_API_RATE_LIMIT) || 30; // requests
const RATE_WINDOW_MS = 60_000; // per minute
const hits = new Map<string, { count: number; resetAt: number }>();

// The site calls this API cross-origin (e.g. www.kuber.co.zw -> api.kuber.co.zw), so allow those origins.
const ALLOWED_ORIGINS = new Set(
  (process.env.ALLOWED_ORIGINS || "https://kuber.co.zw,https://www.kuber.co.zw")
    .split(",")
    .map((o) => o.trim().replace(/\/+$/, ""))
    .filter(Boolean),
);

function applyCors(req: IncomingMessage, res: ServerResponse) {
  const origin = req.headers.origin;
  res.setHeader("Vary", "Origin");
  if (origin && (ALLOWED_ORIGINS.has(origin) || ALLOWED_ORIGINS.has("*"))) {
    res.setHeader("Access-Control-Allow-Origin", origin);
    res.setHeader("Access-Control-Allow-Methods", "GET, HEAD, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Accept, Content-Type");
    res.setHeader("Access-Control-Max-Age", "86400");
  }
}

function clientIp(req: IncomingMessage): string {
  // nginx in the website container sets X-Real-IP; other reverse proxies set X-Forwarded-For
  const real = req.headers["x-real-ip"];
  const forwarded = req.headers["x-forwarded-for"];
  const firstForwarded = (Array.isArray(forwarded) ? forwarded[0] : forwarded)?.split(",")[0]?.trim();
  return (Array.isArray(real) ? real[0] : real) || firstForwarded || req.socket.remoteAddress || "unknown";
}

function overLimit(ip: string): boolean {
  const now = Date.now();
  const entry = hits.get(ip);
  if (!entry || entry.resetAt <= now) {
    hits.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return false;
  }
  entry.count += 1;
  return entry.count > RATE_LIMIT;
}

// Forget old visitors so the map can't grow without limit
setInterval(() => {
  const now = Date.now();
  for (const [ip, e] of hits) if (e.resetAt <= now) hits.delete(ip);
}, RATE_WINDOW_MS).unref();

function send(res: ServerResponse, status: number, body: string, type = "application/json") {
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
      JSON.stringify({ status: "error", code: "busy", message: "Lots of searches right now. Please try again in a moment." }),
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

// Let Docker stop the container cleanly
for (const signal of ["SIGTERM", "SIGINT"] as const) {
  process.on(signal, () => server.close(() => process.exit(0)));
}

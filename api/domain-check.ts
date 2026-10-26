/**
 * GET /api/domain-check?name=acme   (or name=acme.co.zw)
 *
 * Checks a .co.zw domain with the name.co.zw registrar API:
 *   HEAD https://api.name.co.zw/domains/{domain_name}
 *
 * The API key stays on the server. The browser only ever talks to this endpoint.
 *
 * Environment variables (set in Vercel > Project > Settings > Environment Variables):
 *   NAME_CO_ZW_API_KEY      required
 *   NAME_CO_ZW_API_URL      optional, default https://api.name.co.zw
 *   NAME_CO_ZW_AUTH_HEADER  optional, default "Authorization"   (e.g. "X-API-Key")
 *   NAME_CO_ZW_AUTH_SCHEME  optional, default "Bearer"          (use "none" to send the bare key)
 *
 * ASSUMPTION to confirm against the registrar's docs (none are public):
 *   200 / 204 = domain exists (taken), 404 = not found (available).
 * Change `statusFor` below if the API signals availability differently.
 */

import { normalizeName } from "../src/lib/domain";

type Env = Record<string, string | undefined>;
type Status = "available" | "taken" | "error";

function statusFor(httpStatus: number): Status | "config" | "busy" | "invalid" | "other" {
  if (httpStatus === 200 || httpStatus === 204) return "taken";
  if (httpStatus === 404) return "available";
  if (httpStatus === 401 || httpStatus === 403) return "config";
  if (httpStatus === 429) return "busy";
  if (httpStatus === 400 || httpStatus === 422) return "invalid";
  return "other";
}

function json(body: Record<string, unknown>, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
  });
}

export async function handleDomainCheck(request: Request, env: Env): Promise<Response> {
  const url = new URL(request.url);
  const name = normalizeName(url.searchParams.get("name") ?? "");
  if (!name) {
    return json(
      { status: "error", code: "invalid", message: "Use letters, numbers and hyphens only, with no hyphen at the start or end." },
      400,
    );
  }
  const domain = `${name}.co.zw`;

  const key = env.NAME_CO_ZW_API_KEY;
  if (!key) {
    console.error("domain-check: NAME_CO_ZW_API_KEY is not set");
    return json({ domain, status: "error", code: "unavailable", message: "Domain search is temporarily unavailable." }, 503);
  }

  console.log(`domain-check: checking ${domain} with key ${key ? "set" : "not set"}`);

  const base = (env.NAME_CO_ZW_API_URL || "https://api.name.co.zw").replace(/\/+$/, "");
  const headerName = env.NAME_CO_ZW_AUTH_HEADER || "Authorization";
  const scheme = env.NAME_CO_ZW_AUTH_SCHEME ?? "Bearer";
  const headerValue = scheme && scheme.toLowerCase() !== "none" ? `${scheme} ${key}` : key;

  console.log(`domain-check: checking ${domain} against ${base} with header ${headerName}: ${headerValue}`);
  try {
    const upstream = await fetch(`${base}/domains/${encodeURIComponent(domain)}`, {
      method: "HEAD",
      headers: { [headerName]: headerValue },
      signal: AbortSignal.timeout(6000),
    });
    const outcome = statusFor(upstream.status);

    if (outcome === "available" || outcome === "taken") return json({ domain, status: outcome });
    if (outcome === "invalid") return json({ domain, status: "error", code: "invalid", message: "That name can't be registered as a .co.zw domain." }, 400);
    if (outcome === "busy") return json({ domain, status: "error", code: "busy", message: "Lots of searches right now. Please try again in a moment." }, 429);

    // Auth/config problems and unexpected statuses are logged, never shown to visitors.
    console.error(`domain-check: unexpected upstream status ${upstream.status} (${outcome}) for ${domain}`);
    return json({ domain, status: "error", code: "unavailable", message: "We couldn't check that right now." }, 502);
  } catch (err) {
    console.error("domain-check: upstream request failed", err);
    return json({ domain, status: "error", code: "unavailable", message: "We couldn't check that right now." }, 502);
  }
}

// Vercel Function entry (Web Standard handler)
export function GET(request: Request): Promise<Response> {
  return handleDomainCheck(request, process.env);
}

/**
 * GET /api/domain-check?name=acme   (or name=acme.co.zw)
 *
 * Checks a .co.zw domain with the name.co.zw registrar API (spec: https://api.name.co.zw/):
 *   HEAD https://api.name.co.zw/v1/domains/{domain_name}
 *   Header:   API-Key: <key>
 *   Response: 200 with header DOMAIN-AVAILABLE: true | false
 *
 * The API key stays on the server. The browser only ever talks to this endpoint.
 *
 * Environment variables (set in Vercel > Project > Settings > Environment Variables):
 *   NAME_CO_ZW_API_KEY   required (never prefix with VITE_, that would ship it to the browser)
 *   NAME_CO_ZW_API_URL   optional, default https://api.name.co.zw/v1
 */

import { normalizeName } from "../src/lib/domain";

type Env = Record<string, string | undefined>;

function json(body: Record<string, unknown>, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
  });
}

export async function handleDomainCheck(request: Request, env: Env): Promise<Response> {
  const url = new URL(request.url);
  // normalizeName returns the full domain, e.g. "acme.co.zw"
  const domain = normalizeName(url.searchParams.get("name") ?? "");
  if (!domain) {
    return json(
      { status: "error", code: "invalid", message: "Use letters, numbers and hyphens only, with no hyphen at the start or end." },
      400,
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
      signal: AbortSignal.timeout(6000),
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
      // Auth/config problems (401/403/404) and unexpected statuses are logged, never shown to visitors.
      console.error(`domain-check: unexpected upstream status ${upstream.status} for ${domain}`);
    }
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

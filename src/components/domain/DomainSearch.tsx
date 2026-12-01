import { useEffect, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { AlertCircle, ArrowRight, Check, Loader2, Mail, Search, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { normalizeName } from "@/lib/domain";

type Result =
  | { kind: "available"; domain: string }
  | { kind: "taken"; domain: string; suggestions: string[] }
  | { kind: "error"; message: string };

const SUFFIX = ".co.zw";
const INVALID_MESSAGE = "Use letters, numbers and hyphens only, with no hyphen at the start or end.";

/**
 * Where the domain API lives. Production builds use VITE_DOMAIN_API_URL (e.g. https://api.kuber.co.zw);
 * dev, preview without it, and the Docker/nginx setup fall back to the same-origin /api route.
 */
function domainApiBase(): string {
  const raw = import.meta.env.PROD ? import.meta.env.VITE_DOMAIN_API_URL?.trim() : "";
  if (!raw) return "";
  const withScheme = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
  return withScheme.replace(/\/+$/, "");
}
const DOMAIN_API_BASE = domainApiBase();

/** A few close alternatives to try when a name is taken. Each is checked only when clicked. */
function suggestionsFor(label: string): string[] {
  const options = [`${label}zw`, `${label}-online`, `get${label}`, `${label}-group`];
  return options.filter((o) => normalizeName(o) !== null && o !== label).slice(0, 3);
}

interface Props {
  className?: string;
}

/**
 * Searches a .co.zw domain through our own /api/domain-check endpoint (the registrar key never reaches the browser).
 * Reads and writes ?q= so a search can be linked to, and so other pages can send people here with a name filled in.
 */
export function DomainSearch({ className }: Props) {
  const [params, setParams] = useSearchParams();
  const [value, setValue] = useState(() => params.get("q") ?? "");
  const [loading, setLoading] = useState(false);
  const [formError, setFormError] = useState("");
  const [result, setResult] = useState<Result | null>(null);

  const inputRef = useRef<HTMLInputElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  const run = async (raw: string) => {
    const domain = normalizeName(raw);
    if (!domain) {
      setResult(null);
      setFormError(INVALID_MESSAGE);
      return;
    }
    const label = domain.slice(0, -SUFFIX.length);

    setFormError("");
    // The input shows a fixed ".co.zw" suffix, so keep only the label in the field.
    setValue(label);
    setParams({ q: label }, { replace: true });

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    setLoading(true);
    setResult(null);

    try {
      const res = await fetch(`${DOMAIN_API_BASE}/api/domain-check?name=${encodeURIComponent(domain)}`, {
        headers: { Accept: "application/json" },
        signal: controller.signal,
      });
      const data = await res.json().catch(() => null);

      if (!res.ok) throw new Error(data?.message ?? "We couldn't check that domain right now.");

      if (data?.status === "available" && typeof data.domain === "string") {
        setResult({ kind: "available", domain: data.domain });
      } else if (data?.status === "taken" && typeof data.domain === "string") {
        setResult({ kind: "taken", domain: data.domain, suggestions: suggestionsFor(label) });
      } else {
        setResult({ kind: "error", message: data?.message ?? "We received an unexpected domain search response." });
      }
    } catch (err) {
      if ((err as Error).name === "AbortError") return;
      setResult({
        kind: "error",
        message:
          err instanceof Error && err.message !== "Failed to fetch"
            ? err.message
            : "We couldn't reach the domain search. Check your connection and try again.",
      });
    } finally {
      if (abortRef.current === controller) setLoading(false);
    }
  };

  // Search straight away when someone arrives with ?q= (from the home page, pricing or email pages).
  useEffect(() => {
    const q = params.get("q");
    if (q) void run(q);
    return () => abortRef.current?.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const reset = () => {
    abortRef.current?.abort();
    abortRef.current = null;
    setLoading(false);
    setResult(null);
    setFormError("");
    setValue("");
    setParams({}, { replace: true });
    inputRef.current?.focus();
  };

  return (
    <div className={cn("w-full", className)}>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          void run(value);
        }}
        noValidate
        role="search"
        aria-label="Search for a .co.zw domain"
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <label htmlFor="domain-name" className="sr-only">
              Domain name
            </label>
            <input
              ref={inputRef}
              id="domain-name"
              type="text"
              inputMode="url"
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck={false}
              autoComplete="off"
              placeholder="yourbusiness"
              value={value}
              onChange={(e) => {
                setValue(e.target.value);
                if (formError) setFormError("");
              }}
              aria-invalid={!!formError}
              aria-describedby={formError ? "domain-error" : undefined}
              className="h-14 w-full rounded-xl border border-input bg-card pl-5 pr-24 text-base text-foreground shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
            <span
              className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 text-base font-medium text-muted-foreground"
              aria-hidden="true"
            >
              {SUFFIX}
            </span>
          </div>
          <Button type="submit" size="lg" className="h-14 sm:px-8" disabled={loading}>
            {loading ? (
              <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
            ) : (
              <Search className="h-5 w-5" aria-hidden="true" />
            )}
            {loading ? "Checking..." : "Search"}
          </Button>
        </div>
        {formError && (
          <p id="domain-error" role="alert" className="mt-3 rounded-lg bg-card px-3 py-2 text-left text-sm text-destructive">
            {formError}
          </p>
        )}
      </form>

      {/* Results use solid card backgrounds so they read the same on the dark hero and on light sections. */}
      <div className="mt-5" aria-live="polite">
        {result?.kind === "available" && (
          <div className="rounded-2xl border-2 border-emerald-500/60 bg-card p-6 text-left shadow-lg">
            <div className="flex items-start gap-3">
              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-white">
                <Check className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="break-words text-lg font-semibold text-foreground">{result.domain} is available</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Send us a registration request and we will confirm the details with you, register the domain and set
                  up its DNS.
                </p>
              </div>
            </div>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              <Button asChild>
                <Link to={`/contact?service=domains&domain=${encodeURIComponent(result.domain)}`}>
                  Register {result.domain}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button variant="outline" asChild>
                <Link to="/services/business-email">
                  <Mail className="h-4 w-4" />
                  Add business email
                </Link>
              </Button>
            </div>
          </div>
        )}

        {result?.kind === "taken" && (
          <div className="rounded-2xl border border-border bg-card p-6 text-left shadow-lg">
            <div className="flex items-start gap-3">
              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-muted text-muted-foreground">
                <X className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="break-words text-lg font-semibold text-foreground">{result.domain} is already registered</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Try one of these, or add your town or industry to the name.
                </p>
              </div>
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              {result.suggestions.map((s) => (
                <Button key={s} type="button" variant="outline" size="sm" onClick={() => void run(s)}>
                  {s}
                  {SUFFIX}
                </Button>
              ))}
              <Button type="button" variant="ghost" size="sm" onClick={reset}>
                Clear search
              </Button>
            </div>
          </div>
        )}

        {result?.kind === "error" && (
          <div role="alert" className="rounded-2xl border border-destructive/40 bg-card p-6 text-left shadow-lg">
            <div className="flex items-start gap-3">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-destructive" aria-hidden="true" />
              <div>
                <p className="font-semibold text-foreground">{result.message}</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Please try again, or email{" "}
                  <a href="mailto:info@kuber.co.zw" className="text-primary underline underline-offset-4">
                    info@kuber.co.zw
                  </a>{" "}
                  and we will check it for you.
                </p>
                <Button
                  type="button"
                  variant="outline"
                  className="mt-4"
                  onClick={() => {
                    setResult(null);
                    inputRef.current?.focus();
                  }}
                >
                  Try again
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}


import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  AlertCircle,
  ArrowRight,
  Check,
  Globe,
  Loader2,
  Search,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { normalizeName } from "@/lib/domain";

const apiKey = import.meta.env.VITE_NAME_CO_ZW_API_KEY;

type Result =
  | { kind: "available"; domain: string }
  | { kind: "taken"; domain: string }
  | { kind: "error"; message: string };

interface Props {
  className?: string;
  id?: string;
}

/**
 * Searches a .co.zw domain through our own backend endpoint.
 * The registrar API key never reaches the browser.
 */
export function DomainSearch({ className, id }: Props) {
  const [value, setValue] = useState("");
  const [loading, setLoading] = useState(false);
  const [formError, setFormError] = useState("");
  const [result, setResult] = useState<Result | null>(null);

  const inputRef = useRef<HTMLInputElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  const search = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const name = normalizeName(value);

    if (!name) {
      setResult(null);
      setFormError(
        "Use letters, numbers and hyphens only, with no hyphen at the start or end."
      );
      return;
    }

    setFormError("");
    setValue(name);

    abortRef.current?.abort();

    const controller = new AbortController();
    abortRef.current = controller;

    setLoading(true);
    setResult(null);

    try {
      if (!apiKey) {
        throw new Error("NAME_CO_ZW_API_KEY is missing from the environment");
      }

      const res = await fetch(
        `/api/name/domains/${encodeURIComponent(name)}`,
        {
          method: "HEAD",
          headers: {
            Accept: "application/json",
            "API-Key": apiKey,

          },
          signal: controller.signal,
        }
      );

      const data = await res.json().catch(() => null);

      if (!res.ok) {
        throw new Error(
          data?.message ?? "We couldn't check that domain right now."
        );
      }

      if (
        (data?.status === "available" || data?.status === "taken") &&
        typeof data?.domain === "string"
      ) {
        setResult({
          kind: data.status,
          domain: data.domain,
        });
      } else {
        setResult({
          kind: "error",
          message:
            data?.message ?? "We received an unexpected domain search response.",
        });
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
      if (abortRef.current === controller) {
        setLoading(false);
      }
    }
  };

  const reset = () => {
    abortRef.current?.abort();
    abortRef.current = null;

    setLoading(false);
    setResult(null);
    setFormError("");
    setValue("");

    inputRef.current?.focus();
  };

  return (
    <section
      id={id}
      className={cn(
        "section-padding scroll-mt-20",
        className ?? "bg-secondary/30"
      )}
    >
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-2xl text-center"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2">
            <Globe
              className="h-4 w-4 text-primary"
              aria-hidden="true"
            />
            <span className="text-sm font-medium text-primary">
              Domain Search
            </span>
          </div>

          <h2 className="mb-4 text-3xl font-bold text-foreground md:text-4xl">
            Find Your .co.zw Domain
          </h2>

          <p className="mb-8 text-muted-foreground">
            Check whether your business name is available, then register it
            with Kuber along with your website and email.
          </p>

          <form
            onSubmit={search}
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

                    if (formError) {
                      setFormError("");
                    }
                  }}
                  aria-invalid={!!formError}
                  aria-describedby={
                    formError ? "domain-error" : undefined
                  }
                  className="h-14 w-full rounded-xl border border-input bg-card pl-5 pr-24 text-base text-foreground shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                />

                <span
                  className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 text-base font-medium text-muted-foreground"
                  aria-hidden="true"
                >
                  .co.zw
                </span>
              </div>

              <Button
                type="submit"
                size="lg"
                className="h-14 sm:px-8"
                disabled={loading}
              >
                {loading ? (
                  <Loader2
                    className="h-5 w-5 animate-spin"
                    aria-hidden="true"
                  />
                ) : (
                  <Search className="h-5 w-5" aria-hidden="true" />
                )}
                {loading ? "Checking..." : "Search"}
              </Button>
            </div>

            {formError && (
              <p
                id="domain-error"
                role="alert"
                className="mt-3 text-left text-sm text-destructive"
              >
                {formError}
              </p>
            )}
          </form>
        </motion.div>

        <div className="mx-auto mt-6 max-w-2xl" aria-live="polite">
          {result?.kind === "available" && (
            <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-6 text-left">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-white">
                  <Check className="h-4 w-4" aria-hidden="true" />
                </span>

                <div>
                  <p className="text-lg font-semibold text-foreground">
                    {result.domain} is available
                  </p>

                  <p className="mt-1 text-sm text-muted-foreground">
                    Register it with Kuber and we will handle the DNS setup,
                    and your website and business email too if you need them.
                  </p>
                </div>
              </div>

              <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                <Button asChild>
                  <Link
                    to={`/contact?service=domains&domain=${encodeURIComponent(
                      result.domain
                    )}`}
                  >
                    Register this domain
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>

                <Button variant="outline" asChild>
                  <Link to="/services/business-email">
                    Add business email
                  </Link>
                </Button>
              </div>
            </div>
          )}

          {result?.kind === "taken" && (
            <div className="rounded-2xl border border-border bg-card p-6 text-left">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-muted text-muted-foreground">
                  <X className="h-4 w-4" aria-hidden="true" />
                </span>

                <div>
                  <p className="text-lg font-semibold text-foreground">
                    {result.domain} is already registered
                  </p>

                  <p className="mt-1 text-sm text-muted-foreground">
                    Try another spelling, or add your town or industry to
                    the name.
                  </p>
                </div>
              </div>

              <div className="mt-5">
                <Button type="button" variant="outline" onClick={reset}>
                  Try another name
                </Button>
              </div>
            </div>
          )}

          {result?.kind === "error" && (
            <div
              role="alert"
              className="rounded-2xl border border-destructive/30 bg-destructive/5 p-6 text-left"
            >
              <div className="flex items-start gap-3">
                <AlertCircle
                  className="mt-0.5 h-5 w-5 shrink-0 text-destructive"
                  aria-hidden="true"
                />

                <div>
                  <p className="font-semibold text-foreground">
                    {result.message}
                  </p>

                  <p className="mt-1 text-sm text-muted-foreground">
                    Please try again, or email{" "}
                    <a
                      href="mailto:info@kuber.co.zw"
                      className="text-primary underline underline-offset-4"
                    >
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
    </section>
  );
}
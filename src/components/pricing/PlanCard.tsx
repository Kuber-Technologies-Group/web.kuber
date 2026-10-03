import { Link } from "react-router-dom";
import { Check, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { annualSaving, everyPlanFeatures, fmtMoney, type EmailPlan } from "@/content/emailPlans";
import type { Billing } from "./BillingToggle";

interface Props {
  plan: EmailPlan;
  billing: Billing;
  tagline: string;
  highlighted?: boolean;
}

export function PlanCard({ plan, billing, tagline, highlighted }: Props) {
  const annual = billing === "annual";
  const price = annual ? plan.annual : plan.monthly;
  const muted = highlighted ? "text-background/70" : "text-muted-foreground";

  return (
    <article
      aria-labelledby={`plan-${plan.id}`}
      className={cn(
        "relative flex flex-col rounded-2xl border p-8 transition-all duration-300",
        highlighted
          ? "border-foreground bg-foreground text-background shadow-blue"
          : "border-border bg-card text-foreground hover:shadow-lg",
      )}
    >
      {highlighted && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2">
          <span className="inline-flex items-center gap-1 rounded-full bg-primary px-4 py-1 text-sm font-medium text-primary-foreground">
            <Zap className="h-3 w-3" aria-hidden="true" />
            For growing teams
          </span>
        </div>
      )}
      <h3 id={`plan-${plan.id}`} className="mb-2 text-xl font-bold">
        {plan.name}
      </h3>
      <p className={cn("text-sm", muted)}>{tagline}</p>

      <div className="mt-6">
        <span className="text-4xl font-bold">{fmtMoney(price)}</span>
        <span className={cn("text-sm", muted)}>{annual ? " /year" : " /month"}</span>
        <p className={cn("mt-1 min-h-[1.25rem] text-xs", muted)} aria-live="polite">
          {annual
            ? `About ${fmtMoney(plan.annual / 12)} a month · saves ${fmtMoney(annualSaving(plan))} a year`
            : `or ${fmtMoney(plan.annual)} a year billed annually`}
        </p>
      </div>

      <dl className={cn("mt-6 grid grid-cols-3 gap-2 border-y py-4 text-center", highlighted ? "border-background/20" : "border-border")}>
        {[
          { k: "Mailboxes", v: plan.mailboxes },
          { k: "Aliases", v: plan.aliases },
          { k: "Shared storage", v: plan.storage },
        ].map((s) => (
          <div key={s.k}>
            <dd className="text-lg font-bold">{s.v}</dd>
            <dt className={cn("text-xs", muted)}>{s.k}</dt>
          </div>
        ))}
      </dl>

      <ul className="mb-8 mt-6 space-y-3">
        {everyPlanFeatures.slice(0, 5).map((f) => (
          <li key={f} className="flex items-start gap-3">
            <Check className="h-5 w-5 flex-shrink-0 text-primary" aria-hidden="true" />
            <span className={cn("text-sm", highlighted ? "text-background/90" : "text-foreground/80")}>{f}</span>
          </li>
        ))}
        {plan.maxAddOn && (
          <li className="flex items-start gap-3">
            <Check className="h-5 w-5 flex-shrink-0 text-primary" aria-hidden="true" />
            <span className={cn("text-sm", highlighted ? "text-background/90" : "text-foreground/80")}>
              Storage add-ons up to {plan.maxAddOn.label}
            </span>
          </li>
        )}
      </ul>

      <Button
        asChild
        className={cn("mt-auto w-full", highlighted && "bg-background text-foreground hover:bg-background/90")}
        variant={highlighted ? "default" : "outline"}
      >
        <Link to={`/contact?service=email&plan=${plan.id}&billing=${billing}`}>Get {plan.name}</Link>
      </Button>
    </article>
  );
}

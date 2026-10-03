import { Link } from "react-router-dom";
import { Check, Minus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { emailPlans, everyPlanFeatures, fmtMoney, cardPlanIds, type PlanId } from "@/content/emailPlans";
import type { Billing } from "./BillingToggle";

type Cell = boolean | string;
interface Row {
  label: string;
  /** one value per plan, in emailPlans order */
  values: Cell[];
}
interface Group {
  title: string;
  rows: Row[];
}

const T = true;
const F = false;
const all = (v: Cell): Cell[] => emailPlans.map(() => v);
const enterpriseAndUp = (v: Cell): Cell[] => emailPlans.map((p) => (p.id.startsWith("enterprise") || p.id === "custom" ? v : F));

const groups: Group[] = [
  {
    title: "Capacity",
    rows: [
      { label: "Mailboxes", values: emailPlans.map((p) => p.mailboxes) },
      { label: "Aliases", values: emailPlans.map((p) => p.aliases) },
      { label: "Shared storage", values: emailPlans.map((p) => p.storage) },
      {
        label: "Storage add-ons",
        values: emailPlans.map((p) => (p.maxAddOn ? `Up to ${p.maxAddOn.label}` : p.id === "custom" ? "Custom" : F)),
      },
    ],
  },
  {
    title: "Included in every plan",
    rows: everyPlanFeatures.map((f) => ({ label: f, values: all(T) })),
  },
  {
    title: "Enterprise and support",
    rows: [
      { label: "Multiple domains", values: enterpriseAndUp(T) },
      { label: "Priority support", values: enterpriseAndUp(T) },
      {
        label: "Email migration assistance",
        values: emailPlans.map((p) => (p.id === "custom" ? "Incl. large-scale" : p.id.startsWith("enterprise") ? T : F)),
      },
      {
        label: "Administration",
        values: emailPlans.map((p) =>
          p.id === "enterprise-100"
            ? "Enhanced"
            : p.id === "enterprise-250"
              ? "Custom configuration"
              : p.id === "custom"
                ? "Custom"
                : "Standard",
        ),
      },
      { label: "Dedicated infrastructure", values: emailPlans.map((p) => (p.id === "custom" ? "Where required" : F)) },
      { label: "Custom backup and retention", values: emailPlans.map((p) => (p.id === "custom" ? T : F)) },
      { label: "Special service levels", values: emailPlans.map((p) => (p.id === "custom" ? "On request" : F)) },
    ],
  },
];

function renderCell(v: Cell) {
  if (v === true)
    return (
      <>
        <Check className="mx-auto h-5 w-5 text-primary" aria-hidden="true" strokeWidth={2.5} />
        <span className="sr-only">Included</span>
      </>
    );
  if (v === false)
    return (
      <>
        <Minus className="mx-auto h-4 w-4 text-muted-foreground/50" aria-hidden="true" />
        <span className="sr-only">Not included</span>
      </>
    );
  return <span className="font-medium text-foreground">{v}</span>;
}

const featuredCols = new Set<PlanId>(cardPlanIds);

export function ComparisonTable({ billing }: { billing: Billing }) {
  const annual = billing === "annual";
  return (
    <div className="relative overflow-hidden rounded-2xl border border-border bg-card shadow-lg">
      <div className="relative overflow-x-auto" tabIndex={0} role="region" aria-label="Plan comparison table, scrolls sideways on small screens">
        <table className="w-full min-w-[1120px] border-collapse text-center text-[0.9375rem]">
          <caption className="sr-only">
            Business email plans compared by capacity, included features, and enterprise options.
          </caption>
          <thead>
            <tr>
              <th scope="col" className="sticky left-0 z-20 min-w-[210px] border-b border-border bg-card p-4 text-left align-bottom font-display text-sm font-semibold text-muted-foreground">
                Billed {annual ? "annually" : "monthly"}
              </th>
              {emailPlans.map((p) => (
                <th
                  key={p.id}
                  scope="col"
                  className={cn(
                    "border-b border-border px-3 py-5 align-bottom",
                    featuredCols.has(p.id) ? "bg-secondary" : "bg-card",
                  )}
                >
                  <span className="block font-display text-base font-semibold text-foreground">{p.name}</span>
                  <span className="mt-1 block font-display text-lg font-semibold text-primary">
                    {p.priceFrom ? "From " : ""}
                    {fmtMoney(annual ? p.annual : p.monthly)}
                    <span className="text-xs font-normal text-muted-foreground">{annual ? " /yr" : " /mo"}</span>
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          {groups.map((g) => (
            <tbody key={g.title}>
              <tr>
                <th
                  scope="colgroup"
                  colSpan={emailPlans.length + 1}
                  className="sticky left-0 border-b border-border bg-foreground px-4 py-2.5 text-left font-display text-sm font-semibold text-background"
                >
                  {g.title}
                </th>
              </tr>
              {g.rows.map((r) => (
                <tr key={r.label} className="group">
                  <th
                    scope="row"
                    className="sticky left-0 z-10 min-w-[210px] border-b border-border bg-card px-4 py-3.5 text-left font-medium text-foreground/90"
                  >
                    {r.label}
                  </th>
                  {r.values.map((v, i) => (
                    <td
                      key={emailPlans[i].id}
                      className={cn(
                        "whitespace-nowrap border-b border-border px-3 py-3.5",
                        featuredCols.has(emailPlans[i].id) ? "bg-secondary/60" : "",
                      )}
                    >
                      {renderCell(v)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          ))}
          <tfoot>
            <tr>
              <th scope="row" className="sticky left-0 z-10 bg-card p-4 text-left font-display text-sm font-semibold text-muted-foreground">
                Get started
              </th>
              {emailPlans.map((p) => (
                <td key={p.id} className={cn("px-3 py-5", featuredCols.has(p.id) ? "bg-secondary/60" : "")}>
                  <Button asChild size="sm" variant={p.id === "custom" ? "default" : "outline"} className="w-full">
                    <Link to={`/contact?service=email&plan=${p.id}&billing=${billing}`}>
                      {p.id === "custom" ? "Request a quote" : "Choose"}
                      <span className="sr-only"> {p.name}</span>
                    </Link>
                  </Button>
                </td>
              ))}
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
}

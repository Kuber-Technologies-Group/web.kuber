import { cn } from "@/lib/utils";

export type Billing = "monthly" | "annual";

interface Props {
  value: Billing;
  onChange: (b: Billing) => void;
  className?: string;
}

/** Monthly / Annual toggle, exposed as a radio group for keyboard and screen readers. */
export function BillingToggle({ value, onChange, className }: Props) {
  const options: { id: Billing; label: string }[] = [
    { id: "monthly", label: "Monthly" },
    { id: "annual", label: "Annual" },
  ];
  const onKey = (e: React.KeyboardEvent) => {
    if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(e.key)) {
      e.preventDefault();
      onChange(value === "monthly" ? "annual" : "monthly");
    }
  };
  return (
    <div
      role="radiogroup"
      aria-label="Billing period"
      onKeyDown={onKey}
      className={cn("inline-flex items-center rounded-full bg-secondary p-1", className)}
    >
      {options.map((o) => {
        const active = value === o.id;
        return (
          <button
            key={o.id}
            type="button"
            role="radio"
            aria-checked={active}
            tabIndex={active ? 0 : -1}
            onClick={() => onChange(o.id)}
            className={cn(
              "min-h-[44px] rounded-full px-6 text-sm font-semibold transition-all duration-300",
              active ? "bg-primary text-primary-foreground shadow-md" : "text-muted-foreground hover:text-foreground",
            )}
          >
            {o.label}
          </button>
        );
      })}
      <span className="ml-3 mr-3 hidden text-xs font-medium text-primary sm:inline">Save with annual billing</span>
    </div>
  );
}

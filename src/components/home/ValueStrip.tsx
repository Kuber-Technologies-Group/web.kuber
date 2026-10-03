import { Code, Globe, LayoutTemplate, Mail, Network, Server } from "lucide-react";

const items = [
  { label: "Websites", icon: LayoutTemplate },
  { label: "Business Email", icon: Mail },
  { label: "Hosting", icon: Server },
  { label: "Domains & DNS", icon: Globe },
  { label: "Software", icon: Code },
  { label: "IT Solutions", icon: Network },
];

export function ValueStrip() {
  return (
    <section aria-label="What Kuber handles" className="border-b border-border bg-card">
      <ul className="container-custom grid grid-cols-2 gap-x-6 gap-y-5 py-7 sm:grid-cols-3 lg:grid-cols-6">
        {items.map(({ label, icon: Icon }) => (
          <li key={label} className="flex items-center gap-3 text-sm font-semibold text-foreground">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/10">
              <Icon className="h-4 w-4 text-primary" aria-hidden="true" />
            </span>
            {label}
          </li>
        ))}
      </ul>
    </section>
  );
}

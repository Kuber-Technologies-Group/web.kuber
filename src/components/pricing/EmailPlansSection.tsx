import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BillingToggle, type Billing } from "./BillingToggle";
import { PlanCard } from "./PlanCard";
import { cardPlanIds, emailPlans } from "@/content/emailPlans";

const taglines: Record<string, string> = {
  starter: "For a small team getting its first professional addresses.",
  business: "For growing teams that need aliases and more room.",
  professional: "For established teams with shared inboxes and heavier mail.",
};

/** Three entry plans with a monthly/annual toggle. Used on /pricing and the Business Email page. */
interface SectionProps {
  showCompareLink?: boolean;
  id?: string;
  /** Pass both to share the toggle with another component (e.g. the comparison table) */
  billing?: Billing;
  onBillingChange?: (b: Billing) => void;
}

export function EmailPlansSection({ showCompareLink = true, id, billing: controlled, onBillingChange }: SectionProps) {
  const [internal, setInternal] = useState<Billing>("monthly");
  const billing = controlled ?? internal;
  const setBilling = onBillingChange ?? setInternal;
  const plans = cardPlanIds.map((pid) => emailPlans.find((p) => p.id === pid)!);

  return (
    <section id={id} className="section-padding bg-background scroll-mt-20">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto mb-12 max-w-2xl text-center"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2">
            <Mail className="h-4 w-4 text-primary" aria-hidden="true" />
            <span className="text-sm font-medium text-primary">Email Hosting</span>
          </div>
          <h2 className="mb-4 text-3xl font-bold text-foreground md:text-4xl">Professional Email Plans</h2>
          <p className="mb-8 text-muted-foreground">
            Professional email on your own domain. Prices are in US dollars, and storage is shared across the whole
            account. Annual billing is priced at about ten months of the monthly rate.
          </p>
          <BillingToggle value={billing} onChange={setBilling} />
        </motion.div>

        <div className="grid grid-cols-1 items-stretch gap-8 md:grid-cols-3">
          {plans.map((p) => (
            <PlanCard key={p.id} plan={p} billing={billing} tagline={taglines[p.id]} highlighted={p.id === "business"} />
          ))}
        </div>

        {showCompareLink && (
          <div className="mt-10 text-center">
            <Button variant="ghost" asChild>
              <Link to="/services/business-email#compare">
                Compare all plans, including Enterprise
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}

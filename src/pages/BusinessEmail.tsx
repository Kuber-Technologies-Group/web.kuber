import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Seo } from "@/components/Seo";
import { Button } from "@/components/ui/button";
import { WebmailMock } from "@/components/home/WebmailMock";
import { BillingToggle, type Billing } from "@/components/pricing/BillingToggle";
import { EmailPlansSection } from "@/components/pricing/EmailPlansSection";
import { ComparisonTable } from "@/components/pricing/ComparisonTable";
import { emailPlans, fmtMoney, storageAddOns } from "@/content/emailPlans";

const BusinessEmail = () => {
  const [billing, setBilling] = useState<Billing>("monthly");
  const addOnPlans = emailPlans.filter((p) => p.maxAddOn);

  return (
    <Layout>
      <Seo
        title="Business Email Hosting Plans & Pricing | Kuber Technologies"
        description="Professional business email on your own domain from $3.99 a month. Compare Kuber email hosting plans, mailboxes, aliases and shared storage, billed monthly or annually."
        path="/services/business-email"
      />

      {/* Hero */}
      <section className="dark-section relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute -top-1/3 -right-1/4 h-[600px] w-[600px] rounded-full bg-primary/10 blur-[100px]" />
        </div>
        <div className="container-custom relative z-10 section-padding grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <span className="text-sm font-semibold uppercase tracking-wider text-kuber-cyan">Business Email</span>
            <h1 className="mb-6 mt-3 text-4xl font-bold text-white md:text-5xl">Business Email on Your Own Domain</h1>
            <p className="mb-8 text-lg text-white/60">
              Secure mail hosting, webmail access and ongoing technical support on one transparent price ladder. Start
              small and move up as your team grows.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row">
              <Button size="xl" asChild className="shadow-glow">
                <a href="#pricing">
                  See Plans & Pricing
                  <ArrowRight className="h-5 w-5" />
                </a>
              </Button>
              <Button
                size="xl"
                variant="ghost"
                className="border border-white/20 text-white/80 hover:bg-white/10 hover:text-white"
                asChild
              >
                <Link to="/contact?service=email">Talk to Kuber</Link>
              </Button>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.15 }}>
            <WebmailMock />
          </motion.div>
        </div>
      </section>

      {/* Pricing cards (first three plans) */}
      <EmailPlansSection id="pricing" showCompareLink={false} billing={billing} onBillingChange={setBilling} />

      {/* Comparison matrix */}
      <section id="compare" className="section-padding bg-secondary/30 scroll-mt-20">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mx-auto mb-10 max-w-2xl text-center"
          >
            <h2 className="mb-4 text-3xl font-bold text-foreground md:text-4xl">Compare Every Plan</h2>
            <p className="mb-6 text-muted-foreground">
              Ticks mean included. Figures show each plan's limits, and the price row follows your billing choice.
            </p>
            <BillingToggle value={billing} onChange={setBilling} />
          </motion.div>
          <ComparisonTable billing={billing} />
        </div>
      </section>

      {/* Add-ons */}
      <section className="section-padding bg-background">
        <div className="container-custom grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="min-w-0">
            <h2 className="mb-4 text-3xl font-bold text-foreground md:text-4xl">Need More Storage?</h2>
            <p className="mb-6 text-muted-foreground">
              Add storage to Starter, Business, Professional and Business Plus without changing plan. When an upgrade
              would cost less, or you reach the next plan's capacity, Kuber will recommend it.
            </p>
            <div className="rounded-2xl border border-border bg-card p-6">
              <p className="font-semibold text-foreground">Example</p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                A Professional customer needs 35 GB. Professional plus 10 GB costs {fmtMoney(12.49)} a month, which is
                less than Business Plus at {fmtMoney(19.99)}, so they stay on Professional. At 50 GB, Business Plus
                becomes the natural step, and it adds 25 mailboxes and 50 aliases.
              </p>
            </div>
          </div>

          <div className="min-w-0 space-y-6">
            <div className="overflow-hidden rounded-2xl border border-border bg-card">
              <table className="w-full text-left text-sm">
                <caption className="border-b border-border p-4 text-left font-semibold text-foreground">Storage add-ons</caption>
                <thead className="bg-secondary text-muted-foreground">
                  <tr>
                    <th scope="col" className="px-4 py-2.5 font-medium">Additional storage</th>
                    <th scope="col" className="px-4 py-2.5 font-medium">Monthly</th>
                    <th scope="col" className="px-4 py-2.5 font-medium">Annual</th>
                  </tr>
                </thead>
                <tbody>
                  {storageAddOns.map((a) => (
                    <tr key={a.size} className="border-t border-border">
                      <th scope="row" className="px-4 py-3 font-medium">{a.size}</th>
                      <td className="px-4 py-3">{fmtMoney(a.monthly)}</td>
                      <td className="px-4 py-3">{fmtMoney(a.annual)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="overflow-x-auto rounded-2xl border border-border bg-card">
              <table className="w-full min-w-[460px] text-left text-sm">
                <caption className="border-b border-border p-4 text-left font-semibold text-foreground">Maximum add-on for each plan</caption>
                <thead className="bg-secondary text-muted-foreground">
                  <tr>
                    <th scope="col" className="px-4 py-2.5 font-medium">Plan</th>
                    <th scope="col" className="px-4 py-2.5 font-medium">Max add-on</th>
                    <th scope="col" className="px-4 py-2.5 font-medium">Total</th>
                    <th scope="col" className="px-4 py-2.5 font-medium">Monthly</th>
                    <th scope="col" className="px-4 py-2.5 font-medium">Next plan</th>
                  </tr>
                </thead>
                <tbody>
                  {addOnPlans.map((p) => (
                    <tr key={p.id} className="border-t border-border">
                      <th scope="row" className="px-4 py-3 font-medium">{p.name}</th>
                      <td className="px-4 py-3">{p.maxAddOn!.label}</td>
                      <td className="px-4 py-3">{p.maxAddOn!.totalStorage}</td>
                      <td className="px-4 py-3">{fmtMoney(p.maxAddOn!.monthlyWithAddOn)}</td>
                      <td className="px-4 py-3">{p.maxAddOn!.nextPlan}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Custom Enterprise */}
      <section className="section-padding bg-secondary/30">
        <div className="container-custom">
          <div className="grid gap-10 rounded-3xl border border-primary/20 bg-gradient-to-br from-primary/10 to-accent/10 p-8 md:p-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <h2 className="mb-4 text-2xl font-bold text-foreground md:text-3xl">Custom Enterprise</h2>
              <p className="mb-4 text-muted-foreground">
                For organisations that need more than 250 mailboxes, 500 GB or more of storage, or requirements beyond a
                standard plan. Packages start from {fmtMoney(149)} a month and are built around your mailbox volume,
                storage, domains, migration and support needs.
              </p>
              <p className="mb-8 text-sm text-muted-foreground">
                Custom Enterprise clients are long-term partners. After 12 months of continuous service Kuber reviews
                pricing for a potential volume discount, after 24 months renewals are priced preferentially, and the
                effective rate per mailbox falls as volume grows.
              </p>
              <Button size="xl" asChild>
                <Link to="/contact?service=email&plan=custom">
                  Request a Custom Quote
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </Button>
            </div>
            <div>
              <h3 className="mb-4 font-semibold text-foreground">A custom package can include</h3>
              <ul className="space-y-3">
                {[
                  "250+ mailboxes and large or custom storage",
                  "Email migration from another provider, including large-scale migrations",
                  "Dedicated infrastructure where required",
                  "Custom backup and retention requirements",
                  "Multiple domains or organisations",
                  "Priority support and special service level requirements",
                  "Custom administration",
                ].map((i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-foreground">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                    {i}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default BusinessEmail;

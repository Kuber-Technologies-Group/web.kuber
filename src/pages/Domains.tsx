import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Check, Code, FileCheck, Globe, Mail, Search, Settings2 } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { PageHero } from "@/components/layout/PageHero";
import { Seo } from "@/components/Seo";
import { Button } from "@/components/ui/button";
import { DomainSearch } from "@/components/domain/DomainSearch";
import { domainPricing } from "@/content/domains";

const steps = [
  {
    icon: Search,
    title: "Search your name",
    text: "Type your business name above. We check its availability live.",
  },
  {
    icon: FileCheck,
    title: "Request registration",
    text: "If it's free, click Register. Your enquiry arrives with the domain already filled in.",
  },
  {
    icon: Settings2,
    title: "We register and set up DNS",
    text: "Kuber confirms your details, registers the domain for your business and configures its DNS.",
  },
  {
    icon: Mail,
    title: "Put it to work",
    text: "Add business email and a website on the same domain, all managed by one team.",
  },
];

const included = [
  "Live availability check before you commit",
  "Registration handled for you by Kuber",
  "DNS setup for your website and email",
  "Local support when you need changes",
];

const Domains = () => {
  return (
    <Layout>
      <Seo
        title=".co.zw Domain Name Search & Registration | Kuber Technologies"
        description="Check if your .co.zw domain is available and register it with Kuber from $5 a year. We set up DNS and can add business email and a website on the same domain."
        path="/services/domains"
      />

      {/* Hero with the search */}
      {/* This is the only domain search on the site; other pages link here. */}
      <PageHero
        eyebrow="Domain Names"
        title="Find Your .co.zw Domain"
        description="Check if your business name is free, then let Kuber register it and set it up for your website and email."
      >
        <div className="mx-auto max-w-2xl">
          <DomainSearch />
          <p className="mt-4 text-center text-sm text-white/50">.co.zw from $5 a year · DNS setup included</p>
        </div>
      </PageHero>

      {/* How it works */}
      <section id="how-it-works" className="section-padding scroll-mt-20 bg-background">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mx-auto mb-12 max-w-2xl text-center"
          >
            <h2 className="mb-4 text-3xl font-bold text-foreground md:text-4xl">From Search to Live in Four Steps</h2>
            <p className="text-muted-foreground">No registrar accounts to create. You search, we handle the rest.</p>
          </motion.div>
          <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <motion.li
                key={s.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="relative rounded-2xl border border-border bg-card p-6"
              >
                <div className="mb-4 flex items-center gap-3">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                    {i + 1}
                  </span>
                  <s.icon className="h-5 w-5 text-primary" aria-hidden="true" />
                </div>
                <h3 className="mb-2 font-semibold text-foreground">{s.title}</h3>
                <p className="text-sm text-muted-foreground">{s.text}</p>
              </motion.li>
            ))}
          </ol>
        </div>
      </section>

      {/* Pricing + what's included */}
      <section id="pricing" className="section-padding scroll-mt-20 bg-secondary/30">
        <div className="container-custom grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
          <div className="min-w-0">
            <h2 className="mb-4 text-3xl font-bold text-foreground md:text-4xl">Domain Pricing</h2>
            <p className="mb-8 text-muted-foreground">
              Yearly registration prices. For other extensions, or several domains at once, ask for a quote.
            </p>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
              {domainPricing.map((d) => (
                <div
                  key={d.tld}
                  className={`relative rounded-2xl border bg-card p-5 text-center ${
                    d.popular ? "border-primary" : "border-border"
                  }`}
                >
                  {d.popular && (
                    <span className="absolute -top-2 left-1/2 -translate-x-1/2 rounded-full bg-primary px-3 py-0.5 text-xs font-medium text-primary-foreground">
                      Popular
                    </span>
                  )}
                  <p className="mb-1 text-lg font-bold text-foreground">{d.tld}</p>
                  <p className="text-2xl font-bold text-primary">{d.price}</p>
                  {d.period && <p className="text-xs text-muted-foreground">{d.period}</p>}
                </div>
              ))}
            </div>
          </div>
          <div className="min-w-0 rounded-2xl border border-border bg-card p-6 md:p-8">
            <h3 className="mb-4 text-lg font-semibold text-foreground">Every domain includes</h3>
            <ul className="space-y-3">
              {included.map((i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-foreground">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  {i}
                </li>
              ))}
            </ul>
            <Button className="mt-6 w-full" variant="outline" asChild>
              <a href="#top" onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
                setTimeout(() => document.getElementById("domain-name")?.focus(), 400);
              }}>
                <Search className="h-4 w-4" />
                Search a domain
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Next steps on the same domain */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mx-auto mb-10 max-w-2xl text-center"
          >
            <h2 className="mb-4 text-3xl font-bold text-foreground md:text-4xl">Put Your Domain to Work</h2>
            <p className="text-muted-foreground">A domain is the start. Most businesses add these next.</p>
          </motion.div>
          <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2">
            <Link
              to="/services/business-email"
              className="group rounded-2xl border border-border bg-card p-8 transition-colors hover:border-primary/40"
            >
              <Mail className="mb-4 h-8 w-8 text-primary" aria-hidden="true" />
              <h3 className="mb-2 text-xl font-semibold text-foreground">Business Email</h3>
              <p className="mb-4 text-sm text-muted-foreground">
                you@yourbusiness.co.zw on secure hosting with webmail, from $3.99 a month.
              </p>
              <span className="inline-flex items-center gap-1 text-sm font-medium text-primary">
                View email plans <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
            <Link
              to="/contact?service=websites"
              className="group rounded-2xl border border-border bg-card p-8 transition-colors hover:border-primary/40"
            >
              <Code className="mb-4 h-8 w-8 text-primary" aria-hidden="true" />
              <h3 className="mb-2 text-xl font-semibold text-foreground">A Website</h3>
              <p className="mb-4 text-sm text-muted-foreground">
                A fast, professional site on your new domain, designed and hosted by Kuber.
              </p>
              <span className="inline-flex items-center gap-1 text-sm font-medium text-primary">
                Ask about a website <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Already have a domain */}
      <section className="dark-section section-padding relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute bottom-0 left-1/3 h-[500px] w-[500px] rounded-full bg-primary/10 blur-[100px]" />
        </div>
        <div className="container-custom relative z-10">
          <div className="mx-auto max-w-2xl text-center">
            <Globe className="mx-auto mb-4 h-10 w-10 text-kuber-cyan" aria-hidden="true" />
            <h2 className="mb-6 text-3xl font-bold text-white md:text-4xl">Already Have a Domain?</h2>
            <p className="mb-8 text-lg text-white/60">
              We can manage it for you, update its DNS, or connect it to new email and a new website.
            </p>
            <Button size="xl" asChild className="shadow-glow">
              <Link to="/contact?service=domains">
                Talk to Kuber
                <ArrowRight className="h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Domains;

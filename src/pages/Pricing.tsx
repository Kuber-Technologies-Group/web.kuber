import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Check, ArrowRight, Mail, Globe, Zap } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";

const emailPlans = [
  {
    name: "Basic",
    description: "Perfect for startups and small teams",
    price: "$5",
    period: "/user/month",
    features: [
      "5GB mailbox storage",
      "Custom domain email",
      "Webmail access",
      "Mobile sync",
      "Basic spam protection",
      "Email support",
    ],
    highlighted: false,
  },
  {
    name: "Business",
    description: "For growing businesses that need more",
    price: "$12",
    period: "/user/month",
    features: [
      "25GB mailbox storage",
      "Custom domain email",
      "Calendar & contacts sync",
      "Advanced spam & virus protection",
      "Priority support",
      "Email archiving",
      "99.9% uptime SLA",
    ],
    highlighted: true,
  },
  {
    name: "Enterprise",
    description: "For organizations requiring premium features",
    price: "$25",
    period: "/user/month",
    features: [
      "Unlimited storage",
      "Multiple domain support",
      "Advanced security features",
      "Compliance & eDiscovery",
      "24/7 dedicated support",
      "Custom integrations",
      "99.99% uptime SLA",
      "Data loss prevention",
    ],
    highlighted: false,
  },
];

const domainPricing = [
  { tld: ".com", price: "$12", period: "/year", popular: true },
  { tld: ".co.zw", price: "$25", period: "/year", popular: false },
  { tld: ".org", price: "$14", period: "/year", popular: false },
  { tld: ".net", price: "$12", period: "/year", popular: false },
  { tld: ".africa", price: "$18", period: "/year", popular: false },
  { tld: "Custom TLD", price: "From $30", period: "/year", popular: false },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const Pricing = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="section-padding bg-secondary/30">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl mx-auto text-center"
          >
            <span className="text-sm font-semibold text-primary uppercase tracking-wider">
              Pricing
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mt-3 mb-6">
              Simple, Transparent Pricing
            </h1>
            <p className="text-lg text-muted-foreground">
              Choose the plan that's right for your business. No hidden fees,
              no surprises. Scale up or down as you grow.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Email Hosting Plans */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 mb-4">
              <Mail className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">Email Hosting</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Professional Email Plans
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Get professional business email with your own domain. All plans include
              setup assistance and migration support.
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {emailPlans.map((plan) => (
              <motion.div
                key={plan.name}
                variants={itemVariants}
                className={`relative rounded-2xl p-8 border ${
                  plan.highlighted
                    ? "bg-foreground text-background border-foreground"
                    : "bg-card text-foreground border-border"
                }`}
              >
                {plan.highlighted && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="inline-flex items-center gap-1 px-4 py-1 rounded-full bg-primary text-primary-foreground text-sm font-medium">
                      <Zap className="w-3 h-3" />
                      Most Popular
                    </span>
                  </div>
                )}

                <div className="mb-6">
                  <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
                  <p className={`text-sm ${plan.highlighted ? "text-background/70" : "text-muted-foreground"}`}>
                    {plan.description}
                  </p>
                </div>

                <div className="mb-6">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  <span className={`text-sm ${plan.highlighted ? "text-background/70" : "text-muted-foreground"}`}>
                    {plan.period}
                  </span>
                </div>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <Check className={`w-5 h-5 flex-shrink-0 ${plan.highlighted ? "text-primary" : "text-primary"}`} />
                      <span className={`text-sm ${plan.highlighted ? "text-background/90" : "text-foreground/80"}`}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                <Button
                  className={`w-full ${
                    plan.highlighted
                      ? "bg-background text-foreground hover:bg-background/90"
                      : ""
                  }`}
                  variant={plan.highlighted ? "default" : "outline"}
                  asChild
                >
                  <Link to="/contact">Get Started</Link>
                </Button>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Domain Pricing */}
      <section className="section-padding bg-secondary/30">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 mb-4">
              <Globe className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">Domain Services</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Domain Registration Pricing
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Secure your perfect domain name. Prices include DNS management,
              WHOIS privacy, and transfer lock.
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4"
          >
            {domainPricing.map((domain) => (
              <motion.div
                key={domain.tld}
                variants={itemVariants}
                className={`relative bg-card rounded-2xl p-6 border text-center ${
                  domain.popular ? "border-primary" : "border-border"
                }`}
              >
                {domain.popular && (
                  <span className="absolute -top-2 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-primary text-primary-foreground text-xs font-medium">
                    Popular
                  </span>
                )}
                <p className="text-lg font-bold text-foreground mb-1">{domain.tld}</p>
                <p className="text-2xl font-bold text-primary">{domain.price}</p>
                <p className="text-xs text-muted-foreground">{domain.period}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Custom Quote */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-4xl mx-auto"
          >
            <div className="bg-gradient-to-br from-primary/10 to-primary/5 rounded-3xl p-8 md:p-12 border border-primary/20">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                <div>
                  <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
                    Need a Custom Solution?
                  </h2>
                  <p className="text-muted-foreground mb-6">
                    For IT consulting, business advisory, or custom packages,
                    we offer tailored solutions to meet your specific requirements.
                    Contact us for a personalized quote.
                  </p>
                  <ul className="space-y-2 mb-6">
                    <li className="flex items-center gap-2 text-sm text-foreground">
                      <Check className="w-4 h-4 text-primary" />
                      IT & Software Consulting
                    </li>
                    <li className="flex items-center gap-2 text-sm text-foreground">
                      <Check className="w-4 h-4 text-primary" />
                      Business Advisory Services
                    </li>
                    <li className="flex items-center gap-2 text-sm text-foreground">
                      <Check className="w-4 h-4 text-primary" />
                      Custom Email & Domain Packages
                    </li>
                    <li className="flex items-center gap-2 text-sm text-foreground">
                      <Check className="w-4 h-4 text-primary" />
                      Volume Discounts Available
                    </li>
                  </ul>
                </div>
                <div className="text-center md:text-right">
                  <Button size="xl" asChild>
                    <Link to="/contact">
                      Request Custom Quote
                      <ArrowRight className="w-5 h-5" />
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ Teaser */}
      <section className="section-padding bg-foreground">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-2xl mx-auto text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-background mb-6">
              Have Questions?
            </h2>
            <p className="text-lg text-background/70 mb-8">
              Our team is ready to help you choose the right plan and answer any
              questions you might have about our services.
            </p>
            <Button
              size="xl"
              className="bg-background text-foreground hover:bg-background/90"
              asChild
            >
              <Link to="/contact">
                Talk to Sales
                <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Pricing;

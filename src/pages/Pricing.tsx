import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Check, ArrowRight, Mail, Globe, Zap } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { EmailPlansSection } from "@/components/pricing/EmailPlansSection";

import { Seo } from "@/components/Seo";
const domainPricing = [
  { tld: ".com", price: "$25", period: "/year", popular: false },
  { tld: ".co.zw", price: "$5", period: "/year", popular: true },
  { tld: ".org", price: "$30", period: "/year", popular: false },
  { tld: ".net", price: "$25", period: "/year", popular: false },
  { tld: "Custom TLD", price: "Get Quote", period: "/year", popular: false },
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
      <Seo
        title="Pricing: Business Email, .co.zw Domains & Hosting | Kuber Technologies"
        description="Transparent USD pricing for business email plans from $3.99/month and domain registration, including .co.zw from $5 a year. Custom quotes for websites and software."
        path="/pricing"
      />
      {/* Hero */}
      <section className="dark-section relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute -top-1/3 left-1/3 w-[600px] h-[600px] rounded-full bg-primary/10 blur-[100px]" />
        </div>
        <div className="container-custom relative z-10 section-padding">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl mx-auto text-center"
          >
            <span className="text-sm font-semibold text-kuber-cyan uppercase tracking-wider">
              Pricing
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-white mt-3 mb-6">
              Simple, Transparent Pricing
            </h1>
            <p className="text-lg text-white/60">
              Choose the plan that's right for your business. No hidden fees,
              no surprises. Scale up or down as you grow.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Email Plans */}
      <EmailPlansSection />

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
                className={`relative bg-card rounded-2xl p-6 border text-center hover:shadow-lg transition-all duration-300 ${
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
            <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-3xl p-8 md:p-12 border border-primary/20">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                <div>
                  <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
                    Need a Custom Solution?
                  </h2>
                  <p className="text-muted-foreground mb-6">
                    For software development, IT infrastructure, or custom packages, 
                    we offer tailored solutions to meet your specific requirements.
                  </p>
                  <ul className="space-y-2 mb-6">
                    {["Software Development", "IT Infrastructure", "Digital Marketing", "Hardware Supply", "Volume Discounts"].map((item) => (
                      <li key={item} className="flex items-center gap-2 text-sm text-foreground">
                        <Check className="w-4 h-4 text-primary" />
                        {item}
                      </li>
                    ))}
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

      {/* CTA */}
      <section className="dark-section section-padding relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute bottom-0 left-1/3 w-[500px] h-[500px] rounded-full bg-primary/10 blur-[100px]" />
        </div>
        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-2xl mx-auto text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Have Questions?
            </h2>
            <p className="text-lg text-white/60 mb-8">
              Our team is ready to help you choose the right plan and answer any 
              questions about our services.
            </p>
            <Button size="xl" asChild className="shadow-glow">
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

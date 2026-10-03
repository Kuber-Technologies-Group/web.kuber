import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { WebmailMock } from "./WebmailMock";

const features = [
  "Custom domain email",
  "Secure mail hosting",
  "Webmail access",
  "Mobile & desktop support",
  "Spam protection",
  "DNS configuration",
  "Mailbox management",
  "Technical support",
];

export function EmailFeature() {
  return (
    <section className="dark-section relative overflow-hidden section-padding">
      <div className="absolute inset-0">
        <div className="absolute -top-1/3 -left-1/4 h-[600px] w-[600px] rounded-full bg-primary/10 blur-[100px]" />
      </div>
      <div className="container-custom relative z-10 grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="text-sm font-semibold uppercase tracking-wider text-kuber-cyan">Business Email</span>
          <h2 className="mb-4 mt-3 text-3xl font-bold text-white md:text-4xl">
            Give Your Business a Professional Digital Identity
          </h2>
          <p className="mb-8 text-lg text-white/60">Build trust with professional email using your own domain.</p>
          <ul className="mb-10 grid gap-3 sm:grid-cols-2">
            {features.map((f) => (
              <li key={f} className="flex items-center gap-3 text-sm text-white/80">
                <Check className="h-4 w-4 shrink-0 text-kuber-cyan" aria-hidden="true" />
                {f}
              </li>
            ))}
          </ul>
          <div className="flex flex-col gap-4 sm:flex-row">
            <Button size="xl" asChild className="shadow-glow">
              <Link to="/contact?service=email">
                Get Business Email
                <ArrowRight className="h-5 w-5" />
              </Link>
            </Button>
            <Button
              size="xl"
              variant="ghost"
              className="border border-white/20 text-white/80 hover:bg-white/10 hover:text-white"
              asChild
            >
              <Link to="/services/business-email#pricing">View Plans & Pricing</Link>
            </Button>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
        >
          <WebmailMock />
        </motion.div>
      </div>
    </section>
  );
}

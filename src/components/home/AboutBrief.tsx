import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import kitsLogo from "@/assets/brand/kits-logo-color.webp";

export function AboutBrief() {
  return (
    <section className="section-padding bg-secondary/30">
      <div className="container-custom grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="text-sm font-semibold uppercase tracking-wider text-primary">About Kuber</span>
          <h2 className="mb-6 mt-3 text-3xl font-bold text-foreground md:text-4xl">Technology With Purpose</h2>
          <div className="space-y-4 text-muted-foreground">
            <p>
              Kuber Technologies is a Zimbabwean technology company providing digital, software and IT solutions for
              businesses and organisations.
            </p>
            <p>
              We help businesses establish their digital presence, improve communication, deploy technology and build
              systems that support the way they work.
            </p>
            <p>
              From a professional business email address to a complete website or custom software system, our goal is
              to make technology practical, accessible and useful.
            </p>
          </div>
          <Button variant="outline" asChild className="mt-8">
            <Link to="/about">
              More about Kuber
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </motion.div>

        <motion.dl
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="self-start rounded-2xl border border-border bg-card p-8 shadow-lg"
        >
          <img
            src={kitsLogo}
            alt="Kuber Intelligent Tech Systems (Pvt) Ltd"
            width={900}
            height={282}
            loading="lazy"
            className="mb-6 h-auto w-full max-w-xs"
          />
          <div className="border-t border-border pt-5">
            <dt className="text-sm text-muted-foreground">Brand</dt>
            <dd className="mt-1 text-lg font-semibold text-foreground">Kuber Technologies</dd>
          </div>
          <div className="mt-5 border-t border-border pt-5">
            <dt className="text-sm text-muted-foreground">Registered company</dt>
            <dd className="mt-1 text-lg font-semibold text-foreground">Kuber Intelligent Tech Systems (Pvt) Ltd</dd>
          </div>
          <div className="mt-5 border-t border-border pt-5">
            <dt className="text-sm text-muted-foreground">Based in</dt>
            <dd className="mt-1 text-lg font-semibold text-foreground">Bulawayo, Zimbabwe</dd>
          </div>
        </motion.dl>
      </div>
    </section>
  );
}

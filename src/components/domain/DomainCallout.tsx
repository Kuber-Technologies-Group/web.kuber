import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { DOMAINS_PATH } from "@/content/domains";

interface Props {
  id?: string;
  className?: string;
  title?: string;
  description?: string;
  cta?: string;
}

/**
 * Signpost to the Domains page. It deliberately has no search box: domain search lives on
 * /services/domains only, so every search starts and ends in one place with one next step.
 */
export function DomainCallout({
  id,
  className,
  title = "Find Your .co.zw Domain",
  description = "Your domain is your address online and the base for your website and business email. See if your name is free, then let Kuber register it and set it up.",
  cta = "Search for a Domain",
}: Props) {
  return (
    <section id={id} className={cn("section-padding scroll-mt-20", className ?? "bg-secondary/30")}>
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto grid max-w-5xl items-center gap-6 rounded-3xl border border-primary/20 bg-gradient-to-br from-primary/10 to-accent/10 p-6 md:grid-cols-[auto_1fr_auto] md:gap-8 md:p-10"
        >
          <span className="hidden h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 md:flex">
            <Globe className="h-7 w-7 text-primary" aria-hidden="true" />
          </span>
          <div>
            <h2 className="mb-2 text-2xl font-bold text-foreground md:text-3xl">{title}</h2>
            <p className="text-muted-foreground">{description}</p>
            <p className="mt-2 text-sm font-medium text-primary">.co.zw from $5 a year · DNS setup included</p>
          </div>
          <Button size="lg" asChild className="w-full md:w-auto">
            <Link to={DOMAINS_PATH}>
              {cta}
              <ArrowRight className="h-5 w-5" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}

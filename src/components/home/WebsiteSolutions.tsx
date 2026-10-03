import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const levels = [
  {
    level: 1,
    name: "Starter",
    body: "For businesses establishing their online presence.",
    cta: "Request a Quote",
    href: "/contact?service=websites&plan=starter",
  },
  {
    level: 2,
    name: "Foundation",
    body: "For businesses that need a stronger website with additional functionality.",
    cta: "Request a Quote",
    href: "/contact?service=websites&plan=foundation",
  },
  {
    level: 3,
    name: "Custom",
    body: "For organisations requiring custom applications or advanced functionality.",
    cta: "Discuss Your Project",
    href: "/contact?service=software",
  },
];

export function WebsiteSolutions() {
  return (
    <section id="solutions" className="section-padding bg-background scroll-mt-20">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto mb-16 max-w-2xl text-center"
        >
          <span className="text-sm font-semibold uppercase tracking-wider text-primary">Website Solutions</span>
          <h2 className="mb-4 mt-3 text-3xl font-bold text-foreground md:text-4xl">Build a Stronger Online Presence</h2>
          <p className="text-muted-foreground">
            Your website is often the first interaction customers have with your business. We build professional,
            responsive websites that help businesses communicate their value and generate enquiries.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {levels.map((l, i) => (
            <motion.article
              key={l.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex flex-col rounded-2xl border border-border bg-card p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <span className="flex h-8 items-end gap-1" aria-hidden="true">
                {[1, 2, 3].map((n) => (
                  <span
                    key={n}
                    className={cn("w-2.5 rounded-sm", n <= l.level ? "bg-primary" : "bg-border")}
                    style={{ height: `${n * 33}%` }}
                  />
                ))}
              </span>
              <h3 className="mb-2 mt-5 text-xl font-semibold text-foreground">{l.name}</h3>
              <p className="mb-8 text-sm leading-relaxed text-muted-foreground">{l.body}</p>
              <Button asChild variant={l.level === 3 ? "default" : "outline"} className="mt-auto w-full">
                <Link to={l.href}>
                  {l.cta}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

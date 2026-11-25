import { motion } from "framer-motion";
import { Wheat, Briefcase, Palette, Store } from "lucide-react";

/** Each sector is backed by real client work; add a sector only when there is a project to point to. */
const industries = [
  { icon: Wheat, title: "Agriculture", description: "Websites for farming and food producers", client: "Atomc Chickens" },
  { icon: Briefcase, title: "Professional Services", description: "Corporate websites for advisory and consulting firms", client: "Drift Solutions" },
  { icon: Palette, title: "Branding & Printing", description: "Websites that showcase work and bring in quote requests", client: "BrandingHub" },
  { icon: Store, title: "Small Businesses", description: "Websites, email and domains for businesses getting online", client: null as string | null },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.4 } },
};

export function IndustriesSection() {
  return (
    <section className="section-padding bg-secondary/30">
      <div className="container-custom">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-sm font-semibold text-primary uppercase tracking-wider">
            Who We Work With
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-3 mb-4">
            Businesses Like Yours
          </h2>
          <p className="text-muted-foreground">
            From farms to consulting firms, we help Zimbabwean businesses look
            professional online and keep their technology working.
          </p>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {industries.map((industry) => (
            <motion.div
              key={industry.title}
              variants={itemVariants}
              className="bg-card rounded-2xl p-6 border border-border text-center hover:border-primary/30 hover:shadow-lg transition-all duration-300 group"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                <industry.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-sm font-semibold text-foreground mb-1">{industry.title}</h3>
              <p className="text-xs text-muted-foreground">{industry.description}</p>
              {industry.client && (
                <p className="mt-3 text-xs font-medium text-primary">Client: {industry.client}</p>
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

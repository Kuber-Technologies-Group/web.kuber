import { motion } from "framer-motion";
import { 
  Wheat, Building2, Truck, ShoppingCart, Wrench, Rocket 
} from "lucide-react";

const industries = [
  { icon: Wheat, title: "Agriculture", description: "Smart farming and agritech solutions" },
  { icon: Building2, title: "Real Estate", description: "Property management and digital tools" },
  { icon: Truck, title: "Logistics", description: "Fleet management and supply chain tech" },
  { icon: ShoppingCart, title: "E-Commerce", description: "Online stores and payment systems" },
  { icon: Wrench, title: "Engineering", description: "Project management and CAD solutions" },
  { icon: Rocket, title: "Startups", description: "MVP development and tech advisory" },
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
            Industries
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-3 mb-4">
            Expanding Across Industries
          </h2>
          <p className="text-muted-foreground">
            Our adaptable technology platform serves diverse sectors — and we're 
            always expanding into new frontiers.
          </p>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4"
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
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

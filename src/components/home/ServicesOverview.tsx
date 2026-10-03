import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { 
  Code, Globe, Headphones, Megaphone, Monitor, Mail, ArrowRight 
} from "lucide-react";

const serviceCategories = [
  {
    icon: Code,
    title: "Technology Services",
    description: "Custom software, web & mobile apps, and system integration.",
    href: "/services#technology",
    gradient: "from-primary to-kuber-cyan",
  },
  {
    icon: Mail,
    title: "Business Email",
    description: "Professional email on your own domain, from $3.99 a month. See plans and pricing.",
    href: "/services/business-email",
    gradient: "from-primary to-violet-500",
  },
  {
    icon: Globe,
    title: "IT Infrastructure",
    description: "Networking, hosting solutions, and cloud services.",
    href: "/services#infrastructure",
    gradient: "from-kuber-cyan to-emerald-500",
  },
  {
    icon: Headphones,
    title: "Support & Consulting",
    description: "IT support, business consulting, and professional training.",
    href: "/services#consulting",
    gradient: "from-violet-500 to-primary",
  },
  {
    icon: Megaphone,
    title: "Digital & Media",
    description: "Digital marketing, branding, and media production.",
    href: "/services#digital",
    gradient: "from-orange-500 to-rose-500",
  },
  {
    icon: Monitor,
    title: "Hardware Supply",
    description: "Computers, accessories, and equipment procurement.",
    href: "/services#hardware",
    gradient: "from-emerald-500 to-teal-500",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export function ServicesOverview() {
  return (
    <section className="section-padding bg-background">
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
            Our Services
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-3 mb-4">
            Comprehensive Technology Solutions
          </h2>
          <p className="text-muted-foreground">
            End-to-end technology and business services designed to help 
            organizations innovate, scale, and succeed.
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {serviceCategories.map((service) => (
            <motion.div key={service.title} variants={itemVariants} className="h-full">
              <Link
                to={service.href}
                className="group block h-full bg-card rounded-2xl p-8 border border-border hover:border-primary/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${service.gradient} flex items-center justify-center mb-6`}>
                  <service.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {service.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                  {service.description}
                </p>
                <span className="inline-flex items-center gap-2 text-sm font-medium text-primary">
                  Learn more
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

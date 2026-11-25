import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Code, Globe, Headphones, LayoutTemplate, Monitor, Mail, ArrowRight
} from "lucide-react";

const serviceCategories = [
  {
    icon: LayoutTemplate,
    title: "Websites",
    description: "Professional, mobile-friendly websites that explain what you do and bring in enquiries.",
    href: "/services#websites",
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
    title: "Hosting & Domains",
    description: "Web hosting, .co.zw and .com domains from $5 a year, and DNS set up for you.",
    href: "/services#hosting",
    gradient: "from-kuber-cyan to-emerald-500",
  },
  {
    icon: Code,
    title: "Software Development",
    description: "Custom systems and web applications for the way your business works.",
    href: "/services#software",
    gradient: "from-violet-500 to-primary",
  },
  {
    icon: Headphones,
    title: "IT Support & Infrastructure",
    description: "Networking, servers, security and day-to-day IT support.",
    href: "/services#it-support",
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
            What We Do
          </h2>
          <p className="text-muted-foreground">
            Everything a business needs to look professional online and keep its
            technology running, from one local team.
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

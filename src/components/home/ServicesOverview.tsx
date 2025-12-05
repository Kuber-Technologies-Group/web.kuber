import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Mail, Globe, Code, Briefcase, ArrowRight } from "lucide-react";

const services = [
  {
    icon: Mail,
    title: "Email Hosting",
    description: "Professional business email solutions with custom domains, reliable servers, and expert support.",
    href: "/services#email",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: Globe,
    title: "Domain Services",
    description: "Domain registration, acquisition, resale, and secure DNS management for your business.",
    href: "/services#domains",
    color: "from-emerald-500 to-teal-500",
  },
  {
    icon: Code,
    title: "IT Consulting",
    description: "Expert guidance on system design, software development, and digital transformation.",
    href: "/services#consulting",
    color: "from-violet-500 to-purple-500",
  },
  {
    icon: Briefcase,
    title: "Business Advisory",
    description: "Strategic planning, digital growth support, and tailored solutions for SMEs.",
    href: "/services#advisory",
    color: "from-orange-500 to-amber-500",
  },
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
            Everything You Need to Grow
          </h2>
          <p className="text-muted-foreground">
            From email hosting to business strategy, we provide comprehensive solutions
            to power your digital success.
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {services.map((service) => (
            <motion.div key={service.title} variants={itemVariants}>
              <Link
                to={service.href}
                className="group block card-elevated p-8 card-hover"
              >
                <div className="flex items-start gap-5">
                  <div
                    className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center flex-shrink-0`}
                  >
                    <service.icon className="w-7 h-7 text-white" />
                  </div>
                  <div className="flex-1">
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
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

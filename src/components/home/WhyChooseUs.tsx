import { motion } from "framer-motion";
import { Shield, HeadphonesIcon, Lock, Lightbulb } from "lucide-react";

const pillars = [
  {
    icon: Shield,
    title: "Reliability",
    description: "99.9% uptime guarantee with enterprise-grade infrastructure you can depend on.",
  },
  {
    icon: HeadphonesIcon,
    title: "Expert Support",
    description: "Dedicated support team available 24/7 to help you succeed at every step.",
  },
  {
    icon: Lock,
    title: "Security",
    description: "Advanced security protocols and encryption to protect your data and privacy.",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description: "Cutting-edge solutions that keep your business ahead of the competition.",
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

export function WhyChooseUs() {
  return (
    <section className="section-padding bg-secondary/50">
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
            Why Choose Kuber
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-3 mb-4">
            Built on Four Core Pillars
          </h2>
          <p className="text-muted-foreground">
            We're committed to delivering excellence in everything we do. Here's what
            sets us apart from the competition.
          </p>
        </motion.div>

        {/* Pillars Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {pillars.map((pillar) => (
            <motion.div
              key={pillar.title}
              variants={itemVariants}
              className="bg-card rounded-2xl p-8 border border-border text-center card-hover"
            >
              <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-6">
                <pillar.icon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-3">
                {pillar.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {pillar.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

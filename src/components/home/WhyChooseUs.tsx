import { motion } from "framer-motion";
import { Lightbulb, Layers, TrendingUp, Users, Shield, Headphones } from "lucide-react";

const reasons = [
  {
    icon: Lightbulb,
    title: "Innovative Solutions",
    description: "Cutting-edge technology that keeps your business ahead of the curve.",
  },
  {
    icon: Layers,
    title: "End-to-End Services",
    description: "From strategy to execution, we cover every step of your digital journey.",
  },
  {
    icon: TrendingUp,
    title: "Scalable Systems",
    description: "Solutions that grow with your business, from startup to enterprise.",
  },
  {
    icon: Users,
    title: "Customer-Centric",
    description: "Your success is our priority. We tailor every solution to your needs.",
  },
  {
    icon: Shield,
    title: "Reliable & Secure",
    description: "Secure hosting, spam protection and properly configured DNS, set up and maintained for you.",
  },
  {
    icon: Headphones,
    title: "Dedicated Support",
    description: "A local team you can reach by phone, email or WhatsApp, Monday to Friday, 8am to 6pm.",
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

export function WhyChooseUs() {
  return (
    <section className="section-padding dark-section relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/5 blur-[100px]" />
      </div>

      <div className="container-custom relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-sm font-semibold text-kuber-cyan uppercase tracking-wider">
            Why Choose Us
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mt-3 mb-4">
            Why Kuber Technologies?
          </h2>
          <p className="text-white/60">
            We combine technical excellence with business understanding to deliver 
            solutions that truly make a difference.
          </p>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {reasons.map((reason) => (
            <motion.div
              key={reason.title}
              variants={itemVariants}
              className="glass-dark rounded-2xl p-8 hover:bg-white/10 transition-all duration-300 group"
            >
              <div className="w-14 h-14 rounded-2xl bg-primary/20 flex items-center justify-center mb-6 group-hover:bg-primary/30 transition-colors">
                <reason.icon className="w-7 h-7 text-kuber-cyan" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-3">
                {reason.title}
              </h3>
              <p className="text-sm text-white/60 leading-relaxed">
                {reason.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

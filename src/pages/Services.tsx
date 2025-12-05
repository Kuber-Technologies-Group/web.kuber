import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { 
  Mail, Globe, Code, Briefcase, ArrowRight, Check, 
  Server, Shield, Headphones, Zap, Database, Settings,
  TrendingUp, Users, Target, Lightbulb
} from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";

const services = [
  {
    id: "email",
    icon: Mail,
    color: "from-blue-500 to-cyan-500",
    title: "Email Hosting Services",
    description: "Professional business email solutions that help you communicate with confidence and credibility.",
    features: [
      { icon: Server, text: "Custom domain emails (you@yourcompany.com)" },
      { icon: Shield, text: "Advanced spam & virus protection" },
      { icon: Headphones, text: "24/7 technical support" },
      { icon: Zap, text: "99.9% uptime guarantee" },
      { icon: Database, text: "Generous storage options" },
      { icon: Settings, text: "Easy setup & migration assistance" },
    ],
  },
  {
    id: "domains",
    icon: Globe,
    color: "from-emerald-500 to-teal-500",
    title: "Domain Purchase & Resale",
    description: "Secure your online identity with our comprehensive domain services. From registration to resale, we've got you covered.",
    features: [
      { icon: Globe, text: "Wide range of TLDs (.com, .co.zw, .org, etc.)" },
      { icon: Shield, text: "Secure domain transfers" },
      { icon: Settings, text: "DNS management & configuration" },
      { icon: TrendingUp, text: "Domain valuation & resale services" },
      { icon: Zap, text: "Instant domain registration" },
      { icon: Headphones, text: "Expert consultation on domain strategy" },
    ],
  },
  {
    id: "consulting",
    icon: Code,
    color: "from-violet-500 to-purple-500",
    title: "IT & Software Consulting",
    description: "Transform your business with expert technology guidance. We help you make smart decisions about systems and software.",
    features: [
      { icon: Database, text: "System architecture & design" },
      { icon: Code, text: "Software development guidance" },
      { icon: TrendingUp, text: "Digital transformation roadmaps" },
      { icon: Shield, text: "Security assessments & recommendations" },
      { icon: Settings, text: "Technology stack optimization" },
      { icon: Users, text: "Team training & capability building" },
    ],
  },
  {
    id: "advisory",
    icon: Briefcase,
    color: "from-orange-500 to-amber-500",
    title: "Business Advisory",
    description: "Strategic guidance to help your business grow. From planning to execution, we're your trusted partner.",
    features: [
      { icon: Target, text: "Business strategy development" },
      { icon: TrendingUp, text: "Digital growth planning" },
      { icon: Lightbulb, text: "Innovation & market analysis" },
      { icon: Users, text: "SME support & mentorship" },
      { icon: Database, text: "Process optimization" },
      { icon: Briefcase, text: "Operational efficiency consulting" },
    ],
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

const Services = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="section-padding bg-secondary/30">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl mx-auto text-center"
          >
            <span className="text-sm font-semibold text-primary uppercase tracking-wider">
              Our Services
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mt-3 mb-6">
              Comprehensive Digital Solutions
            </h1>
            <p className="text-lg text-muted-foreground">
              From email hosting to business strategy, we provide end-to-end solutions
              designed to help your business thrive in the digital age.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services */}
      {services.map((service, index) => (
        <section
          key={service.id}
          id={service.id}
          className={`section-padding ${index % 2 === 0 ? "bg-background" : "bg-secondary/30"}`}
        >
          <div className="container-custom">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
            >
              {/* Content */}
              <motion.div variants={itemVariants} className={index % 2 === 1 ? "lg:order-2" : ""}>
                <div
                  className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-6`}
                >
                  <service.icon className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                  {service.title}
                </h2>
                <p className="text-lg text-muted-foreground mb-8">
                  {service.description}
                </p>
                <Button size="lg" asChild>
                  <Link to="/contact">
                    Request Consultation
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                </Button>
              </motion.div>

              {/* Features */}
              <motion.div
                variants={itemVariants}
                className={`grid grid-cols-1 sm:grid-cols-2 gap-4 ${index % 2 === 1 ? "lg:order-1" : ""}`}
              >
                {service.features.map((feature) => (
                  <div
                    key={feature.text}
                    className="flex items-start gap-3 p-4 rounded-xl bg-card border border-border"
                  >
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <feature.icon className="w-5 h-5 text-primary" />
                    </div>
                    <span className="text-sm text-foreground font-medium">
                      {feature.text}
                    </span>
                  </div>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </section>
      ))}

      {/* CTA */}
      <section className="section-padding bg-foreground">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-2xl mx-auto text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-background mb-6">
              Not Sure What You Need?
            </h2>
            <p className="text-lg text-background/70 mb-8">
              Our team will help you identify the right solutions for your business.
              Schedule a free consultation today.
            </p>
            <Button
              size="xl"
              className="bg-background text-foreground hover:bg-background/90"
              asChild
            >
              <Link to="/contact">
                Talk to an Expert
                <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Services;

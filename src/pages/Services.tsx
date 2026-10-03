import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { 
  Code, Globe, Headphones, Megaphone, Monitor, ArrowRight,
  Server, Shield, Zap, Database, Settings, Users,
  Wifi, Cloud, HardDrive, TrendingUp, Target, Lightbulb,
  Palette, Volume2, Mail, Smartphone
} from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";

const serviceCategories = [
  {
    id: "technology",
    icon: Code,
    gradient: "from-primary to-kuber-cyan",
    title: "Technology Services",
    description: "Custom software solutions built to drive your business forward with modern, scalable architectures.",
    services: [
      { icon: Code, text: "Custom Software Development" },
      { icon: Smartphone, text: "Web & Mobile Applications" },
      { icon: Database, text: "System Integration" },
      { icon: Settings, text: "API Development & Management" },
      { icon: Cloud, text: "SaaS Product Development" },
      { icon: Shield, text: "Quality Assurance & Testing" },
    ],
  },
  {
    id: "infrastructure",
    icon: Globe,
    gradient: "from-kuber-cyan to-emerald-500",
    title: "IT Infrastructure",
    description: "Robust networking and hosting solutions that keep your business running 24/7 with enterprise reliability.",
    services: [
      { icon: Wifi, text: "Networking & LAN/WAN Setup" },
      { icon: Mail, text: "Email & Web Hosting" },
      { icon: Cloud, text: "Cloud Services & Migration" },
      { icon: Server, text: "Server Setup & Management" },
      { icon: Globe, text: "Domain Registration & DNS" },
      { icon: Shield, text: "Cybersecurity Solutions" },
    ],
  },
  {
    id: "consulting",
    icon: Headphones,
    gradient: "from-violet-500 to-primary",
    title: "Support & Consulting",
    description: "Expert guidance and ongoing support to ensure your technology investments deliver maximum value.",
    services: [
      { icon: Headphones, text: "IT Support & Maintenance" },
      { icon: Target, text: "Business Consulting" },
      { icon: Users, text: "Professional Training" },
      { icon: TrendingUp, text: "Digital Transformation" },
      { icon: Lightbulb, text: "Technology Strategy" },
      { icon: Settings, text: "Process Optimization" },
    ],
  },
  {
    id: "digital",
    icon: Megaphone,
    gradient: "from-orange-500 to-rose-500",
    title: "Digital & Media",
    description: "Comprehensive digital marketing and media production to amplify your brand's presence and reach.",
    services: [
      { icon: Megaphone, text: "Digital Marketing Campaigns" },
      { icon: Palette, text: "Branding & Identity Design" },
      { icon: Volume2, text: "Audio, Sound & Lighting" },
      { icon: TrendingUp, text: "SEO & Content Strategy" },
      { icon: Globe, text: "Social Media Management" },
      { icon: Zap, text: "Video & Media Production" },
    ],
  },
  {
    id: "hardware",
    icon: Monitor,
    gradient: "from-emerald-500 to-teal-500",
    title: "Hardware Supply",
    description: "Quality computer hardware and accessories sourced from trusted manufacturers at competitive prices.",
    services: [
      { icon: Monitor, text: "Desktop & Laptop Computers" },
      { icon: HardDrive, text: "Storage & Backup Solutions" },
      { icon: Wifi, text: "Networking Equipment" },
      { icon: Server, text: "Servers & Racks" },
      { icon: Settings, text: "Peripherals & Accessories" },
      { icon: Shield, text: "Warranty & Support Plans" },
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
      <section className="dark-section relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute -top-1/3 -right-1/4 w-[600px] h-[600px] rounded-full bg-primary/10 blur-[100px]" />
        </div>
        <div className="container-custom relative z-10 section-padding">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl mx-auto text-center"
          >
            <span className="text-sm font-semibold text-kuber-cyan uppercase tracking-wider">
              Our Services
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-white mt-3 mb-6">
              Comprehensive Technology Solutions
            </h1>
            <p className="text-lg text-white/60">
              From software development to IT infrastructure, digital marketing to hardware 
              supply — we deliver full-spectrum technology services.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services */}
      {serviceCategories.map((category, index) => (
        <section
          key={category.id}
          id={category.id}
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
                <div className={`inline-flex w-16 h-16 rounded-2xl bg-gradient-to-br ${category.gradient} items-center justify-center mb-6`}>
                  <category.icon className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                  {category.title}
                </h2>
                <p className="text-lg text-muted-foreground mb-8">
                  {category.description}
                </p>
                <Button size="lg" asChild>
                  <Link to="/contact">
                    Request Consultation
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                </Button>
              </motion.div>

              {/* Services grid */}
              <motion.div variants={itemVariants} className={index % 2 === 1 ? "lg:order-1" : ""}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {category.services.map((service) => (
                    <div
                      key={service.text}
                      className="flex items-start gap-3 p-4 rounded-xl bg-card border border-border hover:border-primary/30 transition-colors"
                    >
                      <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <service.icon className="w-4 h-4 text-primary" />
                      </div>
                      <span className="text-sm font-medium text-foreground mt-1.5">
                        {service.text}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>
      ))}

      {/* Business Email plans callout */}
      <section className="section-padding bg-secondary/30">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="grid items-center gap-8 rounded-3xl border border-primary/20 bg-gradient-to-br from-primary/10 to-accent/10 p-8 md:grid-cols-[1fr_auto] md:p-12"
          >
            <div>
              <h2 className="mb-3 text-2xl font-bold text-foreground md:text-3xl">Business Email on Your Own Domain</h2>
              <p className="max-w-2xl text-muted-foreground">
                Secure mail hosting, webmail access and technical support, with plans from $3.99 a month. Compare
                mailboxes, aliases and storage, billed monthly or annually.
              </p>
            </div>
            <Button size="xl" asChild>
              <Link to="/services/business-email">
                View Email Plans
                <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="dark-section section-padding relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute bottom-0 left-1/3 w-[500px] h-[500px] rounded-full bg-primary/10 blur-[100px]" />
        </div>
        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-2xl mx-auto text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Not Sure What You Need?
            </h2>
            <p className="text-lg text-white/60 mb-8">
              Our team will help you identify the right solutions for your business. 
              Schedule a free consultation today.
            </p>
            <Button size="xl" asChild className="shadow-glow">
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

import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Code, Globe, Headphones, Megaphone, Monitor, ArrowRight,
  Server, Shield, Database, Settings, Users,
  Wifi, Cloud, HardDrive, Lightbulb, Palette, Volume2, Mail, Smartphone,
  LayoutTemplate, ShoppingCart, Search, MessageCircle, Lock, Inbox, Filter, AtSign, Video,
} from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";

import { Seo } from "@/components/Seo";
/** Ordered by what Kuber sells most. `aliases` keep old #anchors (footer, shared links) working. */
const serviceCategories = [
  {
    id: "websites",
    aliases: [] as string[],
    icon: LayoutTemplate,
    gradient: "from-primary to-kuber-cyan",
    title: "Websites",
    description:
      "Your website is often the first thing a customer sees. We design and build professional, mobile-friendly websites that explain what you do and bring in enquiries. Choose Starter, Foundation or a fully custom build.",
    cta: { label: "Request a Website Quote", href: "/contact?service=websites" },
    services: [
      { icon: LayoutTemplate, text: "Business & Company Websites" },
      { icon: Smartphone, text: "Mobile-Friendly Design" },
      { icon: MessageCircle, text: "Contact Forms & WhatsApp Links" },
      { icon: Search, text: "Search Engine Setup" },
      { icon: ShoppingCart, text: "Online Stores" },
      { icon: Settings, text: "Updates & Maintenance" },
    ],
  },
  {
    id: "email",
    aliases: [],
    icon: Mail,
    gradient: "from-primary to-violet-500",
    title: "Business Email",
    description:
      "Professional email on your own domain, like you@yourbusiness.co.zw. Secure hosting, webmail and support, with plans from $3.99 a month, billed monthly or annually.",
    cta: { label: "View Email Plans", href: "/services/business-email" },
    services: [
      { icon: AtSign, text: "Email on Your Own Domain" },
      { icon: Lock, text: "Secure Mail Hosting" },
      { icon: Inbox, text: "Webmail, Mobile & Desktop" },
      { icon: Filter, text: "Spam Protection" },
      { icon: Globe, text: "DNS Configuration" },
      { icon: Headphones, text: "Mailbox Setup & Support" },
    ],
  },
  {
    id: "hosting",
    aliases: [],
    icon: Globe,
    gradient: "from-kuber-cyan to-emerald-500",
    title: "Hosting & Domains",
    description:
      "Register your .co.zw or .com domain, host your website and have your DNS set up correctly, so your site and email just work. .co.zw domains from $5 a year.",
    cta: { label: "See Domain Pricing", href: "/pricing" },
    services: [
      { icon: Globe, text: "Domain Registration (.co.zw, .com, .org)" },
      { icon: Server, text: "Website Hosting" },
      { icon: Settings, text: "DNS Management" },
      { icon: Lock, text: "SSL Certificates" },
      { icon: Cloud, text: "Cloud Services & Migration" },
      { icon: Database, text: "Backups" },
    ],
  },
  {
    id: "software",
    aliases: ["technology"],
    icon: Code,
    gradient: "from-violet-500 to-primary",
    title: "Software Development",
    description:
      "When an off-the-shelf tool doesn't fit, we build custom systems and web applications around the way your business works.",
    cta: { label: "Discuss Your Project", href: "/contact?service=software" },
    services: [
      { icon: Code, text: "Custom Business Systems" },
      { icon: Smartphone, text: "Web & Mobile Applications" },
      { icon: Database, text: "System Integration" },
      { icon: Settings, text: "APIs & Automation" },
      { icon: Shield, text: "Testing & Quality Assurance" },
      { icon: Headphones, text: "Ongoing Maintenance" },
    ],
  },
  {
    id: "it-support",
    aliases: ["infrastructure", "consulting"],
    icon: Headphones,
    gradient: "from-orange-500 to-rose-500",
    title: "IT Support & Infrastructure",
    description:
      "Office networks, servers, security and day-to-day IT support, plus practical advice on what technology to invest in.",
    cta: { label: "Request IT Support", href: "/contact?service=infrastructure" },
    services: [
      { icon: Wifi, text: "Networking & LAN/WAN Setup" },
      { icon: Server, text: "Server Setup & Management" },
      { icon: Shield, text: "Cybersecurity" },
      { icon: Headphones, text: "IT Support & Maintenance" },
      { icon: Lightbulb, text: "Technology Consulting" },
      { icon: Users, text: "Staff Training" },
    ],
  },
  {
    id: "hardware",
    aliases: [],
    icon: Monitor,
    gradient: "from-emerald-500 to-teal-500",
    title: "Hardware Supply",
    description: "Quality computer hardware and accessories sourced from trusted manufacturers at competitive prices.",
    cta: { label: "Request a Hardware Quote", href: "/contact?service=hardware" },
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

const alsoAvailable = [
  { icon: Palette, text: "Branding & identity design" },
  { icon: Megaphone, text: "Digital marketing & social media" },
  { icon: Volume2, text: "Audio, sound & lighting" },
  { icon: Video, text: "Video & media production" },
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
      <Seo
        title="Website Design, Business Email, Hosting & IT Services | Kuber Technologies"
        description="Website design, business email, web hosting, .co.zw domain registration, custom software and IT support for businesses in Bulawayo and across Zimbabwe."
        path="/services"
      />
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
              Websites, Email &amp; IT for Your Business
            </h1>
            <p className="text-lg text-white/60">
              Get online with a professional website and email on your own domain, then let us
              look after the hosting, software and IT behind it.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services */}
      {serviceCategories.map((category, index) => (
        <section
          key={category.id}
          id={category.id}
          className={`section-padding scroll-mt-20 ${index % 2 === 0 ? "bg-background" : "bg-secondary/30"}`}
        >
          {category.aliases.map((alias) => (
            <span key={alias} id={alias} className="block scroll-mt-20" aria-hidden="true" />
          ))}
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
                  <Link to={category.cta.href}>
                    {category.cta.label}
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

      {/* Smaller services, kept visible without competing with the core offer */}
      <section id="digital" className="section-padding scroll-mt-20 bg-secondary/30">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="grid items-center gap-8 rounded-3xl border border-border bg-card p-8 md:grid-cols-[1fr_auto] md:p-12"
          >
            <div>
              <h2 className="mb-3 text-2xl font-bold text-foreground md:text-3xl">Also Available</h2>
              <p className="mb-6 max-w-2xl text-muted-foreground">
                Through our digital and media team, we also help with:
              </p>
              <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {alsoAvailable.map((item) => (
                  <li key={item.text} className="flex items-center gap-3 text-sm font-medium text-foreground">
                    <item.icon className="h-4 w-4 text-primary" aria-hidden="true" />
                    {item.text}
                  </li>
                ))}
              </ul>
            </div>
            <Button size="lg" variant="outline" asChild>
              <Link to="/contact?service=digital">
                Ask About These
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

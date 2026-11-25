import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Target, Eye, Heart, Star, ArrowRight } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import teamCollaboration from "@/assets/team-collaboration.jpg";
import kitsLogo from "@/assets/brand/kits-logo-color.webp";
import kuberLogo from "@/assets/brand/kuber-logo-color.png";

import { Seo } from "@/components/Seo";
const values = [
  {
    icon: Star,
    title: "Practical",
    description: "We recommend what your business actually needs, not the most expensive option.",
  },
  {
    icon: Heart,
    title: "Integrity",
    description: "Clear quotes, published prices and straight answers. No hidden fees.",
  },
  {
    icon: Target,
    title: "Reliability",
    description: "We do what we agreed, when we agreed, and stay reachable after launch.",
  },
  {
    icon: Eye,
    title: "Local",
    description: "A Bulawayo-based team that understands how Zimbabwean businesses work.",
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

const About = () => {
  return (
    <Layout>
      <Seo
        title="About Kuber Technologies | Kuber Intelligent Tech Systems (Pvt) Ltd"
        description="Kuber Technologies is the trading name of Kuber Intelligent Tech Systems (Pvt) Ltd, a Bulawayo-based technology company helping Zimbabwean businesses get online."
        path="/about"
      />
      {/* Hero */}
      <section className="dark-section relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute -top-1/3 left-1/4 w-[600px] h-[600px] rounded-full bg-primary/10 blur-[100px]" />
        </div>
        <div className="container-custom relative z-10 section-padding">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl mx-auto text-center"
          >
            <span className="text-sm font-semibold text-kuber-cyan uppercase tracking-wider">
              About Kuber Technologies
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-white mt-3 mb-6">
              Technology With Purpose
            </h1>
            <p className="text-lg text-white/60">
              A Zimbabwean technology company helping businesses get online, communicate
              professionally and run on technology that works.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                Our Story
              </h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Kuber Technologies is the trading name of Kuber Intelligent Tech Systems (Pvt) Ltd,
                  a technology company based in Bulawayo, Zimbabwe. What started as an IT consultancy
                  now delivers websites, business email, hosting and software for businesses and organisations.
                </p>
                <p>
                  Many businesses still run on a free email address and no website, or on systems
                  that don't fit the way they work. We fix that, starting with whatever matters most
                  to you, whether that is a professional email address, a website that brings in
                  enquiries or a custom system.
                </p>
                <p>
                  Our goal is simple: make technology practical, accessible and useful, and stay
                  around to support it after launch.
                </p>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="relative"
            >
              <div className="rounded-3xl overflow-hidden shadow-xl">
                <img
                  src={teamCollaboration}
                  alt="Kuber Technologies team collaborating"
                  className="w-full h-auto object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Company behind the brand */}
      <section id="company" className="section-padding scroll-mt-20 bg-background">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl mx-auto text-center mb-12"
          >
            <span className="text-sm font-semibold text-primary uppercase tracking-wider">
              The Company Behind the Brand
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-3 mb-4">
              Kuber Intelligent Tech Systems (Pvt) Ltd
            </h2>
            <p className="text-muted-foreground">
              Kuber Technologies is the trading name of Kuber Intelligent Tech Systems (Pvt) Ltd, a registered
              Zimbabwean company. You work with the Kuber Technologies team day to day, and your quotations,
              agreements and invoices are issued by the registered company.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {[
              {
                logo: kuberLogo,
                alt: "Kuber Technologies",
                w: 751,
                h: 247,
                label: "Our brand",
                name: "Kuber Technologies",
                body: "The name you see on our websites, email, support and marketing.",
              },
              {
                logo: kitsLogo,
                alt: "Kuber Intelligent Tech Systems (Pvt) Ltd",
                w: 900,
                h: 282,
                label: "Registered company",
                name: "Kuber Intelligent Tech Systems (Pvt) Ltd",
                body: "The legal entity behind every quotation, agreement and invoice.",
              },
            ].map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-card rounded-2xl p-8 border border-border flex flex-col"
              >
                <div className="h-24 flex items-center mb-6">
                  <img src={item.logo} alt={item.alt} width={item.w} height={item.h} loading="lazy" className="max-h-full w-auto max-w-full" />
                </div>
                <p className="text-xs font-semibold uppercase tracking-wider text-primary">{item.label}</p>
                <h3 className="mt-1 text-lg font-bold text-foreground">{item.name}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{item.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding bg-secondary/30">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-card rounded-2xl p-8 border border-border"
            >
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
                <Target className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-4">Our Mission</h3>
              <p className="text-muted-foreground">
                To make technology practical, accessible and useful for businesses, from a
                professional email address to a complete website or custom system.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-card rounded-2xl p-8 border border-border"
            >
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
                <Eye className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-4">Our Vision</h3>
              <p className="text-muted-foreground">
                To be the technology partner Zimbabwean businesses trust to get online,
                stay online and grow.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-2xl mx-auto mb-16"
          >
            <span className="text-sm font-semibold text-primary uppercase tracking-wider">
              Our Values
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-3 mb-4">
              What We Stand For
            </h2>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {values.map((value) => (
              <motion.div
                key={value.title}
                variants={itemVariants}
                className="bg-card rounded-2xl p-6 border border-border text-center hover:shadow-lg transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <value.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{value.title}</h3>
                <p className="text-sm text-muted-foreground">{value.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="dark-section section-padding relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute bottom-0 right-1/3 w-[500px] h-[500px] rounded-full bg-primary/10 blur-[100px]" />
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
              Ready to Work Together?
            </h2>
            <p className="text-lg text-white/60 mb-8">
              Let's discuss how Kuber Technologies can help your business achieve its goals.
            </p>
            <Button size="xl" asChild className="shadow-glow">
              <Link to="/contact">
                Get in Touch
                <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default About;

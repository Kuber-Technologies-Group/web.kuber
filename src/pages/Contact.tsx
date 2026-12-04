import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { emailPlans } from "@/content/emailPlans";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, MessageCircle, Send, Clock } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { PageHero } from "@/components/layout/PageHero";
import contactHero from "@/assets/hero/contact.webp";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

import { Seo } from "@/components/Seo";
import { SocialLinks } from "@/components/SocialLinks";
import { hasSocialProfiles } from "@/content/social";
import { seo } from "@/content/seo";
const contactInfo = [
  {
    icon: Mail,
    title: "Email Us",
    description: "General enquiries & support",
    value: "info@kuber.co.zw",
    href: "mailto:info@kuber.co.zw",
  },
  {
    icon: Phone,
    title: "Call Us",
    description: "Mon-Fri, 8am-6pm CAT",
    value: "+263 77 914 6262",
    href: "tel:+263779146262",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp",
    description: "Message us directly",
    value: "Chat with us",
    href: "https://wa.me/263779146262",
  },
  {
    icon: MapPin,
    title: "Location",
    description: "Serving businesses across Zimbabwe",
    value: "Bulawayo, Zimbabwe",
    href: "",
  },
];

const INFO_EMAIL = "info@kuber.co.zw"; // delivers to both the support and sales mailboxes
const WHATSAPP_NUMBER = "263779146262";

const serviceLabels: Record<string, string> = {
  websites: "Website",
  email: "Business Email",
  hosting: "Hosting & Domains",
  software: "Software Development",
  infrastructure: "IT Support & Infrastructure",
  hardware: "Hardware Supply",
  digital: "Branding, Marketing & Media",
  other: "Other",
};

const Contact = () => {
  const { toast } = useToast();
  const [params] = useSearchParams();
  const svcMap: Record<string, string> = {
    websites: "websites", email: "email", hosting: "hosting", domains: "hosting",
    software: "software", infrastructure: "infrastructure", consulting: "infrastructure",
    hardware: "hardware", digital: "digital",
  };
  const planParam = params.get("plan");
  const domainParam = (params.get("domain") ?? "").toLowerCase();
  const requestedDomain = /^[a-z0-9-]{1,63}\.co\.zw$/.test(domainParam) ? domainParam : "";
  // "starter" exists for both websites and email, so only read it as an email plan when the CTA came from email
  const plan = params.get("service") === "email" ? emailPlans.find((p) => p.id === planParam) : undefined;
  const billing = params.get("billing") === "annual" ? "annually" : "monthly";
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    service: svcMap[params.get("service") ?? ""] ?? "",
    message: requestedDomain
      ? `I would like to register ${requestedDomain}.\n\n`
      : plan
      ? `I would like the ${plan.name} email plan, billed ${billing}.\n\n`
      : planParam
        ? `I am interested in the ${planParam} website option.\n\n`
        : "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  /** Subject and body carry the context the CTA passed (service, plan, billing) so the inbox is pre-sorted. */
  const buildEnquiry = () => {
    const serviceLabel = serviceLabels[formData.service];
    const subject = requestedDomain
      ? `Domain registration: ${requestedDomain}`
      : plan
      ? `Email plan enquiry: ${plan.name} (${billing})`
      : planParam
        ? `Website enquiry: ${planParam.charAt(0).toUpperCase() + planParam.slice(1)}`
        : serviceLabel
          ? `Enquiry: ${serviceLabel}`
          : "Website enquiry";
    const lines = [
      `Name: ${formData.name}`,
      `Email: ${formData.email}`,
      formData.phone && `Phone: ${formData.phone}`,
      formData.company && `Company: ${formData.company}`,
      serviceLabel && `Service: ${serviceLabel}`,
      "",
      formData.message,
      "",
      "Sent from the kuber.co.zw contact form",
    ].filter((l) => l !== false) as string[];
    return { subject, body: lines.join("\n") };
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const { subject, body } = buildEnquiry();
    window.location.href = `mailto:${INFO_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    toast({
      title: "Opening your email app",
      description: `Check the message and press send. If nothing opens, email ${INFO_EMAIL} or use WhatsApp.`,
    });
  };

  const handleWhatsApp = () => {
    if (!formData.name.trim() || !formData.message.trim()) {
      toast({
        title: "Add your name and message first",
        description: "Then we can open WhatsApp with your enquiry ready to send.",
        variant: "destructive",
      });
      return;
    }
    const { subject, body } = buildEnquiry();
    const text = `${subject}\n\n${body}`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
  };

  return (
    <Layout>
      <Seo {...seo.contact} />
      {/* Hero */}
      <PageHero
        eyebrow="Contact Us"
        title="Let's Build Something Great Together"
        description="Have a question or ready to get started? Our team is here to help you find the perfect technology solution."
        image={contactHero}
      />

      {/* Contact Info Cards */}
      <section className="py-12 bg-background">
        <div className="container-custom">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactInfo.map((info, index) => (
              <motion.a
                key={info.title}
                href={info.href || undefined}
                target={info.href.startsWith("http") ? "_blank" : undefined}
                rel={info.href.startsWith("http") ? "noopener noreferrer" : undefined}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-card rounded-2xl p-6 border border-border hover:border-primary/30 hover:shadow-lg transition-all duration-300 group"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <info.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-1">{info.title}</h3>
                <p className="text-sm text-muted-foreground mb-2">{info.description}</p>
                <p className="text-sm font-medium text-primary">{info.value}</p>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Map */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="bg-card rounded-2xl p-8 border border-border">
                <h2 className="text-2xl font-bold text-foreground mb-2">
                  Send us a Message
                </h2>
                <p className="text-muted-foreground mb-8">
                  Fill out the form below and we'll get back to you shortly.
                </p>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">Your Name *</label>
                      <Input name="name" value={formData.name} onChange={handleChange} placeholder="John Doe" required className="h-12" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">Email Address *</label>
                      <Input name="email" type="email" value={formData.email} onChange={handleChange} placeholder="john@company.com" required className="h-12" />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">Phone Number</label>
                      <Input name="phone" value={formData.phone} onChange={handleChange} placeholder="+263 77 123 4567" className="h-12" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">Company Name</label>
                      <Input name="company" value={formData.company} onChange={handleChange} placeholder="Your Company" className="h-12" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Service Interested In</label>
                    <select
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full h-12 px-4 rounded-xl border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                    >
                      <option value="">Select a service</option>
                      {Object.entries(serviceLabels).map(([value, label]) => (
                        <option key={value} value={value}>{label}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Your Message *</label>
                    <Textarea name="message" value={formData.message} onChange={handleChange} placeholder="Tell us about your project or inquiry..." required rows={5} className="resize-none" />
                  </div>

                  <div className="flex flex-col gap-3 sm:flex-row">
                    <Button type="submit" size="lg" className="w-full sm:flex-1">
                      Send by Email
                      <Send className="w-5 h-5" />
                    </Button>
                    <Button type="button" size="lg" variant="outline" className="w-full sm:flex-1" onClick={handleWhatsApp}>
                      <MessageCircle className="w-5 h-5" />
                      Send via WhatsApp
                    </Button>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Email opens your email app with the message ready to send to {INFO_EMAIL}. Prefer chat? Use WhatsApp.
                  </p>
                </form>
              </div>
            </motion.div>

            {/* Sidebar */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="space-y-8"
            >
              <div className="rounded-2xl overflow-hidden border border-border bg-secondary/50">
                <iframe
                  title="Map of Bulawayo, Zimbabwe"
                  src="https://maps.google.com/maps?q=Bulawayo%2C%20Zimbabwe&z=12&output=embed"
                  className="w-full h-80 block border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
                <div className="flex items-center justify-between gap-3 px-5 py-4 bg-card border-t border-border text-sm">
                  <span className="flex items-center gap-2 text-foreground">
                    <MapPin className="w-4 h-4 text-primary" />
                    Bulawayo, Zimbabwe
                  </span>
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=Bulawayo%2C%20Zimbabwe"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-primary hover:underline"
                  >
                    Open in Google Maps
                  </a>
                </div>
              </div>

              <div className="bg-card rounded-2xl p-8 border border-border">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Clock className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">Office Hours</h3>
                    <p className="text-sm text-muted-foreground">When you can reach us</p>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Monday - Friday</span>
                    <span className="font-medium text-foreground">8:00 AM - 6:00 PM</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Saturday</span>
                    <span className="font-medium text-foreground">9:00 AM - 1:00 PM</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Sunday</span>
                    <span className="font-medium text-foreground">Closed</span>
                  </div>
                </div>
              </div>

              {hasSocialProfiles && (
                <div className="bg-card rounded-2xl p-8 border border-border">
                  <h3 className="font-semibold text-foreground">Follow Us</h3>
                  <p className="text-sm text-muted-foreground mt-1 mb-5">Updates, tips and recent work from the team.</p>
                  <SocialLinks />
                </div>
              )}

              <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl p-8 border border-primary/20">
                <h3 className="font-semibold text-foreground mb-3">Which address should I use?</h3>
                <ul className="space-y-3 text-sm text-muted-foreground">
                  <li>
                    <a href="mailto:info@kuber.co.zw" className="font-medium text-primary hover:underline">info@kuber.co.zw</a>
                    <span className="block">General enquiries and support. Reaches both our support and sales teams.</span>
                  </li>
                  <li>
                    <a href="mailto:sales@kuber.co.zw" className="font-medium text-primary hover:underline">sales@kuber.co.zw</a>
                    <span className="block">Quotes, orders and new projects.</span>
                  </li>
                </ul>
                <p className="mt-4 text-sm text-muted-foreground">For urgent matters, please call or WhatsApp us directly.</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;

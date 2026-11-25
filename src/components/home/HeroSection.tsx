import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronRight, Globe, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import atomcChickensImg from "@/assets/portfolio-atomchickens.png";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden min-h-[90vh] flex items-center dark-section">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-1/3 -right-1/4 w-[800px] h-[800px] rounded-full bg-primary/10 blur-[120px] animate-pulse-glow" />
        <div className="absolute -bottom-1/3 -left-1/4 w-[600px] h-[600px] rounded-full bg-kuber-cyan/10 blur-[100px] animate-pulse-glow" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-primary/5 blur-[80px]" />
        {/* Grid pattern */}
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
          backgroundSize: '60px 60px'
        }} />
      </div>

      <div className="container-custom relative z-10">
        <div className="py-16 md:py-24 lg:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Content */}
            <div className="text-center lg:text-left">
              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8"
              >
                <span className="w-2 h-2 rounded-full bg-kuber-cyan animate-pulse" />
                <span className="text-sm font-medium text-white/80">
                  Innovating Technology. Powering Businesses.
                </span>
              </motion.div>

              {/* Headline */}
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-extrabold text-white leading-[1.1] mb-6"
              >
                Get your business online,{" "}
                <span className="text-gradient">professionally.</span>
              </motion.h1>

              {/* Subheadline */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-lg md:text-xl text-white/60 mb-10 max-w-xl mx-auto lg:mx-0"
              >
                Websites, business email on your own domain, hosting and IT support for
                Zimbabwean businesses. Professional email from $3.99 a month, set up and
                supported by a local team.
              </motion.p>

              {/* CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
              >
                <Button size="xl" asChild className="shadow-glow">
                  <Link to="/contact">
                    Get a Quote
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                </Button>
                <Button
                  size="xl"
                  variant="ghost"
                  className="text-white/80 hover:text-white hover:bg-white/10 border border-white/20"
                  asChild
                >
                  <Link to="/services/business-email">
                    See Email Plans
                    <ChevronRight className="w-5 h-5" />
                  </Link>
                </Button>
              </motion.div>

              {/* Stats */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="mt-16 grid grid-cols-3 gap-8 max-w-md mx-auto lg:mx-0"
              >
                {[
                  { value: "$3.99", label: "Business email / month" },
                  { value: "$5", label: ".co.zw domain / year" },
                  { value: "Local", label: "Bulawayo-based support" },
                ].map((stat) => (
                  <div key={stat.label} className="text-center lg:text-left">
                    <div className="text-2xl md:text-3xl font-bold text-white">{stat.value}</div>
                    <div className="text-xs text-white/50 mt-1">{stat.label}</div>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Right side - a real client website, with the services around it */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="relative hidden lg:block"
            >
              <div className="absolute -inset-8 rounded-[2.5rem] bg-gradient-to-br from-primary/20 to-kuber-cyan/20 blur-3xl" aria-hidden="true" />

              {/* Browser frame */}
              <a
                href="https://atomcchickens.co.zw"
                target="_blank"
                rel="noopener noreferrer"
                className="relative block rounded-2xl overflow-hidden border border-white/15 bg-white/5 shadow-2xl"
              >
                <div className="flex items-center gap-2 px-4 py-3 bg-white/10 border-b border-white/10">
                  <span className="w-2.5 h-2.5 rounded-full bg-white/25" />
                  <span className="w-2.5 h-2.5 rounded-full bg-white/25" />
                  <span className="w-2.5 h-2.5 rounded-full bg-white/25" />
                  <span className="ml-3 flex-1 rounded-md bg-white/10 px-3 py-1 text-[11px] text-white/60">
                    atomcchickens.co.zw
                  </span>
                </div>
                <img
                  src={atomcChickensImg}
                  alt="Atomc Chickens website, designed and built by Kuber Technologies"
                  width={1920}
                  height={1095}
                  className="w-full h-auto"
                />
              </a>

              {/* Floating cards */}
              <motion.div
                animate={{ y: [-5, 5, -5] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-8 -left-8 glass rounded-2xl p-4 shadow-lg flex items-center gap-3"
              >
                <span className="w-9 h-9 rounded-xl bg-primary/30 flex items-center justify-center">
                  <Mail className="w-4 h-4 text-white" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold text-white">you@yourbusiness.co.zw</p>
                  <p className="text-[10px] text-white/60">Business email from $3.99/month</p>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [5, -5, 5] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-6 -right-6 glass rounded-2xl p-4 shadow-lg flex items-center gap-3"
              >
                <span className="w-9 h-9 rounded-xl bg-kuber-cyan/30 flex items-center justify-center">
                  <Globe className="w-4 h-4 text-white" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold text-white">Website live</p>
                  <p className="text-[10px] text-white/60">Designed &amp; built by Kuber</p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

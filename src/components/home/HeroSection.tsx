import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronRight, Globe, Link2, Mail, Server, Wrench, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { projects } from "@/data/projects";
import heroBackdrop from "@/assets/hero/home.webp";

type Slide =
  | { kind: "client"; title: string; domain: string; url: string; image?: string }
  | { kind: "generic"; title: string; domain: string };

const slides: Slide[] = [
  ...projects.map((p) => ({ kind: "client" as const, title: p.title, domain: p.domain, url: p.url, image: p.image })),
  { kind: "generic", title: "Your business", domain: "yourbusiness.co.zw" },
];

const services: { icon: LucideIcon; title: string; detail: string; tint: string }[] = [
  { icon: Globe, title: "Website design & build", detail: "Fast, mobile-ready sites", tint: "bg-kuber-cyan/30" },
  { icon: Mail, title: "you@yourbusiness.co.zw", detail: "Business email from $3.99/month", tint: "bg-primary/30" },
  { icon: Link2, title: ".co.zw domains", detail: "Registered from $5/year", tint: "bg-kuber-cyan/30" },
  { icon: Server, title: "Hosting & SSL", detail: "Secure, managed hosting", tint: "bg-primary/30" },
  { icon: Wrench, title: "IT support", detail: "Local team in Bulawayo", tint: "bg-kuber-cyan/30" },
];

const ROTATE_MS = 6000;

function ServiceCard({ index }: { index: number }) {
  const s = services[index % services.length];
  const Icon = s.icon;
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={s.title}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -6 }}
        transition={{ duration: 0.35 }}
        className="glass rounded-2xl p-4 shadow-lg flex items-center gap-3"
      >
        <span className={`w-9 h-9 rounded-xl ${s.tint} flex items-center justify-center`}>
          <Icon className="w-4 h-4 text-white" aria-hidden="true" />
        </span>
        <div>
          <p className="text-xs font-semibold text-white whitespace-nowrap">{s.title}</p>
          <p className="text-[10px] text-white/60 whitespace-nowrap">{s.detail}</p>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

function GenericSiteMock() {
  return (
    <div className="relative aspect-[1920/1095] w-full bg-gradient-to-br from-primary/40 via-[#0b1530] to-kuber-cyan/30 p-8 flex flex-col">
      <div className="flex items-center justify-between">
        <div className="h-3 w-24 rounded bg-white/40" />
        <div className="flex gap-3">
          <div className="h-2 w-10 rounded bg-white/25" />
          <div className="h-2 w-10 rounded bg-white/25" />
          <div className="h-2 w-10 rounded bg-white/25" />
        </div>
      </div>
      <div className="flex-1 flex flex-col justify-center gap-4">
        <p className="text-3xl font-extrabold text-white leading-tight">
          Your website<br />could be next.
        </p>
        <div className="h-2 w-2/3 rounded bg-white/25" />
        <div className="h-2 w-1/2 rounded bg-white/20" />
        <span className="mt-2 inline-flex w-fit items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#0b1530]">
          Get a Quote <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </span>
      </div>
      <div className="grid grid-cols-3 gap-3">
        <div className="h-12 rounded-lg bg-white/10" />
        <div className="h-12 rounded-lg bg-white/10" />
        <div className="h-12 rounded-lg bg-white/10" />
      </div>
    </div>
  );
}

function HeroShowcase() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduceMotion = useReducedMotion();
  const slide = slides[index];

  useEffect(() => {
    if (paused || reduceMotion) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % slides.length), ROTATE_MS);
    return () => window.clearInterval(id);
  }, [paused, reduceMotion]);

  const frameClass = "relative block rounded-2xl overflow-hidden border border-white/15 bg-white/5 shadow-2xl";
  const frameInner = (
    <>
      <div className="flex items-center gap-2 px-4 py-3 bg-white/10 border-b border-white/10">
        <span className="w-2.5 h-2.5 rounded-full bg-white/25" />
        <span className="w-2.5 h-2.5 rounded-full bg-white/25" />
        <span className="w-2.5 h-2.5 rounded-full bg-white/25" />
        <span className="ml-3 flex-1 rounded-md bg-white/10 px-3 py-1 text-[11px] text-white/60">
          {slide.domain}
        </span>
      </div>
      <div className="relative aspect-[1920/1095]">
        <AnimatePresence initial={false}>
          <motion.div
            key={slide.domain}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="absolute inset-0"
          >
            {slide.kind === "client" ? (
              <img
                src={slide.image}
                alt={`${slide.title} website, designed and built by Kuber Technologies`}
                width={1920}
                height={1095}
                loading={index === 0 ? "eager" : "lazy"}
                className="w-full h-full object-cover object-top"
              />
            ) : (
              <GenericSiteMock />
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </>
  );

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, delay: 0.3 }}
      className="relative hidden lg:block"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="absolute -inset-8 rounded-[2.5rem] bg-gradient-to-br from-primary/20 to-kuber-cyan/20 blur-3xl" aria-hidden="true" />

      {/* Browser frame */}
      {slide.kind === "client" ? (
        <a href={slide.url} target="_blank" rel="noopener noreferrer" className={frameClass}>
          {frameInner}
        </a>
      ) : (
        <Link to="/contact" className={frameClass}>
          {frameInner}
        </Link>
      )}

      {/* Caption + slide controls */}
      <div className="relative mt-5 flex items-center justify-between pl-28">
        <p className="text-xs text-white/60" aria-live="polite">
          {slide.kind === "client" ? (
            <>
              <span className="font-semibold text-white/90">{slide.title}</span> — built by Kuber
            </>
          ) : (
            <span className="font-semibold text-white/90">Your business could be next</span>
          )}
        </p>
        <div className="flex gap-2">
          {slides.map((s, i) => (
            <button
              key={s.domain}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Show ${s.title}`}
              aria-current={i === index}
              className={`h-2 rounded-full transition-all ${i === index ? "w-6 bg-kuber-cyan" : "w-2 bg-white/30 hover:bg-white/50"}`}
            />
          ))}
        </div>
      </div>

      {/* Floating service cards, cycling through everything we offer */}
      <motion.div
        animate={reduceMotion ? undefined : { y: [5, -5, 5] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-6 -right-6"
      >
        <ServiceCard index={index * 2} />
      </motion.div>
      <motion.div
        animate={reduceMotion ? undefined : { y: [-5, 5, -5] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-6 -left-8"
      >
        <ServiceCard index={index * 2 + 1} />
      </motion.div>
    </motion.div>
  );
}

export function HeroSection() {
  const reduceMotion = useReducedMotion();
  return (
    <section className="relative overflow-hidden min-h-[90vh] flex items-center dark-section">
      {/* Background: Zimbabwe city photo under a navy wash, then the glow + grid */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-0" aria-hidden="true">
          <motion.img
            src={heroBackdrop}
            alt=""
            {...{ fetchpriority: "high" }}
            initial={{ scale: 1 }}
            animate={reduceMotion ? undefined : { scale: 1.05 }}
            transition={{ duration: 20, ease: "linear" }}
            className="h-full w-full object-cover grayscale"
          />
          <div className="absolute inset-0 bg-primary/40 mix-blend-multiply" />
          <div className="absolute inset-0 bg-[#0b1530]/90 lg:bg-transparent lg:bg-gradient-to-r lg:from-[#0b1530]/95 lg:via-[#0b1530]/80 lg:to-[#0b1530]/60" />
        </div>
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
                  Empowering Smart Business Growth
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

            {/* Right side - rotating client websites, with the services around them */}
            <HeroShowcase />
          </div>
        </div>
      </div>
    </section>
  );
}

import { useLocation, Link } from "react-router-dom";
import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Cloud, Globe, Laptop, Server, type LucideIcon } from "lucide-react";
import kuberLogo from "@/assets/brand/kuber-logo-white.png";

import { Seo } from "@/components/Seo";
import { seo } from "@/content/seo";

/* The little packet's journey: every hop shrugs it off, then it gives up. */
type Hop = {
  name: string;
  icon: LucideIcon;
  x: number; // % of stage width
  y: number; // % of stage height
  reply: string;
  ms: number;
  log: string;
};

const ORIGIN = { x: 7, y: 72 };
const GIVE_UP = { x: 50, y: 46 };

const HOPS: Hop[] = [
  { name: "edge-01", icon: Server, x: 26, y: 26, reply: "Not on my rack. Try DNS?", ms: 12, log: "not here" },
  { name: "dns", icon: Globe, x: 47, y: 76, reply: "Never heard of it.", ms: 48, log: "never heard of it" },
  { name: "cloud-eu", icon: Cloud, x: 70, y: 24, reply: "Checked the cache. Twice.", ms: 133, log: "cache miss (x2)" },
  { name: "cloud-af", icon: Cloud, x: 91, y: 70, reply: "Have you tried turning it off and on?", ms: 404, log: "* * *" },
];

const HOP_MS = 2300;
const ORIGIN_MS = 1200;
const GIVE_UP_MS = 4200;
const TRAVEL_S = 0.9;

/* step: -1 = at origin, 0..HOPS-1 = visiting hop, HOPS.length = giving up */
const GIVE_UP_STEP = HOPS.length;

const bubbleSide = (x: number) =>
  x < 30 ? "left-0" : x > 70 ? "right-0" : "left-1/2 -translate-x-1/2";

const Bubble = ({ text, x, below }: { text: string; x: number; below: boolean }) => (
  <motion.div
    key={text}
    initial={{ opacity: 0, y: below ? -6 : 6, scale: 0.9 }}
    animate={{ opacity: 1, y: 0, scale: 1 }}
    exit={{ opacity: 0, scale: 0.9 }}
    transition={{ delay: TRAVEL_S, duration: 0.25 }}
    className={`absolute ${below ? "top-full mt-3" : "bottom-full mb-3"} ${bubbleSide(x)} z-20 w-max max-w-[11rem] rounded-lg border border-white/10 bg-slate-800/95 px-2.5 py-1.5 text-left text-xs leading-snug text-slate-200 shadow-lg`}
  >
    {text}
  </motion.div>
);

const Packet = ({ step, reduce }: { step: number; reduce: boolean }) => {
  const target = step < 0 ? ORIGIN : step >= GIVE_UP_STEP ? GIVE_UP : HOPS[step];
  const prev = step <= 0 ? ORIGIN : step >= GIVE_UP_STEP ? HOPS[HOPS.length - 1] : HOPS[step - 1];
  const look = step >= GIVE_UP_STEP ? 0 : Math.sign(target.x - prev.x) * 2;
  const givingUp = step >= GIVE_UP_STEP;

  return (
    <motion.div
      className="absolute z-30 -translate-x-1/2 -translate-y-1/2"
      initial={false}
      animate={{ left: `${target.x}%`, top: `${target.y}%` }}
      transition={reduce ? { duration: 0 } : { duration: TRAVEL_S, ease: "easeInOut" }}
    >
      <motion.div
        animate={
          reduce
            ? { rotate: givingUp ? -8 : 0 }
            : givingUp
              ? { rotate: [0, -10, 10, -8], y: 0 }
              : { y: [0, -4, 0] }
        }
        transition={
          givingUp
            ? { delay: TRAVEL_S, duration: 0.6 }
            : { duration: 0.45, repeat: Infinity, ease: "easeInOut" }
        }
        className="relative flex h-9 w-12 flex-col items-center justify-center rounded-md border border-blue-300/60 bg-blue-500 shadow-[0_0_24px_rgba(59,130,246,0.6)]"
      >
        {/* eyes */}
        <motion.div
          className="flex gap-2"
          animate={{ x: look }}
          transition={{ duration: 0.2 }}
        >
          {[0, 1].map((i) => (
            <motion.span
              key={i}
              className="block h-2 w-2 rounded-full bg-white"
              animate={reduce ? undefined : { scaleY: [1, 1, 0.1, 1] }}
              transition={{ duration: 0.25, times: [0, 0.4, 0.6, 1], repeat: Infinity, repeatDelay: 2.8 }}
            />
          ))}
        </motion.div>
        <span className="mt-0.5 font-mono text-[8px] font-bold leading-none text-blue-100">GET</span>
      </motion.div>

      <AnimatePresence>
        {givingUp && (
          <Bubble text="TTL expired. I'm going home. ¯\_(ツ)_/¯" x={50} below={false} />
        )}
      </AnimatePresence>
    </motion.div>
  );
};

const NotFound = () => {
  const location = useLocation();
  const reduce = useReducedMotion() ?? false;
  const [step, setStep] = useState(reduce ? GIVE_UP_STEP : -1);

  const path = useMemo(() => {
    const p = location.pathname || "/";
    return p.length > 32 ? `${p.slice(0, 31)}…` : p;
  }, [location.pathname]);

  useEffect(() => {
    if (import.meta.env.DEV) console.warn("404:", location.pathname);
  }, [location.pathname]);

  useEffect(() => {
    if (reduce) {
      setStep(GIVE_UP_STEP);
      return;
    }
    const wait = step < 0 ? ORIGIN_MS : step >= GIVE_UP_STEP ? GIVE_UP_MS : HOP_MS;
    const t = setTimeout(() => setStep((s) => (s >= GIVE_UP_STEP ? -1 : s + 1)), wait);
    return () => clearTimeout(t);
  }, [step, reduce]);

  const visited = reduce ? HOPS.length : Math.min(step + 1, HOPS.length);

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-[#050B18] via-[#070F25] to-[#020617] px-4 py-12">
      <Seo {...seo.notFound} />

      {/* soft cloud glow */}
      <div aria-hidden className="pointer-events-none absolute inset-0 z-0">
        <div className="absolute left-10 top-16 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(120,180,255,0.22),transparent_70%)]" />
        <div className="absolute bottom-10 right-10 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(120,180,255,0.18),transparent_70%)]" />
      </div>

      <motion.div
        initial={reduce ? false : { opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="relative z-10 w-full max-w-2xl text-center text-white"
      >
        <img src={kuberLogo} alt="Kuber Technologies" className="mx-auto mb-6 h-14 w-auto sm:h-16" />

        <h1 className="text-6xl font-extrabold tracking-tight sm:text-7xl">404</h1>
        <p className="mt-3 text-lg text-slate-300">
          We sent a packet to find this page. It got lost in the cloud.
        </p>

        {/* EXITS */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/"
            className="inline-block rounded-lg bg-blue-600 px-6 py-3 text-sm font-medium text-white shadow-lg transition hover:bg-blue-500"
          >
            Take me home
          </Link>
          <Link
            to="/services/domains"
            className="inline-block rounded-lg border border-white/15 px-6 py-3 text-sm font-medium text-slate-200 transition hover:bg-white/5"
          >
            Search domains
          </Link>
          <Link
            to="/contact"
            className="inline-block rounded-lg border border-white/15 px-6 py-3 text-sm font-medium text-slate-200 transition hover:bg-white/5"
          >
            Contact us
          </Link>
        </div>

        {/* NETWORK STAGE */}
        <div
          aria-hidden
          className="relative mx-auto mt-10 h-[220px] w-full max-w-xl sm:h-[250px]"
        >
          {/* links */}
          <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <polyline
              points={[ORIGIN, ...HOPS].map((n) => `${n.x},${n.y}`).join(" ")}
              fill="none"
              stroke="rgba(120,180,255,0.35)"
              strokeWidth="1.5"
              strokeDasharray="4 5"
              vectorEffect="non-scaling-stroke"
            />
          </svg>

          {/* origin */}
          <div className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${ORIGIN.x}%`, top: `${ORIGIN.y}%` }}>
            <div className="flex flex-col items-center gap-1 opacity-70">
              <Laptop className="h-6 w-6 text-slate-300" />
              <span className="font-mono text-[10px] text-slate-400">you</span>
            </div>
          </div>

          {/* hops */}
          {HOPS.map((hop, i) => {
            const Icon = hop.icon;
            const active = step === i;
            const done = i < visited;
            return (
              <div
                key={hop.name}
                className="absolute -translate-x-1/2 -translate-y-1/2"
                style={{ left: `${hop.x}%`, top: `${hop.y}%` }}
              >
                <div className="relative flex flex-col items-center gap-1">
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-xl border transition-colors duration-500 ${
                      active
                        ? "border-blue-400 bg-blue-500/20"
                        : done
                          ? "border-red-400/40 bg-red-500/10"
                          : "border-white/10 bg-white/5"
                    }`}
                  >
                    <Icon className={`h-5 w-5 ${done && !active ? "text-red-300/80" : "text-blue-200"}`} />
                  </div>
                  <span className="font-mono text-[10px] text-slate-400">{hop.name}</span>
                  <AnimatePresence>
                    {active && !reduce && <Bubble text={hop.reply} x={hop.x} below={hop.y < 50} />}
                  </AnimatePresence>
                </div>
              </div>
            );
          })}

          <Packet step={step} reduce={reduce} />
        </div>

        {/* TRACEROUTE LOG */}
        <div className="mx-auto mt-8 w-full max-w-xl rounded-xl border border-white/10 bg-black/40 p-4 text-left font-mono text-xs leading-relaxed text-slate-300 sm:text-[13px]">
          <div className="truncate text-slate-400">
            <span className="text-emerald-400">$</span> traceroute kuber.co.zw{path}
          </div>
          {HOPS.slice(0, visited).map((hop, i) => (
            <motion.div
              key={hop.name}
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: reduce ? 0 : TRAVEL_S }}
              className="flex gap-3 whitespace-pre"
            >
              <span className="w-3 text-slate-500">{i + 1}</span>
              <span className="w-20 sm:w-24">{hop.name}</span>
              <span className={`w-14 text-right ${hop.ms === 404 ? "text-red-400" : "text-slate-400"}`}>{hop.ms} ms</span>
              <span className="text-slate-400">{hop.log}</span>
            </motion.div>
          ))}
          {step >= GIVE_UP_STEP && (
            <motion.div
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: reduce ? 0 : TRAVEL_S }}
              className="text-red-400"
            >
              ✕ TTL expired — page not found
            </motion.div>
          )}
        </div>
      </motion.div>
    </div>
  );
};

export default NotFound;

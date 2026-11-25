import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { motion } from "framer-motion";
import kuberLogo from "@/assets/brand/kuber-logo-white.png";

import { Seo } from "@/components/Seo";
/* ☁️ CLOUD (visible on dark bg) */
const Cloud = ({ className }: { className: string }) => (
  <motion.div
    className={`absolute rounded-full ${className}`}
    style={{
      background:
        "radial-gradient(circle at center, rgba(120,180,255,0.35), transparent 70%)",
      filter: "blur(60px)",
    }}
    animate={{
      x: ["-5%", "5%", "-5%"],
      y: ["0%", "-6%", "0%"],
    }}
    transition={{
      duration: 30,
      repeat: Infinity,
      ease: "easeInOut",
    }}
  />
);

/* ⚡ CIRCUIT SVG */
const Circuit = ({ className }: { className?: string }) => (
  <motion.svg
    viewBox="0 0 200 800"
    className={`absolute ${className}`}
    fill="none"
    stroke="rgba(80,160,255,0.45)"
    strokeWidth="1.2"
    animate={{ y: ["-100%", "100%"] }}
    transition={{
      duration: 18,
      repeat: Infinity,
      ease: "linear",
    }}
  >
    <path d="M100 0 V200 H40 V350 H160 V500 H80 V700" />
    <circle cx="40" cy="350" r="3" fill="rgba(120,180,255,0.8)" />
    <circle cx="160" cy="500" r="3" fill="rgba(120,180,255,0.8)" />
    <circle cx="80" cy="700" r="3" fill="rgba(120,180,255,0.8)" />
  </motion.svg>
);

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-[#050B18] via-[#070F25] to-[#020617]">
      <Seo
        title="Page Not Found | Kuber Technologies"
        description="The page you are looking for could not be found."
        path="/404"
        noindex
      />

      {/* ☁️ CLOUD LAYER */}
      <div className="absolute inset-0 z-0">
        <Cloud className="w-[500px] h-[500px] top-20 left-20" />
        <Cloud className="w-[600px] h-[600px] bottom-20 right-20" />
        <Cloud className="w-[400px] h-[400px] top-1/3 right-1/4" />
      </div>

      {/* ⚡ CIRCUIT LAYER */}
      <div className="absolute inset-0 z-0 opacity-80">
        <Circuit className="left-[20%] top-0 h-[900px]" />
        <Circuit className="left-[50%] top-0 h-[900px]" />
        <Circuit className="left-[75%] top-0 h-[900px]" />
      </div>

      {/* MAIN CONTENT */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 text-center text-white"
      >
        {/* LOGO */}
        <motion.div
          initial={{ scale: 0.85 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 90 }}
          className="mb-6 flex flex-col items-center gap-3"
        >
          <img
            src={kuberLogo}
            alt="Kuber Technologies"
            className="h-20 sm:h-24 w-auto"
          />
          <span className="text-sm tracking-wide text-slate-300">
            Empowering Smart Business Growth
          </span>
        </motion.div>

        {/* 404 */}
        <motion.h1
          className="mb-4 text-6xl font-extrabold tracking-tight"
          initial={{ scale: 0.7 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", damping: 12 }}
        >
          404
        </motion.h1>

        <p className="mb-6 text-lg text-slate-300">
          This page drifted into the cloud infrastructure ☁️
        </p>

        <motion.div whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.95 }}>
          <Link
            to="/"
            className="inline-block rounded-lg bg-blue-600 px-6 py-3 text-sm font-medium text-white shadow-lg hover:bg-blue-500 transition"
          >
            Return to Home
          </Link>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default NotFound;

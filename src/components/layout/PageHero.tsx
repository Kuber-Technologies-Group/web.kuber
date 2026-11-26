import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronRight } from "lucide-react";

type PageHeroProps = {
  eyebrow: string;
  title: ReactNode;
  description: ReactNode;
  /** Backdrop photo. Without one, the hero keeps the plain centred gradient look. */
  image?: string;
  /** Focal point for object-position, e.g. "center 30%". */
  imagePosition?: string;
  /** Extra content under the description, such as CTA buttons. */
  children?: ReactNode;
  /** Right-hand column (e.g. a product mock). Turns the hero into two columns on large screens. */
  aside?: ReactNode;
};

/**
 * Shared hero for inner pages. Photos are scene-setting stock imagery, not pictures of
 * the Kuber team or office, so they carry an empty alt and no caption.
 */
export function PageHero({ eyebrow, title, description, image, imagePosition, children, aside }: PageHeroProps) {
  const reduceMotion = useReducedMotion();

  if (!image) {
    return (
      <section className="dark-section relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute -top-1/3 left-1/3 h-[600px] w-[600px] rounded-full bg-primary/10 blur-[100px]" />
        </div>
        <div className="container-custom relative z-10 section-padding">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mx-auto max-w-3xl text-center"
          >
            <span className="text-sm font-semibold uppercase tracking-wider text-kuber-cyan">{eyebrow}</span>
            <h1 className="mb-6 mt-3 text-4xl font-bold text-white md:text-5xl">{title}</h1>
            <p className="text-lg text-white/60">{description}</p>
            {children && <div className="mt-8">{children}</div>}
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section className="dark-section relative flex min-h-[60vh] items-center overflow-hidden">
      {/* Photo + navy duotone */}
      <div className="absolute inset-0" aria-hidden="true">
        <motion.img
          src={image}
          alt=""
          {...{ fetchpriority: "high" }}
          initial={{ scale: 1 }}
          animate={reduceMotion ? undefined : { scale: 1.05 }}
          transition={{ duration: 20, ease: "linear" }}
          style={{ objectPosition: imagePosition }}
          className="h-full w-full object-cover grayscale"
        />
        <div className="absolute inset-0 bg-primary/40 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0b1530] via-[#0b1530]/85 to-[#0b1530]/40" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0b1530]/80 to-transparent" />
      </div>

      <div
        className={`container-custom relative z-10 section-padding ${
          aside ? "grid items-center gap-12 lg:grid-cols-2 lg:gap-16" : ""
        }`}
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl"
        >
          <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-1.5 text-xs text-white/50">
            <Link to="/" className="hover:text-white">Home</Link>
            <ChevronRight className="h-3 w-3" aria-hidden="true" />
            <span className="text-white/80">{eyebrow}</span>
          </nav>
          <span className="text-sm font-semibold uppercase tracking-wider text-kuber-cyan">{eyebrow}</span>
          <h1 className="mb-6 mt-3 text-4xl font-bold text-white md:text-5xl">{title}</h1>
          <p className="text-lg text-white/70">{description}</p>
          {children && <div className="mt-8">{children}</div>}
        </motion.div>
        {aside && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
          >
            {aside}
          </motion.div>
        )}
      </div>
    </section>
  );
}

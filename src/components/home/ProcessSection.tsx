import { motion } from "framer-motion";

const steps = [
  { title: "Understand", body: "We learn about your business, challenges and goals." },
  { title: "Plan", body: "We recommend the appropriate technology and approach." },
  { title: "Build", body: "We design, develop and configure the solution." },
  { title: "Launch", body: "We test, deploy and bring the solution online." },
  { title: "Support", body: "We provide ongoing technical support and maintenance where required." },
];

export function ProcessSection() {
  return (
    <section className="section-padding bg-background">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto mb-16 max-w-2xl text-center"
        >
          <span className="text-sm font-semibold uppercase tracking-wider text-primary">How We Work</span>
          <h2 className="mt-3 text-3xl font-bold text-foreground md:text-4xl">From Idea to Implementation</h2>
        </motion.div>

        <ol className="relative md:grid md:grid-cols-5 md:gap-6">
          <span
            aria-hidden="true"
            className="absolute bottom-6 left-6 top-6 w-px bg-border md:bottom-auto md:left-6 md:right-[10%] md:top-6 md:h-px md:w-auto"
          />
          {steps.map((s, i) => (
            <motion.li
              key={s.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="relative flex gap-5 pb-10 last:pb-0 md:block md:pb-0"
            >
              <span className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-kuber-cyan text-base font-bold text-white">
                {i + 1}
              </span>
              <div className="md:mt-6">
                <h3 className="mb-2 text-lg font-semibold text-foreground">{s.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{s.body}</p>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}

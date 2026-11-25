import { motion } from "framer-motion";
import { ArrowRight, ExternalLink } from "lucide-react";
import atomChickensImg from "@/assets/portfolio-atomchickens.png";
import brandingHubImg from "@/assets/portfolio-brandinghub.webp";
import driftImg from "@/assets/portfolio-drift.webp";
import { DriftPreview } from "./DriftPreview";

const projects: {
  title: string;
  category: string;
  description: string;
  image?: string;
  url: string;
  preview?: boolean;
}[] = [
  {
    title: "Drift Solutions",
    category: "Website Design & Development",
    description: "A corporate website for DRIFT People & Management Solutions, a people and management advisory firm, built around its navy and gold identity.",
    image: driftImg,
    url: "https://driftsolutions.co.zw",
  },
  {
    title: "Atomc Chickens",
    category: "Website Development",
    description: "Designed and developed a modern website for a leading poultry farming company, showcasing their products and services.",
    image: atomChickensImg,
    url: "https://atomcchickens.co.zw",
  },
  {
    title: "BrandingHub",
    category: "Website Development",
    description: "A bold website for a Zimbabwean branding and printing company, showcasing its print, signage and apparel work and turning visitors into quote requests.",
    image: brandingHubImg,
    url: "https://brandinghub.co.zw",
  },
];

export function PortfolioSection() {
  return (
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
            Portfolio
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-3 mb-4">
            Featured Projects
          </h2>
          <p className="text-muted-foreground">
            A glimpse at some of the websites and solutions we've delivered for our clients.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.a
              key={project.title}
              href={project.url}
              {...(project.url.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group bg-card rounded-2xl border border-border overflow-hidden hover:shadow-xl transition-all duration-300"
            >
              <div className="h-52 overflow-hidden">
                {project.preview ? (
                  <DriftPreview />
                ) : (
                <img
                  src={project.image}
                  alt={`${project.title} website preview`}
                  loading="lazy"
                  width={1280}
                  height={720}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
                )}
              </div>
              <div className="p-6">
                <span className="text-xs font-medium text-primary uppercase tracking-wider">
                  {project.category}
                </span>
                <h3 className="text-lg font-semibold text-foreground mt-2 mb-2">
                  {project.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  {project.description}
                </p>
                <span className="inline-flex items-center gap-2 text-sm font-medium text-primary group-hover:gap-3 transition-all">
                  {project.url.startsWith("http") ? "Visit Website" : "Discuss a similar project"}
                  {project.url.startsWith("http") ? <ExternalLink className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
                </span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}

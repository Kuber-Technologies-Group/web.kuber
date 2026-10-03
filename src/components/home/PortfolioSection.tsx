import { motion } from "framer-motion";
import { ArrowRight, ExternalLink } from "lucide-react";
import atomChickensImg from "@/assets/portfolio-atomchickens.png";
import brandingHubImg from "@/assets/portfolio-brandinghub-new.png";
import kuberImg from "@/assets/portfolio-kuber.png";
import ecommerceImg from "@/assets/portfolio-ecommerce.jpg";
import mobileAppImg from "@/assets/portfolio-mobileapp.jpg";
import itInfraImg from "@/assets/portfolio-itinfra.jpg";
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
    url: "/contact?service=websites",
    preview: true,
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
    description: "Built a sleek, creative agency website for a branding and design company, featuring portfolio showcases and service listings.",
    image: brandingHubImg,
    url: "https://brandinghub.co.zw",
  },
  {
    title: "Kuber Technologies",
    category: "Website Development",
    description: "Our own corporate website — a full-service technology company site built with modern design principles and seamless UX.",
    image: kuberImg,
    url: "https://kuber.co.zw",
  },
  {
    title: "ShopEase Online Store",
    category: "E-Commerce Platform",
    description: "Developed a full-featured e-commerce platform with product management, secure checkout, and inventory tracking for a retail client.",
    image: ecommerceImg,
    url: "#",
  },
  {
    title: "FinTrack Mobile App",
    category: "Mobile App Development",
    description: "Built a cross-platform mobile application for financial portfolio tracking with real-time analytics and data visualization.",
    image: mobileAppImg,
    url: "#",
  },
  {
    title: "NetGuard IT Dashboard",
    category: "IT Infrastructure",
    description: "Created an enterprise server monitoring dashboard with real-time uptime tracking, alerts, and performance analytics.",
    image: itInfraImg,
    url: "#",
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

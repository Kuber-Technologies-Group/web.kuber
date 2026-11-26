import atomChickensImg from "@/assets/portfolio-atomchickens.png";
import brandingHubImg from "@/assets/portfolio-brandinghub.webp";
import driftImg from "@/assets/portfolio-drift.webp";

export type Project = {
  title: string;
  category: string;
  description: string;
  image?: string;
  url: string;
  domain: string;
  preview?: boolean;
};

export const projects: Project[] = [
  {
    title: "Drift Solutions",
    category: "Website Design & Development",
    description: "A corporate website for DRIFT People & Management Solutions, a people and management advisory firm, built around its navy and gold identity.",
    image: driftImg,
    url: "https://driftsolutions.co.zw",
    domain: "driftsolutions.co.zw",
  },
  {
    title: "Atomc Chickens",
    category: "Website Development",
    description: "Designed and developed a modern website for a leading poultry farming company, showcasing their products and services.",
    image: atomChickensImg,
    url: "https://atomcchickens.co.zw",
    domain: "atomcchickens.co.zw",
  },
  {
    title: "BrandingHub",
    category: "Website Development",
    description: "A bold website for a Zimbabwean branding and printing company, showcasing its print, signage and apparel work and turning visitors into quote requests.",
    image: brandingHubImg,
    url: "https://brandinghub.co.zw",
    domain: "brandinghub.co.zw",
  },
];

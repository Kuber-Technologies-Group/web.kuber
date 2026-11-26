/**
 * One place for every page's search and social metadata.
 *
 * - Pages pass their entry to <Seo />, which updates the tags as visitors move around the app.
 * - At build time, the prerender-seo step in vite.config.ts writes a static HTML file per page
 *   with these tags (and the JSON-LD below) already in <head>, so search engines and link
 *   previews (WhatsApp, Facebook, LinkedIn, X) see the right title and description without
 *   running JavaScript. It also writes sitemap.xml from this list.
 *
 * Relative imports only: vite.config.ts loads this file at build time without the "@" alias.
 */
import { domainPricing } from "./domains";
import { emailPlans } from "./emailPlans";

export const SITE_URL = "https://www.kuber.co.zw";
const BUSINESS_ID = `${SITE_URL}/#business`;

export interface PageSeo {
  title: string;
  description: string;
  path: string;
  /** Breadcrumb label for inner pages */
  name?: string;
  noindex?: boolean;
  /** Sitemap hints; pages with noindex are left out of the sitemap */
  priority?: number;
  lastmod?: string;
  /** Extra JSON-LD nodes for this page (the site-wide Organization graph lives in index.html) */
  jsonLd?: Record<string, unknown>[];
}

const usd = (price: string) => Number(price.replace(/[^0-9.]/g, ""));

const domainsService = {
  "@type": "Service",
  "@id": `${SITE_URL}/services/domains#service`,
  name: ".co.zw Domain Name Registration",
  serviceType: "Domain name registration",
  description:
    "Live .co.zw availability search, registration handled by Kuber, and DNS setup for your website and business email.",
  provider: { "@id": BUSINESS_ID },
  areaServed: { "@type": "Country", name: "Zimbabwe" },
  url: `${SITE_URL}/services/domains`,
  offers: domainPricing
    .filter((d) => usd(d.price) > 0)
    .map((d) => ({
      "@type": "Offer",
      name: `${d.tld} domain registration`,
      price: usd(d.price),
      priceCurrency: "USD",
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: usd(d.price),
        priceCurrency: "USD",
        unitText: "YEAR",
      },
    })),
};

const emailService = {
  "@type": "Service",
  "@id": `${SITE_URL}/services/business-email#service`,
  name: "Business Email Hosting",
  serviceType: "Email hosting",
  description: "Professional email on your own domain with secure hosting, webmail and support.",
  provider: { "@id": BUSINESS_ID },
  areaServed: { "@type": "Country", name: "Zimbabwe" },
  url: `${SITE_URL}/services/business-email`,
  offers: emailPlans
    .filter((p) => !p.priceFrom && p.monthly > 0)
    .map((p) => ({
      "@type": "Offer",
      name: `${p.name} plan`,
      description: `${p.mailboxes} mailboxes, ${p.storage} storage`,
      price: p.monthly,
      priceCurrency: "USD",
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: p.monthly,
        priceCurrency: "USD",
        unitText: "MONTH",
      },
    })),
};

export const seo = {
  home: {
    title: "Kuber Technologies | Websites, Business Email & IT in Bulawayo, Zimbabwe",
    description:
      "Professional websites, business email from $3.99/month, .co.zw domains, hosting and IT support for Zimbabwean businesses. Local team in Bulawayo.",
    path: "/",
    priority: 1.0,
    lastmod: "2026-11-26",
  },
  services: {
    title: "Website Design, Business Email, Hosting & IT Services | Kuber Technologies",
    description:
      "Website design, business email, web hosting, .co.zw domain registration, custom software and IT support for businesses in Bulawayo and across Zimbabwe.",
    path: "/services",
    name: "Services",
    priority: 0.9,
    lastmod: "2026-11-26",
  },
  domains: {
    title: ".co.zw Domain Search & Registration | Kuber Technologies",
    description:
      "Check if your .co.zw domain is available and register it with Kuber from $5 a year. DNS setup included, plus business email and a website on the same domain.",
    path: "/services/domains",
    name: "Domain Names",
    priority: 0.9,
    lastmod: "2026-11-26",
    jsonLd: [domainsService],
  },
  businessEmail: {
    title: "Business Email Hosting Plans & Pricing | Kuber Technologies",
    description:
      "Professional business email on your own domain from $3.99 a month. Compare Kuber email hosting plans, mailboxes, aliases and shared storage, billed monthly or annually.",
    path: "/services/business-email",
    name: "Business Email",
    priority: 0.9,
    lastmod: "2026-11-26",
    jsonLd: [emailService],
  },
  pricing: {
    title: "Pricing: Business Email, .co.zw Domains & Hosting | Kuber Technologies",
    description:
      "Transparent USD pricing for business email plans from $3.99/month and domain registration, including .co.zw from $5 a year. Custom quotes for websites and software.",
    path: "/pricing",
    name: "Pricing",
    priority: 0.8,
    lastmod: "2026-11-26",
  },
  about: {
    title: "About Kuber Technologies | Kuber Intelligent Tech Systems (Pvt) Ltd",
    description:
      "Kuber Technologies is the trading name of Kuber Intelligent Tech Systems (Pvt) Ltd, a Bulawayo-based technology company helping Zimbabwean businesses get online.",
    path: "/about",
    name: "About",
    priority: 0.7,
    lastmod: "2026-11-25",
    jsonLd: [{ "@type": "AboutPage", "@id": `${SITE_URL}/about#page`, url: `${SITE_URL}/about`, about: { "@id": `${SITE_URL}/#organization` } }],
  },
  contact: {
    title: "Contact Kuber Technologies | Get a Quote in Bulawayo, Zimbabwe",
    description:
      "Request a quote for a website, business email, domain, hosting or IT support. Call or WhatsApp +263 77 914 6262 or email info@kuber.co.zw.",
    path: "/contact",
    name: "Contact",
    priority: 0.8,
    lastmod: "2026-11-26",
    jsonLd: [{ "@type": "ContactPage", "@id": `${SITE_URL}/contact#page`, url: `${SITE_URL}/contact`, about: { "@id": BUSINESS_ID } }],
  },
  privacy: {
    title: "Privacy Policy | Kuber Technologies",
    description:
      "How Kuber Intelligent Tech Systems (Pvt) Ltd, trading as Kuber Technologies, collects, uses and protects your personal information.",
    path: "/privacy-policy",
    name: "Privacy Policy",
    priority: 0.3,
    lastmod: "2026-11-25",
  },
  terms: {
    title: "Terms & Conditions | Kuber Technologies",
    description:
      "The terms under which Kuber Technologies quotes, agrees and delivers websites, business email, domains, hosting and IT services.",
    path: "/terms",
    name: "Terms & Conditions",
    priority: 0.3,
    lastmod: "2026-11-25",
  },
  notFound: {
    title: "Page Not Found | Kuber Technologies",
    description: "The page you are looking for could not be found.",
    path: "/404",
    noindex: true,
  },
} satisfies Record<string, PageSeo>;

export const allPages: PageSeo[] = Object.values(seo);

/** Breadcrumb trail for an inner page, e.g. Home > Services > Domain Names. */
export function breadcrumbFor(page: PageSeo): Record<string, unknown> | null {
  if (page.path === "/" || page.noindex) return null;
  const trail: { name: string; path: string }[] = [{ name: "Home", path: "/" }];
  if (page.path.startsWith("/services/")) trail.push({ name: "Services", path: "/services" });
  trail.push({ name: page.name ?? page.title, path: page.path });
  return {
    "@type": "BreadcrumbList",
    itemListElement: trail.map((t, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: t.name,
      item: `${SITE_URL}${t.path === "/" ? "/" : t.path}`,
    })),
  };
}

/** Page-level JSON-LD (breadcrumbs, services, offers) as a script body, or null if the page has none. */
export function pageJsonLd(page: PageSeo): string | null {
  const nodes = [...(page.jsonLd ?? []), breadcrumbFor(page)].filter(Boolean);
  return nodes.length ? JSON.stringify({ "@context": "https://schema.org", "@graph": nodes }) : null;
}

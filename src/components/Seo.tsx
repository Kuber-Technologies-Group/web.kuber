import { useEffect } from "react";
const company = { url: "https://www.kuber.co.zw" };

interface SeoProps {
  title: string;
  description: string;
  path?: string;
  /** Keep this page out of search results (e.g. the 404 page). */
  noindex?: boolean;
}

function setMeta(selector: string, attr: "name" | "property", key: string, value: string) {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", value);
}

/** Per-route title, description, canonical and social tags for the single-page app. */
export function Seo({ title, description, path = "/", noindex = false }: SeoProps) {
  useEffect(() => {
    const robots = document.head.querySelector('meta[name="robots"]');
    if (noindex) setMeta('meta[name="robots"]', "name", "robots", "noindex, follow");
    else robots?.remove();
    const url = `${company.url}${path === "/" ? "/" : path}`;
    document.title = title;
    setMeta('meta[name="description"]', "name", "description", description);
    setMeta('meta[property="og:title"]', "property", "og:title", title);
    setMeta('meta[property="og:description"]', "property", "og:description", description);
    setMeta('meta[property="og:url"]', "property", "og:url", url);
    setMeta('meta[name="twitter:title"]', "name", "twitter:title", title);
    setMeta('meta[name="twitter:description"]', "name", "twitter:description", description);
    let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = document.createElement("link");
      link.rel = "canonical";
      document.head.appendChild(link);
    }
    link.href = url;
  }, [title, description, path, noindex]);
  return null;
}

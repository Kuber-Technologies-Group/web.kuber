/**
 * Kuber Technologies social media profiles, used by the footer, Contact and About pages.
 *
 * Paste the full profile URL into `href` to publish a profile. Entries left empty are hidden
 * everywhere, so the site never links to a page that doesn't exist.
 * When you add a URL here, also add it to "sameAs" in the Organization JSON-LD in index.html.
 */
export type SocialPlatform = "facebook" | "instagram" | "linkedin" | "youtube";

export interface SocialProfile {
  platform: SocialPlatform;
  label: string;
  href: string;
}

export const socialProfiles: SocialProfile[] = [
  { platform: "facebook", label: "Facebook", href: "https://www.facebook.com/kubertechnologiess" },
  { platform: "instagram", label: "Instagram", href: "https://www.instagram.com/kuber.technologies/" },
  { platform: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/company/kubertechnologies/" },
  { platform: "youtube", label: "YouTube", href: "https://www.youtube.com/@KuberIntelligentTechSystems" },
];

export const activeSocialProfiles = socialProfiles.filter((p) => p.href.trim() !== "");
export const hasSocialProfiles = activeSocialProfiles.length > 0;

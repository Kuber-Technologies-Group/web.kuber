import type { ComponentType } from "react";
import { Facebook, Instagram, Linkedin, Youtube } from "lucide-react";
import { activeSocialProfiles, type SocialPlatform } from "@/content/social";
import { cn } from "@/lib/utils";

const icons: Record<SocialPlatform, ComponentType<{ className?: string }>> = {
  facebook: Facebook,
  instagram: Instagram,
  linkedin: Linkedin,
  youtube: Youtube,
};

interface SocialLinksProps {
  /** "dark" for dark sections (footer, CTA), "light" for normal page backgrounds */
  tone?: "dark" | "light";
  className?: string;
}

/** Row of social profile icons. Renders nothing until at least one profile URL is set in content/social.ts. */
export function SocialLinks({ tone = "light", className }: SocialLinksProps) {
  if (activeSocialProfiles.length === 0) return null;

  return (
    <ul className={cn("flex flex-wrap items-center gap-3", className)}>
      {activeSocialProfiles.map((profile) => {
        const Icon = icons[profile.platform];
        return (
          <li key={profile.platform}>
            <a
              href={profile.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Kuber Technologies on ${profile.label}`}
              title={profile.label}
              className={cn(
                "w-10 h-10 rounded-xl flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                tone === "dark"
                  ? "bg-white/10 text-white/70 hover:bg-primary/30 hover:text-white"
                  : "bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground",
              )}
            >
              <Icon className="w-4 h-4" />
            </a>
          </li>
        );
      })}
    </ul>
  );
}

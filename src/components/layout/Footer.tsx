import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, Linkedin, Twitter, Facebook } from "lucide-react";
import kuberLogo from "@/assets/kuber-logo.svg";

const footerLinks = {
  services: [
  { label: "Software Development", href: "/services#technology" },
  { label: "Business Email", href: "/services/business-email" },
  { label: "IT Infrastructure", href: "/services#infrastructure" },
  { label: "IT Consulting", href: "/services#consulting" },
  { label: "Digital Marketing", href: "/services#digital" },
  { label: "Hardware Supply", href: "/services#hardware" }],

  company: [
  { label: "About Us", href: "/about" },
  { label: "Pricing", href: "/pricing" },
  { label: "Contact", href: "/contact" }],

  legal: [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms" }]

};

const socialLinks = [
  { label: "LinkedIn", icon: Linkedin, href: "" },
  { label: "X (Twitter)", icon: Twitter, href: "" },
  { label: "Facebook", icon: Facebook, href: "" },
];

export function Footer() {
  return (
    <footer className="dark-section text-white">
      <div className="container-custom section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img alt="Kuber Technologies Logo" className="h-10 w-auto" src="/lovable-uploads/9aff0af0-0ae6-474f-bc44-23c97476a221.png" />
              <span className="font-bold text-white">
</span>
            </div>
            <p className="text-xs text-kuber-cyan">
              Innovating Technology. Powering Businesses.
            </p>
            <p className="text-white/60 text-sm leading-relaxed">
              A diversified technology company delivering innovative solutions across 
              software, infrastructure, digital media, and business consulting.
            </p>
            {/* Social icons: only profiles with a real URL are shown. Fill in href to publish one. */}
            {socialLinks.some((s) => s.href) &&
            <div className="flex items-center gap-3 pt-2">
              {socialLinks.filter((s) => s.href).map((social) =>
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center hover:bg-primary/30 transition-colors">

                  <social.icon className="w-4 h-4 text-white/70" />
                </a>
              )}
            </div>
            }
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold mb-4 text-white">Services</h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link) =>
              <li key={link.href}>
                  <Link to={link.href} className="text-sm text-white/60 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              )}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold mb-4 text-white">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) =>
              <li key={link.href}>
                  <Link to={link.href} className="text-sm text-white/60 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              )}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4 text-white">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-sm text-white/60">
                <Mail className="w-4 h-4 text-kuber-cyan" />
                info@kuber.co.zw
              </li>
              <li className="flex items-center gap-3 text-sm text-white/60">
                <Mail className="w-4 h-4 text-kuber-cyan" />
                sales@kuber.co.zw
              </li>
              <li className="flex items-center gap-3 text-sm text-white/60">
                <Phone className="w-4 h-4 text-kuber-cyan" />
                +263 77 914 6262
              </li>
              <li className="flex items-start gap-3 text-sm text-white/60">
                <MapPin className="w-4 h-4 text-kuber-cyan mt-0.5" />
                Bulawayo, Zimbabwe
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-white/40">
            © {new Date().getFullYear()} Kuber Technologies. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {footerLinks.legal.map((link) =>
            <Link key={link.href} to={link.href} className="text-sm text-white/40 hover:text-white transition-colors">
                {link.label}
              </Link>
            )}
          </div>
        </div>
      </div>
    </footer>);

}
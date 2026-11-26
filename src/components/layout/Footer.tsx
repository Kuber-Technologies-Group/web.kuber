import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, Linkedin, Twitter, Facebook } from "lucide-react";
import kuberLogo from "@/assets/brand/kuber-logo-white.png";
import kitsLogo from "@/assets/brand/kits-logo-white.webp";

const footerLinks = {
  services: [
  { label: "Websites", href: "/services#websites" },
  { label: "Business Email", href: "/services/business-email" },
  { label: "Domain Names", href: "/services/domains" },
  { label: "Web Hosting", href: "/services#hosting" },
  { label: "Software Development", href: "/services#software" },
  { label: "IT Support & Infrastructure", href: "/services#it-support" },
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
              <img alt="Kuber Technologies" className="h-14 md:h-16 w-auto" src={kuberLogo} width={751} height={247} />
              <span className="font-bold text-white">
</span>
            </div>
            <p className="text-xs text-kuber-cyan">
              Empowering Smart Business Growth
            </p>
            <p className="text-white/60 text-sm leading-relaxed">
              Websites, business email, hosting and IT support for businesses in Zimbabwe,
              from a local team in Bulawayo.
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
              <li className="flex items-start gap-3 text-sm text-white/60">
                <Mail className="w-4 h-4 text-kuber-cyan mt-0.5" />
                <span>
                  <a href="mailto:info@kuber.co.zw" className="hover:text-white transition-colors">info@kuber.co.zw</a>
                  <span className="block text-xs text-white/40">General enquiries &amp; support</span>
                </span>
              </li>
              <li className="flex items-start gap-3 text-sm text-white/60">
                <Mail className="w-4 h-4 text-kuber-cyan mt-0.5" />
                <span>
                  <a href="mailto:sales@kuber.co.zw" className="hover:text-white transition-colors">sales@kuber.co.zw</a>
                  <span className="block text-xs text-white/40">Quotes &amp; orders</span>
                </span>
              </li>
              <li className="flex items-center gap-3 text-sm text-white/60">
                <Phone className="w-4 h-4 text-kuber-cyan" />
                <a href="tel:+263779146262" className="hover:text-white transition-colors">+263 77 914 6262</a>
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
          <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
            <Link to="/about#company" aria-label="About Kuber Intelligent Tech Systems (Pvt) Ltd" className="shrink-0 opacity-70 hover:opacity-100 transition-opacity">
              <img src={kitsLogo} alt="Kuber Intelligent Tech Systems (Pvt) Ltd" width={900} height={282} loading="lazy" className="h-9 w-auto" />
            </Link>
            <p className="text-sm text-white/40">
              © {new Date().getFullYear()} Kuber Technologies, a trading name of Kuber Intelligent Tech Systems (Pvt) Ltd.
              <span className="block">All rights reserved.</span>
            </p>
          </div>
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
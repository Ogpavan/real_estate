import { Building2, Facebook, Twitter, Instagram, Linkedin, Youtube, Mail, Phone, MapPin } from "lucide-react";

const footerLinks = {
  Company: ["About Us", "Careers", "Press", "Contact"],
  Buy: ["Buy Apartments", "Buy Villas", "Buy Plots", "Buy Commercial"],
  Rent: ["Rent Apartments", "Rent Villas", "PG / Hostel", "Rent Commercial"],
  Support: ["Help Center", "Privacy Policy", "Terms of Use", "Sitemap"],
};

const socials = [
  { icon: Facebook, href: "#" },
  { icon: Twitter, href: "#" },
  { icon: Instagram, href: "#" },
  { icon: Linkedin, href: "#" },
  { icon: Youtube, href: "#" },
];

export default function Footer() {
  return (
    <footer data-testid="footer-section" className="relative bg-[#050810] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="col-span-2">
            <a href="#" className="flex items-center gap-2.5 mb-5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#8B5CF6] to-[#EC4899] flex items-center justify-center">
                <Building2 className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold tracking-tight text-white font-['Outfit']">
                Premium<span className="text-[#8B5CF6]">.</span>
              </span>
            </a>
            <p className="text-sm text-[#64748B] leading-relaxed mb-6 max-w-xs font-['Manrope']">
              India's most trusted real estate platform. Find verified properties across 500+ cities with zero brokerage.
            </p>

            {/* Contact */}
            <div className="space-y-2 mb-6">
              <a href="mailto:hello@premium.in" className="flex items-center gap-2 text-sm text-[#94A3B8] hover:text-white transition-colors font-['Manrope']">
                <Mail className="w-4 h-4 text-[#8B5CF6]" />
                hello@premium.in
              </a>
              <a href="tel:+911800123456" className="flex items-center gap-2 text-sm text-[#94A3B8] hover:text-white transition-colors font-['Manrope']">
                <Phone className="w-4 h-4 text-[#8B5CF6]" />
                1800-123-456
              </a>
            </div>

            {/* Social */}
            <div className="flex items-center gap-3">
              {socials.map((social, i) => (
                <a
                  key={i}
                  href={social.href}
                  data-testid={`footer-social-${i}`}
                  className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center text-[#64748B] hover:text-white hover:bg-white/10 transition-all duration-300"
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-sm font-semibold text-white mb-4 font-['Outfit']">{title}</h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      data-testid={`footer-link-${link.toLowerCase().replace(/\s+/g, '-')}`}
                      className="text-sm text-[#64748B] hover:text-white transition-colors font-['Manrope']"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#475569] font-['Manrope']">
            &copy; 2025 Premium Properties. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-xs text-[#475569] font-['Manrope']">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

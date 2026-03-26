import { Building2, Facebook, Twitter, Instagram, Linkedin, Youtube, Mail, Phone } from "lucide-react";

const footerLinks = {
  Company: ["About Us", "Careers", "Press", "Contact"],
  Buy: ["Buy Apartments", "Buy Villas", "Buy Plots", "Buy Commercial"],
  Rent: ["Rent Apartments", "Rent Villas", "PG / Hostel", "Rent Commercial"],
  Support: ["Help Center", "Privacy Policy", "Terms of Use", "Sitemap"],
};

const socials = [
  { icon: Facebook, href: "#" }, { icon: Twitter, href: "#" }, { icon: Instagram, href: "#" },
  { icon: Linkedin, href: "#" }, { icon: Youtube, href: "#" },
];

export default function Footer() {
  return (
    <footer data-testid="footer-section" className="relative bg-[#0F172A] border-t border-[#1E293B]">
      <div className="max-w-7xl mx-auto px-4 py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 sm:gap-8 lg:gap-12">
          <div className="col-span-2">
            <a href="#" className="flex items-center gap-2.5 mb-5 group">
              <div className="w-9 h-9 rounded-xl bg-white flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                <Building2 className="w-5 h-5 text-[#0F172A]" />
              </div>
              <span className="text-xl font-bold tracking-tight text-white font-['Outfit']">Premium<span className="text-[#8B5CF6]">.</span></span>
            </a>
            <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed mb-6 max-w-xs font-['Manrope']">India's most trusted real estate platform. Find verified properties across 500+ cities with zero brokerage.</p>
            <div className="space-y-2 mb-6">
              <a href="mailto:hello@premium.in" className="flex items-center gap-2 text-xs sm:text-sm text-[#94A3B8] hover:text-white transition-all duration-200 font-['Manrope'] hover:translate-x-1"><Mail className="w-4 h-4 text-[#8B5CF6]" /> hello@premium.in</a>
              <a href="tel:+911800123456" className="flex items-center gap-2 text-xs sm:text-sm text-[#94A3B8] hover:text-white transition-all duration-200 font-['Manrope'] hover:translate-x-1"><Phone className="w-4 h-4 text-[#8B5CF6]" /> 1800-123-456</a>
            </div>
            <div className="flex items-center gap-2 sm:gap-3">
              {socials.map((social, i) => (
                <a key={i} href={social.href} data-testid={`footer-social-${i}`} className="w-8 sm:w-9 h-8 sm:h-9 rounded-full bg-white/5 flex items-center justify-center text-[#64748B] hover:text-white hover:bg-white/10 transition-all duration-300 hover:scale-110">
                  <social.icon className="w-3.5 sm:w-4 h-3.5 sm:h-4" />
                </a>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-xs sm:text-sm font-semibold text-white mb-3 sm:mb-4 font-['Outfit']">{title}</h4>
              <ul className="space-y-2 sm:space-y-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <a href="#" data-testid={`footer-link-${link.toLowerCase().replace(/\s+/g, '-')}`} className="text-xs sm:text-sm text-[#64748B] hover:text-white transition-all duration-200 font-['Manrope'] hover:translate-x-1 inline-block">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-[#1E293B]">
        <div className="max-w-7xl mx-auto px-4 py-5 sm:py-6 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4">
          <p className="text-[10px] sm:text-xs text-[#475569] font-['Manrope']">&copy; 2025 Premium Properties. All rights reserved.</p>
          <div className="flex items-center gap-4 sm:gap-6 text-[10px] sm:text-xs text-[#475569] font-['Manrope']">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

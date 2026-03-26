import { useState, useEffect } from "react";
import { Button } from "../components/ui/button";
import { Menu, X, Building2 } from "lucide-react";

const navLinks = [
  { label: "Buy", href: "#featured" },
  { label: "Rent", href: "#categories" },
  { label: "Projects", href: "#projects" },
  { label: "Insights", href: "#blog" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      data-testid="navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white/90 backdrop-blur-xl border-b border-[#E2E8F0] shadow-sm"
          : "bg-white"
      } ${mounted ? "animate-fade-in-down" : "opacity-0"}`}
    >
      <div className="mx-auto px-4">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <a href="#" data-testid="navbar-logo" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-xl bg-[#0F172A] flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
              <Building2 className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight text-[#0F172A] font-['Outfit']">
              Premium<span className="text-[#8B5CF6]">.</span>
            </span>
          </a>

          <div className="hidden lg:flex items-center gap-10">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                data-testid={`nav-link-${link.label.toLowerCase()}`}
                className="text-sm font-medium text-[#475569] hover:text-[#0F172A] transition-colors duration-300 smooth-underline"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-3">
            <Button
              data-testid="nav-login-btn"
              variant="ghost"
              className="text-[#475569] hover:text-[#0F172A] hover:bg-[#F1F5F9] text-sm font-medium transition-all duration-200"
            >
              Log in
            </Button>
            <Button
              data-testid="nav-signup-btn"
              className="bg-[#0F172A] text-white hover:bg-[#1E293B] rounded-full px-6 text-sm font-semibold h-9 border-0 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-[#0F172A]/20"
            >
              Get Started
            </Button>
          </div>

          <button
            data-testid="nav-mobile-toggle"
            className="lg:hidden text-[#0F172A] transition-transform duration-200 active:scale-90"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        <div
          className={`lg:hidden overflow-hidden transition-all duration-400 ease-in-out ${
            mobileOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div
            data-testid="nav-mobile-menu"
            className="bg-white rounded-2xl p-6 mb-4 border border-[#E2E8F0] shadow-lg"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link, i) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-base font-medium text-[#475569] hover:text-[#0F172A] transition-all duration-200 hover:translate-x-1"
                  style={{ transitionDelay: `${i * 50}ms` }}
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <div className="flex gap-3 mt-4 pt-4 border-t border-[#E2E8F0]">
                <Button variant="ghost" className="text-[#475569] hover:text-[#0F172A] flex-1">Log in</Button>
                <Button className="bg-[#0F172A] text-white hover:bg-[#1E293B] rounded-full flex-1 font-semibold border-0">Get Started</Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}

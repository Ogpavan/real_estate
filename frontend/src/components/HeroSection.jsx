import { useMemo, useState } from "react";
import { Button } from "../components/ui/button";
import { Search, SlidersHorizontal, MapPin } from "lucide-react";

const tags = ["property", "investment", "forsale", "dreamhome", "househunting", "realestate"];

export default function HeroSection() {
  const [location, setLocation] = useState("");
  const [activeTab, setActiveTab] = useState("residential");
  const [focused, setFocused] = useState(false);
  const quickSearchOptions = [
    "Mumbai",
    "Delhi NCR",
    "Bangalore",
    "Hyderabad",
    "Pune",
    "Chennai",
    "Kolkata",
    "Luxury Homes",
    "Affordable Apartments",
    "New Launches",
    "Resale Ready",
  ];
  const filteredOptions = useMemo(() => {
    if (!location.trim()) return [];
    const query = location.trim().toLowerCase();
    return quickSearchOptions.filter((option) =>
      option.toLowerCase().includes(query)
    );
  }, [location]);

  return (
    <section
      data-testid="hero-section"
      className="relative bg-white pt-24 pb-8 px-4"
    >
      <div className="mx-auto">
        <div className="relative rounded-3xl overflow-hidden min-h-[480px] sm:min-h-[560px] lg:min-h-[620px] flex flex-col items-center justify-center animate-scale-in">
          <div
            className="absolute inset-0 bg-cover bg-center"
            aria-hidden="true"
            style={{
              backgroundImage:
                "linear-gradient(180deg, rgba(0,0,0,0.05) 0%, rgba(0,0,0,0.35) 40%, rgba(0,0,0,0.85) 100%), url(/homepage-images/hero-modern-architecture.webp)",
              backgroundAttachment: "fixed",
            }}
          />

          <div className="relative z-10 text-center px-4 sm:px-6 w-full max-w-3xl mx-auto">
            <h1
              data-testid="hero-headline"
              className="text-2xl sm:text-4xl lg:text-5xl xl:text-6xl font-normal tracking-[0.18em] text-white mb-8 sm:mb-10 font-['Outfit'] leading-[1.1] animate-fade-in-up stagger-1"
            >
              Find a Place You’ll Truly Call Home
            </h1>

            <div className="inline-flex items-center bg-white/15 backdrop-blur-md rounded-full p-1 mb-5 sm:mb-6 animate-fade-in-up stagger-2">
              <button
                data-testid="tab-residential"
                onClick={() => setActiveTab("residential")}
                className={`px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-semibold font-['Manrope'] transition-all duration-300 ${
                  activeTab === "residential"
                    ? "bg-white text-[#0F172A] shadow-sm scale-105"
                    : "text-white/80 hover:text-white"
                }`}
              >
                Residential properties
              </button>
              <button
                data-testid="tab-commercial"
                onClick={() => setActiveTab("commercial")}
                className={`px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-semibold font-['Manrope'] transition-all duration-300 ${
                  activeTab === "commercial"
                    ? "bg-white text-[#0F172A] shadow-sm scale-105"
                    : "text-white/80 hover:text-white"
                }`}
              >
                Commercial properties
              </button>
            </div>

            <div className="relative max-w-xl mx-auto">
              <div
                data-testid="hero-search-bar"
                className="bg-white rounded-full px-3 sm:px-4 py-2 flex items-center gap-2 sm:gap-3 shadow-xl shadow-black/15 animate-fade-in-up stagger-3 transition-shadow duration-300 hover:shadow-2xl hover:shadow-black/20"
              >
              <MapPin className="w-5 h-5 text-[#94A3B8] shrink-0 ml-1" />
              <input
                data-testid="search-location-input"
                type="text"
                placeholder="Where do you want to live?"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                onFocus={() => setFocused(true)}
                onBlur={() => setTimeout(() => setFocused(false), 150)}
                className="bg-transparent text-[#0F172A] placeholder:text-[#94A3B8] text-sm w-full outline-none font-['Manrope'] flex-1 min-w-0"
              />
              <button
                data-testid="search-filter-btn"
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#F1F5F9] flex items-center justify-center shrink-0 hover:bg-[#E2E8F0] transition-all duration-200 hover:rotate-90"
              >
                <SlidersHorizontal className="w-4 h-4 text-[#475569]" />
              </button>
            <Button
              data-testid="search-submit-btn"
              className="flex items-center gap-2 px-3 sm:px-4 py-2 rounded-full bg-[#F97316] hover:bg-[#EA580C] text-white border-0 transition-all duration-300 hover:scale-110 shadow-lg shadow-[#F97316]/30 hover:shadow-xl hover:shadow-[#F97316]/40"
            >
              <Search className="w-5 h-5" />
              <span className="hidden lg:inline font-semibold tracking-wide text-sm">
                Search
              </span>
              </Button>
              </div>
              {focused && filteredOptions.length > 0 && (
                <div className="absolute left-0 right-0 mt-2 rounded-2xl bg-white/90 shadow-2xl shadow-black/20 backdrop-blur-xl border border-white/60 max-h-56 overflow-y-auto">
                  {filteredOptions.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => {
                        setLocation(item);
                        setFocused(false);
                      }}
                      className="w-full text-left px-4 py-3 border-b last:border-b-0 border-white/40 text-sm font-semibold text-[#0F172A] hover:bg-[#F1F5F9]"
                    >
                      {item}
                      <span className="block text-[11px] text-[#64748B] tracking-[0.3em] mt-1">
                        Popular Search
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2 mt-5 sm:mt-6 animate-fade-in-up stagger-4">
              {tags.map((tag, i) => (
                <button
                  key={tag}
                  data-testid={`tag-${tag}`}
                  className="px-3 sm:px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-sm text-white/80 text-xs font-medium font-['Manrope'] hover:bg-white/25 hover:text-white transition-all duration-300 border border-white/10 hover:scale-105 hover:border-white/25"
                  style={{ animationDelay: `${0.5 + i * 0.05}s` }}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


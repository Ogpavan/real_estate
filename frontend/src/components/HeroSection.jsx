import { useState } from "react";
import { Button } from "../components/ui/button";
import { Search, SlidersHorizontal, MapPin } from "lucide-react";

const tags = ["property", "investment", "forsale", "dreamhome", "househunting", "realestate"];

export default function HeroSection() {
  const [location, setLocation] = useState("");
  const [activeTab, setActiveTab] = useState("residential");

  return (
    <section
      data-testid="hero-section"
      className="relative bg-white pt-24 pb-8 px-4"
    >
      <div className="mx-auto">
        <div className="relative rounded-3xl overflow-hidden min-h-[480px] sm:min-h-[560px] lg:min-h-[620px] flex flex-col items-center justify-center animate-scale-in">
          <img
            data-testid="hero-image"
            src="https://images.pexels.com/photos/323776/pexels-photo-323776.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
            alt="Modern architecture"
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-[20s] hover:scale-105"
          />
          <div className="absolute inset-0 bg-black/45" />

          <div className="relative z-10 text-center px-4 sm:px-6 w-full max-w-3xl mx-auto">
            <h1
              data-testid="hero-headline"
              className="text-3xl sm:text-5xl lg:text-6xl xl:text-7xl font-semibold tracking-tight text-white mb-8 sm:mb-10 font-['Outfit'] leading-[1.1] animate-fade-in-up stagger-1"
            >
              Properties Investment
              <br />
              Platform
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

            <div
              data-testid="hero-search-bar"
              className="bg-white rounded-full px-3 sm:px-4 py-2 flex items-center gap-2 sm:gap-3 max-w-xl mx-auto shadow-xl shadow-black/15 animate-fade-in-up stagger-3 transition-shadow duration-300 hover:shadow-2xl hover:shadow-black/20"
            >
              <MapPin className="w-5 h-5 text-[#94A3B8] shrink-0 ml-1" />
              <input
                data-testid="search-location-input"
                type="text"
                placeholder="Where do you want to live?"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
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
                className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#F97316] hover:bg-[#EA580C] text-white p-0 shrink-0 border-0 transition-all duration-300 hover:scale-110 shadow-lg shadow-[#F97316]/30 hover:shadow-xl hover:shadow-[#F97316]/40"
              >
                <Search className="w-5 h-5" />
              </Button>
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

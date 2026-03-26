import { useState } from "react";
import { Button } from "../components/ui/button";
import { Search, MapPin } from "lucide-react";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "../components/ui/select";

export default function HeroSection() {
  const [location, setLocation] = useState("");

  return (
    <section
      data-testid="hero-section"
      className="relative bg-white pt-20 overflow-hidden"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pt-12 lg:pt-20 pb-0">
        {/* Two-column: Text + Image */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Left: Text content */}
          <div className="text-left">
            <div className="inline-flex items-center gap-2 bg-[#F1F5F9] rounded-full px-5 py-2 mb-8 animate-fade-in-up border border-[#E2E8F0]">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-sm font-medium text-[#475569]">
                Trusted by 10,000+ property seekers
              </span>
            </div>

            <h1
              data-testid="hero-headline"
              className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-light tracking-tighter text-[#0F172A] mb-6 animate-fade-in-up stagger-1 font-['Outfit']"
            >
              Find Your
              <br />
              Perfect
              <br />
              <span className="font-semibold text-[#0F172A]">Property</span>
            </h1>

            <p
              data-testid="hero-subtext"
              className="text-base sm:text-lg text-[#64748B] max-w-md mb-8 animate-fade-in-up stagger-2 font-['Manrope']"
            >
              Buy, sell, and rent with verified listings. Discover premium properties
              handpicked for you across 500+ cities in India.
            </p>
          </div>

          {/* Right: Hero Image */}
          <div className="relative animate-fade-in-up stagger-2">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-black/10">
              <img
                data-testid="hero-image"
                src="https://images.pexels.com/photos/6010278/pexels-photo-6010278.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
                alt="Modern luxury villa"
                className="w-full h-[350px] lg:h-[480px] object-cover"
              />
            </div>
            {/* Floating stat card */}
            <div className="absolute -bottom-6 -left-4 lg:-left-8 bg-white rounded-2xl p-4 shadow-xl shadow-black/8 border border-[#E2E8F0] animate-float">
              <p className="text-2xl font-bold text-[#0F172A] font-['Outfit']">1M+</p>
              <p className="text-xs text-[#64748B] font-['Manrope']">Properties Listed</p>
            </div>
            {/* Floating verified card */}
            <div className="absolute -top-4 -right-4 lg:-right-6 bg-white rounded-2xl p-4 shadow-xl shadow-black/8 border border-[#E2E8F0] animate-float" style={{ animationDelay: "1s" }}>
              <p className="text-2xl font-bold text-[#0F172A] font-['Outfit']">500+</p>
              <p className="text-xs text-[#64748B] font-['Manrope']">Cities Covered</p>
            </div>
          </div>
        </div>

        {/* Search Bar - Full width below */}
        <div
          data-testid="hero-search-bar"
          className="max-w-5xl mx-auto mt-16 mb-16 animate-fade-in-up stagger-3"
        >
          <div className="bg-white rounded-3xl p-3 border-2 border-[#0F172A]/10 shadow-2xl shadow-black/10">
            <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-4 lg:gap-0">
              <div className="flex items-center gap-3 px-5 py-3 lg:flex-1 lg:border-r-2 lg:border-[#F1F5F9]">
                <MapPin className="w-6 h-6 text-[#8B5CF6] shrink-0" />
                <div className="flex-1">
                  <p className="text-[10px] uppercase tracking-wider text-[#94A3B8] font-semibold font-['Manrope'] mb-0.5">Location</p>
                  <input
                    data-testid="search-location-input"
                    type="text"
                    placeholder="Enter city, locality..."
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="bg-transparent text-[#0F172A] placeholder:text-[#CBD5E1] text-base w-full outline-none font-['Manrope'] font-medium"
                  />
                </div>
              </div>

              <div className="lg:flex-1 lg:border-r-2 lg:border-[#F1F5F9] px-3">
                <p className="text-[10px] uppercase tracking-wider text-[#94A3B8] font-semibold font-['Manrope'] mb-0.5 px-2 hidden lg:block">Property Type</p>
                <Select>
                  <SelectTrigger
                    data-testid="search-property-type"
                    className="border-0 bg-transparent text-[#0F172A] shadow-none h-10 focus:ring-0 text-base font-medium font-['Manrope']"
                  >
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent className="bg-white border-[#E2E8F0] text-[#0F172A]">
                    <SelectItem value="buy">Buy</SelectItem>
                    <SelectItem value="rent">Rent</SelectItem>
                    <SelectItem value="commercial">Commercial</SelectItem>
                    <SelectItem value="pg">PG / Co-living</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="lg:flex-1 px-3">
                <p className="text-[10px] uppercase tracking-wider text-[#94A3B8] font-semibold font-['Manrope'] mb-0.5 px-2 hidden lg:block">Budget</p>
                <Select>
                  <SelectTrigger
                    data-testid="search-budget"
                    className="border-0 bg-transparent text-[#0F172A] shadow-none h-10 focus:ring-0 text-base font-medium font-['Manrope']"
                  >
                    <SelectValue placeholder="Any budget" />
                  </SelectTrigger>
                  <SelectContent className="bg-white border-[#E2E8F0] text-[#0F172A]">
                    <SelectItem value="under-25l">Under 25 Lakh</SelectItem>
                    <SelectItem value="25l-50l">25 - 50 Lakh</SelectItem>
                    <SelectItem value="50l-1cr">50 Lakh - 1 Cr</SelectItem>
                    <SelectItem value="1cr-3cr">1 - 3 Crore</SelectItem>
                    <SelectItem value="above-3cr">Above 3 Crore</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button
                data-testid="search-submit-btn"
                className="bg-[#0F172A] text-white hover:bg-[#1E293B] rounded-2xl h-14 px-10 text-base font-semibold shrink-0 border-0 transition-all duration-200 hover:scale-[1.03] shadow-lg shadow-[#0F172A]/20"
              >
                <Search className="w-5 h-5 mr-2" />
                Search Properties
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

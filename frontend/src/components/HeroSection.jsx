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
      className="relative min-h-[90vh] flex flex-col items-center justify-center bg-white pt-20"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 text-center pt-16 pb-16">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-[#F1F5F9] rounded-full px-5 py-2 mb-8 animate-fade-in-up border border-[#E2E8F0]">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-sm font-medium text-[#475569]">
            Trusted by 10,000+ property seekers across India
          </span>
        </div>

        {/* Headline */}
        <h1
          data-testid="hero-headline"
          className="text-4xl sm:text-5xl lg:text-7xl font-light tracking-tighter text-[#0F172A] mb-6 animate-fade-in-up stagger-1 font-['Outfit']"
        >
          Find Your Perfect
          <br />
          <span className="font-semibold text-[#0F172A]">Property in India</span>
        </h1>

        {/* Subtext */}
        <p
          data-testid="hero-subtext"
          className="text-base sm:text-lg text-[#64748B] max-w-2xl mx-auto mb-10 animate-fade-in-up stagger-2 font-['Manrope']"
        >
          Buy, sell, and rent with verified listings. Discover premium properties
          handpicked for you across 500+ cities.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-16 animate-fade-in-up stagger-3">
          <Button
            data-testid="hero-explore-btn"
            className="bg-[#0F172A] text-white hover:bg-[#1E293B] rounded-full px-8 py-6 text-base font-semibold h-12 border-0 transition-all duration-200 hover:scale-105"
          >
            Explore Properties
          </Button>
          <Button
            data-testid="hero-post-btn"
            variant="outline"
            className="rounded-full px-8 py-6 text-base font-semibold h-12 border-[#E2E8F0] text-[#0F172A] hover:bg-[#F8FAFC] hover:border-[#CBD5E1] bg-white"
          >
            Post Property
          </Button>
        </div>

        {/* Search Bar */}
        <div
          data-testid="hero-search-bar"
          className="bg-white rounded-2xl lg:rounded-full p-4 lg:p-2 max-w-4xl mx-auto animate-fade-in-up stagger-4 border border-[#E2E8F0] shadow-lg shadow-black/5"
        >
          <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-3 lg:gap-0">
            <div className="flex items-center gap-3 px-4 py-2 lg:flex-1 lg:border-r lg:border-[#E2E8F0]">
              <MapPin className="w-5 h-5 text-[#8B5CF6] shrink-0" />
              <input
                data-testid="search-location-input"
                type="text"
                placeholder="Search location..."
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="bg-transparent text-[#0F172A] placeholder:text-[#94A3B8] text-sm w-full outline-none font-['Manrope']"
              />
            </div>

            <div className="lg:flex-1 lg:border-r lg:border-[#E2E8F0] px-2">
              <Select>
                <SelectTrigger
                  data-testid="search-property-type"
                  className="border-0 bg-transparent text-[#0F172A] shadow-none h-10 focus:ring-0 text-sm font-['Manrope']"
                >
                  <SelectValue placeholder="Property Type" />
                </SelectTrigger>
                <SelectContent className="bg-white border-[#E2E8F0] text-[#0F172A]">
                  <SelectItem value="buy">Buy</SelectItem>
                  <SelectItem value="rent">Rent</SelectItem>
                  <SelectItem value="commercial">Commercial</SelectItem>
                  <SelectItem value="pg">PG / Co-living</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="lg:flex-1 px-2">
              <Select>
                <SelectTrigger
                  data-testid="search-budget"
                  className="border-0 bg-transparent text-[#0F172A] shadow-none h-10 focus:ring-0 text-sm font-['Manrope']"
                >
                  <SelectValue placeholder="Budget" />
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
              className="bg-[#0F172A] text-white hover:bg-[#1E293B] rounded-xl lg:rounded-full h-12 px-8 text-sm font-semibold shrink-0 border-0 transition-all duration-200 hover:scale-105"
            >
              <Search className="w-4 h-4 mr-2" />
              Search
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

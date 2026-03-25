import { useState } from "react";
import { Button } from "../components/ui/button";
import { Search, MapPin, ChevronDown, IndianRupee } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";

export default function HeroSection() {
  const [location, setLocation] = useState("");

  return (
    <section
      data-testid="hero-section"
      className="relative min-h-[100vh] flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-[#0A0F1C]">
        <img
          src="https://static.prod-images.emergentagent.com/jobs/6653880a-5c47-4311-9415-be4efe64118f/images/63343901bd7c6ee4daaef85b7782f36c99c8970114f1d7c06cb856c43d2f9bd9.png"
          alt="Abstract architecture"
          className="w-full h-full object-cover opacity-30"
        />
      </div>

      {/* Gradient Orbs */}
      <div className="glow-orb w-[600px] h-[600px] bg-[#8B5CF6] top-[-10%] left-[-10%] opacity-20 animate-pulse-glow" />
      <div className="glow-orb w-[500px] h-[500px] bg-[#EC4899] bottom-[5%] right-[-5%] opacity-15 animate-pulse-glow" style={{ animationDelay: "2s" }} />
      <div className="glow-orb w-[400px] h-[400px] bg-[#3B82F6] top-[20%] right-[20%] opacity-10 animate-pulse-glow" style={{ animationDelay: "1s" }} />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 text-center pt-32 pb-16">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 glass rounded-full px-5 py-2 mb-8 animate-fade-in-up">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-sm font-medium text-[#94A3B8]">
            Trusted by 10,000+ property seekers across India
          </span>
        </div>

        {/* Headline */}
        <h1
          data-testid="hero-headline"
          className="text-4xl sm:text-5xl lg:text-7xl font-light tracking-tighter text-white mb-6 animate-fade-in-up stagger-1 font-['Outfit']"
        >
          Find Your Perfect
          <br />
          <span className="font-semibold gradient-text">Property in India</span>
        </h1>

        {/* Subtext */}
        <p
          data-testid="hero-subtext"
          className="text-base sm:text-lg text-[#94A3B8] max-w-2xl mx-auto mb-10 animate-fade-in-up stagger-2 font-['Manrope']"
        >
          Buy, sell, and rent with verified listings. Discover premium properties
          handpicked for you across 500+ cities.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-16 animate-fade-in-up stagger-3">
          <Button
            data-testid="hero-explore-btn"
            className="gradient-btn text-white border-0 rounded-full px-8 py-6 text-base font-semibold h-12"
          >
            Explore Properties
          </Button>
          <Button
            data-testid="hero-post-btn"
            variant="outline"
            className="rounded-full px-8 py-6 text-base font-semibold h-12 border-white/20 text-white hover:bg-white/5 hover:border-white/30 bg-transparent"
          >
            Post Property
          </Button>
        </div>

        {/* Search Bar */}
        <div
          data-testid="hero-search-bar"
          className="glass-strong rounded-2xl lg:rounded-full p-4 lg:p-2 max-w-4xl mx-auto animate-fade-in-up stagger-4"
        >
          <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-3 lg:gap-0">
            {/* Location */}
            <div className="flex items-center gap-3 px-4 py-2 lg:flex-1 lg:border-r lg:border-white/10">
              <MapPin className="w-5 h-5 text-[#8B5CF6] shrink-0" />
              <input
                data-testid="search-location-input"
                type="text"
                placeholder="Search location..."
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="bg-transparent text-white placeholder:text-[#64748B] text-sm w-full outline-none font-['Manrope']"
              />
            </div>

            {/* Property Type */}
            <div className="lg:flex-1 lg:border-r lg:border-white/10 px-2">
              <Select>
                <SelectTrigger
                  data-testid="search-property-type"
                  className="border-0 bg-transparent text-white shadow-none h-10 focus:ring-0 text-sm font-['Manrope']"
                >
                  <SelectValue placeholder="Property Type" />
                </SelectTrigger>
                <SelectContent className="bg-[#1E293B] border-white/10 text-white">
                  <SelectItem value="buy">Buy</SelectItem>
                  <SelectItem value="rent">Rent</SelectItem>
                  <SelectItem value="commercial">Commercial</SelectItem>
                  <SelectItem value="pg">PG / Co-living</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Budget */}
            <div className="lg:flex-1 px-2">
              <Select>
                <SelectTrigger
                  data-testid="search-budget"
                  className="border-0 bg-transparent text-white shadow-none h-10 focus:ring-0 text-sm font-['Manrope']"
                >
                  <SelectValue placeholder="Budget" />
                </SelectTrigger>
                <SelectContent className="bg-[#1E293B] border-white/10 text-white">
                  <SelectItem value="under-25l">Under 25 Lakh</SelectItem>
                  <SelectItem value="25l-50l">25 - 50 Lakh</SelectItem>
                  <SelectItem value="50l-1cr">50 Lakh - 1 Cr</SelectItem>
                  <SelectItem value="1cr-3cr">1 - 3 Crore</SelectItem>
                  <SelectItem value="above-3cr">Above 3 Crore</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Search Button */}
            <Button
              data-testid="search-submit-btn"
              className="gradient-btn text-white border-0 rounded-xl lg:rounded-full h-12 px-8 text-sm font-semibold shrink-0"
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

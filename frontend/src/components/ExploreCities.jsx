import { ArrowRight } from "lucide-react";

const cities = [
  { name: "Delhi NCR", properties: "12,500+", image: "/homepage-images/city-delhi-ncr.webp" },
  { name: "Mumbai", properties: "18,200+", image: "/homepage-images/city-mumbai.webp" },
  { name: "Bangalore", properties: "15,800+", image: "/homepage-images/city-skyline-night.webp" },
  { name: "Hyderabad", properties: "9,300+", image: "/homepage-images/city-delhi-ncr.webp" },
  { name: "Pune", properties: "7,800+", image: "/homepage-images/city-mumbai.webp" },
  { name: "Chennai", properties: "6,400+", image: "/homepage-images/city-skyline-night.webp" },
  { name: "Kolkata", properties: "5,900+", image: "/homepage-images/city-delhi-ncr.webp" },
];

export default function ExploreCities() {
  return (
    <section data-testid="explore-cities-section" className="relative bg-white py-20 sm:py-24 lg:py-32 px-4">
      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="text-center mb-12 sm:mb-16 reveal">
          <span className="text-sm font-semibold text-[#3B82F6] tracking-widest uppercase font-['Manrope'] mb-3 block">Popular Destinations</span>
          <h2 className="text-2xl sm:text-3xl lg:text-5xl font-semibold tracking-tighter text-[#0F172A] font-['Outfit']">Explore by City</h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4 lg:gap-6 reveal-stagger">
          {cities.map((city, i) => (
            <button
              key={city.name}
              data-testid={`city-card-${i}`}
              className={`group relative rounded-2xl overflow-hidden ${
                i === 0 ? "col-span-2 row-span-2 h-[280px] sm:h-[320px] lg:h-[400px]" : "h-[140px] sm:h-[160px] lg:h-[190px]"
              } cursor-pointer hover-lift`}
            >
              <img src={city.image} alt={city.name} loading="lazy" decoding="async" className="w-full h-full object-cover img-zoom" />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors duration-500" />
              <div className="absolute bottom-3 sm:bottom-4 left-3 sm:left-4 right-3 sm:right-4">
                <h3 className="text-base sm:text-lg lg:text-xl font-semibold text-white font-['Outfit'] mb-0.5">{city.name}</h3>
                <p className="text-[10px] sm:text-xs text-white/70 font-['Manrope']">{city.properties} properties</p>
              </div>
              <div className="absolute top-3 sm:top-4 right-3 sm:right-4 w-7 sm:w-8 h-7 sm:h-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:translate-x-0 translate-x-2">
                <ArrowRight className="w-3.5 sm:w-4 h-3.5 sm:h-4 text-white" />
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}


import { Badge } from "../components/ui/badge";
import { MapPin, Bed, Bath, Maximize, Heart } from "lucide-react";

const properties = [
  { image: "/homepage-images/luxury-mansion-dusk.webp", title: "Luxury Villa in Whitefield", price: "2.5 Cr", location: "Bangalore", beds: 4, baths: 3, area: "3,500 sq.ft", verified: true, tag: "Premium" },
  { image: "/homepage-images/pexels-property-32870.webp", title: "Sea-View Apartment in Bandra", price: "4.2 Cr", location: "Mumbai", beds: 3, baths: 2, area: "2,200 sq.ft", verified: true, tag: "Featured" },
  { image: "/homepage-images/pexels-property-258154.webp", title: "Modern Penthouse in DLF Phase V", price: "3.8 Cr", location: "Gurgaon", beds: 5, baths: 4, area: "4,800 sq.ft", verified: true, tag: "New" },
  { image: "/homepage-images/emergent-cityscape.webp", title: "Designer Flat in Jubilee Hills", price: "1.8 Cr", location: "Hyderabad", beds: 3, baths: 2, area: "2,000 sq.ft", verified: true, tag: "Trending" },
  { image: "/homepage-images/pexels-property-32870.webp", title: "Garden Villa in Koregaon Park", price: "1.2 Cr", location: "Pune", beds: 3, baths: 2, area: "2,800 sq.ft", verified: false, tag: "Hot Deal" },
  { image: "/homepage-images/pexels-property-258154.webp", title: "Smart Home in Sector 150", price: "85 Lakh", location: "Noida", beds: 2, baths: 2, area: "1,400 sq.ft", verified: true, tag: "New Launch" },
];

const tagColors = {
  Premium: "bg-[#8B5CF6]", Featured: "bg-[#EC4899]", New: "bg-[#3B82F6]",
  Trending: "bg-[#F59E0B]", "Hot Deal": "bg-[#EF4444]", "New Launch": "bg-[#10B981]",
};

export default function FeaturedProperties() {
  return (
    <section data-testid="featured-section" id="featured" className="relative bg-[#F8FAFC] py-20 sm:py-24 lg:py-32 px-4">
      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-12 sm:mb-16 gap-4 reveal">
          <div>
            <span className="text-sm font-semibold text-[#EC4899] tracking-widest uppercase font-['Manrope'] mb-3 block">Handpicked For You</span>
            <h2 className="text-2xl sm:text-3xl lg:text-5xl font-semibold tracking-tighter text-[#0F172A] font-['Outfit']">Featured Properties</h2>
          </div>
          <button data-testid="view-all-properties-btn" className="text-sm font-medium text-[#8B5CF6] hover:text-[#7C3AED] transition-all duration-200 font-['Manrope'] shrink-0 hover:translate-x-1">
            View All Properties &rarr;
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 reveal-stagger">
          {properties.map((prop, i) => (
            <div key={i} data-testid={`property-card-${i}`} className="group bg-white border border-[#E2E8F0] rounded-2xl overflow-hidden hover-lift cursor-pointer">
              <div className="relative h-48 sm:h-56 overflow-hidden">
                <img src={prop.image} alt={prop.title} loading="lazy" decoding="async" className="w-full h-full object-cover img-zoom" />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/5 transition-colors duration-300" />
                <span className={`absolute top-4 left-4 text-xs font-semibold text-white px-3 py-1 rounded-full ${tagColors[prop.tag]} transition-transform duration-300 group-hover:scale-105`}>{prop.tag}</span>
                <button data-testid={`property-fav-${i}`} className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center text-[#94A3B8] hover:text-[#EC4899] hover:scale-110 transition-all duration-300">
                  <Heart className="w-4 h-4" />
                </button>
                <div className="absolute bottom-4 left-4">
                  <span className="text-xl sm:text-2xl font-bold text-white font-['Outfit'] drop-shadow-lg">{prop.price}</span>
                </div>
              </div>
              <div className="p-4 sm:p-5">
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="text-sm sm:text-base font-semibold text-[#0F172A] font-['Outfit'] truncate">{prop.title}</h3>
                  {prop.verified && <Badge className="bg-emerald-50 text-emerald-600 border-emerald-200 text-[10px] sm:text-xs shrink-0">Verified</Badge>}
                </div>
                <div className="flex items-center gap-1.5 text-[#94A3B8] text-xs sm:text-sm mb-3 sm:mb-4">
                  <MapPin className="w-3.5 h-3.5" /><span className="font-['Manrope']">{prop.location}</span>
                </div>
                <div className="flex items-center gap-3 sm:gap-4 text-[#64748B] text-[10px] sm:text-xs font-['Manrope'] pt-3 sm:pt-4 border-t border-[#F1F5F9]">
                  <span className="flex items-center gap-1"><Bed className="w-3 sm:w-3.5 h-3 sm:h-3.5" /> {prop.beds} Beds</span>
                  <span className="flex items-center gap-1"><Bath className="w-3 sm:w-3.5 h-3 sm:h-3.5" /> {prop.baths} Baths</span>
                  <span className="flex items-center gap-1"><Maximize className="w-3 sm:w-3.5 h-3 sm:h-3.5" /> {prop.area}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


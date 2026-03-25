import { Badge } from "../components/ui/badge";
import { MapPin, Bed, Bath, Maximize, Heart } from "lucide-react";

const properties = [
  {
    image: "https://images.unsplash.com/photo-1759256243437-9c8f7238c42b?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxODl8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBsdXh1cnklMjBtYW5zaW9uJTIwZHVza3xlbnwwfHx8fDE3NzQ0NTk4MjJ8MA&ixlib=rb-4.1.0&q=85",
    title: "Luxury Villa in Whitefield",
    price: "2.5 Cr",
    location: "Bangalore",
    beds: 4,
    baths: 3,
    area: "3,500 sq.ft",
    verified: true,
    tag: "Premium",
  },
  {
    image: "https://images.pexels.com/photos/32870/pexels-photo.jpg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    title: "Sea-View Apartment in Bandra",
    price: "4.2 Cr",
    location: "Mumbai",
    beds: 3,
    baths: 2,
    area: "2,200 sq.ft",
    verified: true,
    tag: "Featured",
  },
  {
    image: "https://images.pexels.com/photos/258154/pexels-photo-258154.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    title: "Modern Penthouse in DLF Phase V",
    price: "3.8 Cr",
    location: "Gurgaon",
    beds: 5,
    baths: 4,
    area: "4,800 sq.ft",
    verified: true,
    tag: "New",
  },
  {
    image: "https://static.prod-images.emergentagent.com/jobs/6653880a-5c47-4311-9415-be4efe64118f/images/e131724c38b468ce17dc0b29e65513afd04b977c973b857577cf782e143c77e5.png",
    title: "Designer Flat in Jubilee Hills",
    price: "1.8 Cr",
    location: "Hyderabad",
    beds: 3,
    baths: 2,
    area: "2,000 sq.ft",
    verified: true,
    tag: "Trending",
  },
  {
    image: "https://images.pexels.com/photos/32870/pexels-photo.jpg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    title: "Garden Villa in Koregaon Park",
    price: "1.2 Cr",
    location: "Pune",
    beds: 3,
    baths: 2,
    area: "2,800 sq.ft",
    verified: false,
    tag: "Hot Deal",
  },
  {
    image: "https://images.pexels.com/photos/258154/pexels-photo-258154.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    title: "Smart Home in Sector 150",
    price: "85 Lakh",
    location: "Noida",
    beds: 2,
    baths: 2,
    area: "1,400 sq.ft",
    verified: true,
    tag: "New Launch",
  },
];

const tagColors = {
  Premium: "from-[#8B5CF6] to-[#7C3AED]",
  Featured: "from-[#EC4899] to-[#DB2777]",
  New: "from-[#3B82F6] to-[#2563EB]",
  Trending: "from-[#F59E0B] to-[#D97706]",
  "Hot Deal": "from-[#EF4444] to-[#DC2626]",
  "New Launch": "from-[#10B981] to-[#059669]",
};

export default function FeaturedProperties() {
  return (
    <section data-testid="featured-section" id="featured" className="relative bg-[#070B16] py-24 lg:py-32">
      {/* Glow */}
      <div className="glow-orb w-[600px] h-[600px] bg-[#EC4899] top-[10%] right-[-15%] opacity-8" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-16 gap-4">
          <div>
            <span className="text-sm font-semibold text-[#EC4899] tracking-widest uppercase font-['Manrope'] mb-3 block">
              Handpicked For You
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tighter text-white font-['Outfit']">
              Featured Properties
            </h2>
          </div>
          <button
            data-testid="view-all-properties-btn"
            className="text-sm font-medium text-[#8B5CF6] hover:text-[#A78BFA] transition-colors font-['Manrope'] shrink-0"
          >
            View All Properties &rarr;
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {properties.map((prop, i) => (
            <div
              key={i}
              data-testid={`property-card-${i}`}
              className="group glass rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-white/20 cursor-pointer"
            >
              {/* Image */}
              <div className="relative h-56 overflow-hidden">
                <img
                  src={prop.image}
                  alt={prop.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                {/* Tag */}
                <span
                  className={`absolute top-4 left-4 text-xs font-semibold text-white px-3 py-1 rounded-full bg-gradient-to-r ${tagColors[prop.tag]}`}
                >
                  {prop.tag}
                </span>

                {/* Heart */}
                <button
                  data-testid={`property-fav-${i}`}
                  className="absolute top-4 right-4 w-8 h-8 rounded-full bg-black/30 backdrop-blur-sm flex items-center justify-center text-white/70 hover:text-[#EC4899] transition-colors"
                >
                  <Heart className="w-4 h-4" />
                </button>

                {/* Price */}
                <div className="absolute bottom-4 left-4">
                  <span className="text-2xl font-bold text-white font-['Outfit']">
                    {prop.price}
                  </span>
                </div>
              </div>

              {/* Info */}
              <div className="p-5">
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="text-base font-semibold text-white font-['Outfit'] truncate">
                    {prop.title}
                  </h3>
                  {prop.verified && (
                    <Badge className="bg-emerald-500/20 text-emerald-400 border-emerald-500/30 text-xs shrink-0">
                      Verified
                    </Badge>
                  )}
                </div>

                <div className="flex items-center gap-1.5 text-[#64748B] text-sm mb-4">
                  <MapPin className="w-3.5 h-3.5" />
                  <span className="font-['Manrope']">{prop.location}</span>
                </div>

                <div className="flex items-center gap-4 text-[#94A3B8] text-xs font-['Manrope'] pt-4 border-t border-white/5">
                  <span className="flex items-center gap-1.5">
                    <Bed className="w-3.5 h-3.5" /> {prop.beds} Beds
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Bath className="w-3.5 h-3.5" /> {prop.baths} Baths
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Maximize className="w-3.5 h-3.5" /> {prop.area}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

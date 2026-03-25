import { ArrowRight } from "lucide-react";

const cities = [
  {
    name: "Delhi NCR",
    properties: "12,500+",
    image: "https://images.pexels.com/photos/35889296/pexels-photo-35889296.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    gradient: "from-[#8B5CF6]/40",
  },
  {
    name: "Mumbai",
    properties: "18,200+",
    image: "https://images.pexels.com/photos/1043402/pexels-photo-1043402.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    gradient: "from-[#EC4899]/40",
  },
  {
    name: "Bangalore",
    properties: "15,800+",
    image: "https://images.unsplash.com/photo-1513563326940-e76e4641069e?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1ODR8MHwxfHNlYXJjaHwxfHxjaXR5JTIwc2t5bGluZSUyMG5pZ2h0fGVufDB8fHx8MTc3NDQ1OTgyM3ww&ixlib=rb-4.1.0&q=85",
    gradient: "from-[#3B82F6]/40",
  },
  {
    name: "Hyderabad",
    properties: "9,300+",
    image: "https://images.pexels.com/photos/35889296/pexels-photo-35889296.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    gradient: "from-[#10B981]/40",
  },
  {
    name: "Pune",
    properties: "7,800+",
    image: "https://images.pexels.com/photos/1043402/pexels-photo-1043402.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    gradient: "from-[#F59E0B]/40",
  },
];

export default function ExploreCities() {
  return (
    <section data-testid="explore-cities-section" className="relative bg-[#0A0F1C] py-24 lg:py-32">
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-sm font-semibold text-[#3B82F6] tracking-widest uppercase font-['Manrope'] mb-3 block">
            Popular Destinations
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tighter text-white font-['Outfit']">
            Explore by City
          </h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 lg:gap-6">
          {cities.map((city, i) => (
            <button
              key={city.name}
              data-testid={`city-card-${i}`}
              className={`group relative rounded-2xl overflow-hidden ${
                i === 0 ? "col-span-2 row-span-2 h-[320px] lg:h-[400px]" : "h-[160px] lg:h-[190px]"
              } cursor-pointer`}
            >
              <img
                src={city.image}
                alt={city.name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className={`absolute inset-0 bg-gradient-to-t ${city.gradient} via-black/30 to-transparent`} />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors duration-300" />

              <div className="absolute bottom-4 left-4 right-4">
                <h3 className="text-lg lg:text-xl font-semibold text-white font-['Outfit'] mb-0.5">
                  {city.name}
                </h3>
                <p className="text-xs text-white/70 font-['Manrope']">
                  {city.properties} properties
                </p>
              </div>

              <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <ArrowRight className="w-4 h-4 text-white" />
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

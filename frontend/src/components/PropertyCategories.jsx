const categories = [
  { label: "Buy Property", desc: "Find your dream home", image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzZ8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBob3VzZSUyMGV4dGVyaW9yfGVufDB8fHx8MTc3NDUxODMxNHww&ixlib=rb-4.1.0&q=85" },
  { label: "Rent Property", desc: "Flexible rental options", image: "https://images.unsplash.com/photo-1735547876935-7be80eae1c88?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDF8MHwxfHNlYXJjaHwxfHxhcGFydG1lbnQlMjBrZXklMjByZW50YWx8ZW58MHx8fHwxNzc0NTE4MzIwfDA&ixlib=rb-4.1.0&q=85" },
  { label: "Commercial", desc: "Office & retail spaces", image: "https://images.unsplash.com/photo-1580741990231-4aa1c1d9a76a?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2MzR8MHwxfHNlYXJjaHwxfHxjb21tZXJjaWFsJTIwb2ZmaWNlJTIwYnVpbGRpbmclMjBnbGFzc3xlbnwwfHx8fDE3NzQ1MTgzMjZ8MA&ixlib=rb-4.1.0&q=85" },
  { label: "New Projects", desc: "Under construction deals", image: "https://images.pexels.com/photos/5027559/pexels-photo-5027559.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940" },
  { label: "Luxury Homes", desc: "Premium living spaces", image: "https://images.unsplash.com/photo-1621693722835-44c9dcb724fd?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzNzl8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBtYW5zaW9uJTIwaW50ZXJpb3IlMjBwb29sfGVufDB8fHx8MTc3NDUxODMzN3ww&ixlib=rb-4.1.0&q=85" },
];

export default function PropertyCategories() {
  return (
    <section data-testid="categories-section" id="categories" className="relative bg-white py-20 sm:py-24 lg:py-32 px-4">
      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="text-center mb-12 sm:mb-16 reveal">
          <span className="text-sm font-semibold text-[#8B5CF6] tracking-widest uppercase font-['Manrope'] mb-3 block">
            Browse Categories
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-5xl font-semibold tracking-tighter text-[#0F172A] font-['Outfit']">
            Explore Property Types
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 lg:gap-6 reveal-stagger">
          {categories.map((cat, i) => (
            <button
              key={cat.label}
              data-testid={`category-card-${i}`}
              className="group bg-white border border-[#E2E8F0] rounded-2xl overflow-hidden text-left hover-lift cursor-pointer"
            >
              <div className="relative h-28 sm:h-36 overflow-hidden">
                <img
                  src={cat.image}
                  alt={cat.label}
                  className="w-full h-full object-cover img-zoom"
                />
              </div>
              <div className="p-3 sm:p-4 text-center">
                <h3 className="text-xs sm:text-sm lg:text-base font-semibold text-[#0F172A] mb-0.5 font-['Outfit']">
                  {cat.label}
                </h3>
                <p className="text-[10px] sm:text-xs text-[#94A3B8] font-['Manrope'] hidden sm:block">
                  {cat.desc}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

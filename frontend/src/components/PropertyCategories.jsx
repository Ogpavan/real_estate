import { Home, Key, Building2, Landmark, Crown } from "lucide-react";

const categories = [
  { icon: Home, label: "Buy Property", desc: "Find your dream home", color: "#8B5CF6" },
  { icon: Key, label: "Rent Property", desc: "Flexible rental options", color: "#EC4899" },
  { icon: Building2, label: "Commercial", desc: "Office & retail spaces", color: "#3B82F6" },
  { icon: Landmark, label: "New Projects", desc: "Under construction deals", color: "#F59E0B" },
  { icon: Crown, label: "Luxury Homes", desc: "Premium living spaces", color: "#10B981" },
];

export default function PropertyCategories() {
  return (
    <section data-testid="categories-section" id="categories" className="relative bg-[#0A0F1C] py-24 lg:py-32">
      {/* Subtle glow */}
      <div className="glow-orb w-[500px] h-[500px] bg-[#8B5CF6] top-[50%] left-[-15%] opacity-10" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-sm font-semibold text-[#8B5CF6] tracking-widest uppercase font-['Manrope'] mb-3 block">
            Browse Categories
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tighter text-white font-['Outfit']">
            Explore Property Types
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 lg:gap-6">
          {categories.map((cat, i) => (
            <button
              key={cat.label}
              data-testid={`category-card-${i}`}
              className="group glass rounded-2xl p-6 lg:p-8 text-center transition-all duration-300 hover:-translate-y-1 hover:border-white/20 cursor-pointer"
            >
              <div
                className="w-14 h-14 rounded-2xl mx-auto mb-4 flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                style={{ background: `${cat.color}15` }}
              >
                <cat.icon className="w-6 h-6" style={{ color: cat.color }} />
              </div>
              <h3 className="text-sm lg:text-base font-semibold text-white mb-1 font-['Outfit']">
                {cat.label}
              </h3>
              <p className="text-xs text-[#64748B] font-['Manrope'] hidden sm:block">
                {cat.desc}
              </p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

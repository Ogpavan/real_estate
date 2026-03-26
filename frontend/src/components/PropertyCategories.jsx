import { Link } from "react-router-dom";

const categories = [
  { label: "Buy Property", desc: "Find your dream home", image: "/homepage-images/modern-house-exterior.webp" },
  { label: "Rent Property", desc: "Flexible rental options", image: "/homepage-images/apartment-key-rental.webp" },
  { label: "Commercial", desc: "Office & retail spaces", image: "/homepage-images/commercial-office-glass.webp" },
  { label: "New Projects", desc: "Under construction deals", image: "/homepage-images/new-project-construction.webp" },
  { label: "Luxury Homes", desc: "Premium living spaces", image: "/homepage-images/luxury-mansion-interior-pool.webp" },
];

export default function PropertyCategories() {
  return (
    <section data-testid="categories-section" id="categories" className="relative bg-white py-20 sm:py-24 lg:py-32 px-4">
      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="text-center mb-8 sm:mb-12 reveal">
          <span className="text-sm font-semibold text-[#8B5CF6] tracking-widest uppercase font-['Manrope'] mb-3 block">
            Browse Categories
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-5xl font-semibold tracking-tighter text-[#0F172A] font-['Outfit']">
            Explore Property Types
          </h2>
          <Link
            to="/listings"
            className="inline-flex items-center justify-center mt-4 rounded-full border border-[#E5E7EB] px-5 py-2 text-xs font-semibold uppercase tracking-[0.4em] text-[#0F172A] transition hover:border-[#0F172A]"
          >
            View Full Listings
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 lg:gap-6 reveal-stagger">
          {categories.map((cat, i) => (
            <Link
              key={cat.label}
              to="/listings"
              data-testid={`category-card-${i}`}
              className="group flex flex-col bg-white border border-[#E2E8F0] rounded-2xl overflow-hidden text-left hover:-translate-y-1 transition-transform"
            >
              <div className="relative h-28 sm:h-36 overflow-hidden">
                <img
                  src={cat.image}
                  alt={cat.label}
                  loading="lazy"
                  decoding="async"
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
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

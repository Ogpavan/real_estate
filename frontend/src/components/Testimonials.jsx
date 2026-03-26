import { Star, Quote } from "lucide-react";

const testimonials = [
  { name: "Priya Sharma", role: "Home Buyer, Mumbai", avatar: "PS", rating: 5, text: "Found my dream 3BHK in Powai within two weeks. The verified listings saved me from so many fake postings. Absolutely premium experience!", color: "#8B5CF6" },
  { name: "Rahul Mehta", role: "Property Investor, Delhi", avatar: "RM", rating: 5, text: "The AI recommendations were spot on. I invested in a property in Noida that has already appreciated 15% in value. Highly recommend!", color: "#EC4899" },
  { name: "Ananya Krishnan", role: "Tenant, Bangalore", avatar: "AK", rating: 5, text: "Zero brokerage saved me nearly 50,000. The direct owner connect feature is a game changer. Best rental platform I've used.", color: "#3B82F6" },
];

export default function Testimonials() {
  return (
    <section data-testid="testimonials-section" className="relative bg-white py-20 sm:py-24 lg:py-32 px-4">
      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="text-center mb-12 sm:mb-16 reveal">
          <span className="text-sm font-semibold text-[#8B5CF6] tracking-widest uppercase font-['Manrope'] mb-3 block">Testimonials</span>
          <h2 className="text-2xl sm:text-3xl lg:text-5xl font-semibold tracking-tighter text-[#0F172A] font-['Outfit']">Loved by Thousands</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 reveal-stagger">
          {testimonials.map((t, i) => (
            <div key={i} data-testid={`testimonial-card-${i}`} className="group bg-white border border-[#E2E8F0] rounded-2xl p-6 sm:p-8 hover-lift">
              <Quote className="w-7 sm:w-8 h-7 sm:h-8 text-[#E2E8F0] mb-4 transition-colors duration-300 group-hover:text-[#8B5CF6]/30" />
              <p className="text-[#475569] text-xs sm:text-sm leading-relaxed mb-5 sm:mb-6 font-['Manrope']">"{t.text}"</p>
              <div className="flex gap-0.5 sm:gap-1 mb-5 sm:mb-6">
                {[...Array(t.rating)].map((_, j) => (
                  <Star key={j} className="w-3.5 sm:w-4 h-3.5 sm:h-4 fill-[#F59E0B] text-[#F59E0B]" />
                ))}
              </div>
              <div className="flex items-center gap-3 pt-4 border-t border-[#F1F5F9]">
                <div className="w-9 sm:w-10 h-9 sm:h-10 rounded-full flex items-center justify-center text-xs sm:text-sm font-bold text-white font-['Outfit'] transition-transform duration-300 group-hover:scale-110" style={{ background: t.color }}>{t.avatar}</div>
                <div>
                  <p className="text-xs sm:text-sm font-semibold text-[#0F172A] font-['Outfit']">{t.name}</p>
                  <p className="text-[10px] sm:text-xs text-[#94A3B8] font-['Manrope']">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

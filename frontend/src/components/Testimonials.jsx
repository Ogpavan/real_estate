import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Priya Sharma",
    role: "Home Buyer, Mumbai",
    avatar: "PS",
    rating: 5,
    text: "Found my dream 3BHK in Powai within two weeks. The verified listings saved me from so many fake postings. Absolutely premium experience!",
    color: "#8B5CF6",
  },
  {
    name: "Rahul Mehta",
    role: "Property Investor, Delhi",
    avatar: "RM",
    rating: 5,
    text: "The AI recommendations were spot on. I invested in a property in Noida that has already appreciated 15% in value. Highly recommend!",
    color: "#EC4899",
  },
  {
    name: "Ananya Krishnan",
    role: "Tenant, Bangalore",
    avatar: "AK",
    rating: 5,
    text: "Zero brokerage saved me nearly 50,000. The direct owner connect feature is a game changer. Best rental platform I've used.",
    color: "#3B82F6",
  },
];

export default function Testimonials() {
  return (
    <section data-testid="testimonials-section" className="relative bg-[#070B16] py-24 lg:py-32">
      <div className="glow-orb w-[500px] h-[500px] bg-[#8B5CF6] top-[50%] right-[-15%] opacity-8" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-sm font-semibold text-[#8B5CF6] tracking-widest uppercase font-['Manrope'] mb-3 block">
            Testimonials
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tighter text-white font-['Outfit']">
            Loved by Thousands
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((t, i) => (
            <div
              key={i}
              data-testid={`testimonial-card-${i}`}
              className="group glass rounded-2xl p-8 transition-all duration-300 hover:-translate-y-1 hover:border-white/20"
            >
              <Quote className="w-8 h-8 text-white/10 mb-4" />

              <p className="text-[#CBD5E1] text-sm leading-relaxed mb-6 font-['Manrope']">
                "{t.text}"
              </p>

              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {[...Array(t.rating)].map((_, j) => (
                  <Star
                    key={j}
                    className="w-4 h-4 fill-[#F59E0B] text-[#F59E0B]"
                  />
                ))}
              </div>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-white/5">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-white font-['Outfit']"
                  style={{ background: `${t.color}30` }}
                >
                  {t.avatar}
                </div>
                <div>
                  <p className="text-sm font-semibold text-white font-['Outfit']">
                    {t.name}
                  </p>
                  <p className="text-xs text-[#64748B] font-['Manrope']">
                    {t.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

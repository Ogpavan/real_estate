import { ShieldCheck, Banknote, Brain, Lock } from "lucide-react";

const features = [
  {
    icon: ShieldCheck,
    title: "Verified Listings",
    description: "Every property is personally verified by our team to ensure authenticity and quality.",
    color: "#8B5CF6",
  },
  {
    icon: Banknote,
    title: "Zero Brokerage",
    description: "Connect directly with owners. Save lakhs on brokerage with our direct listing model.",
    color: "#EC4899",
  },
  {
    icon: Brain,
    title: "AI Recommendations",
    description: "Smart algorithms analyze your preferences to suggest the perfect properties for you.",
    color: "#3B82F6",
  },
  {
    icon: Lock,
    title: "Secure Transactions",
    description: "Bank-grade encryption and escrow services protect every rupee of your investment.",
    color: "#10B981",
  },
];

export default function WhyChooseUs() {
  return (
    <section data-testid="why-choose-section" className="relative bg-white py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-sm font-semibold text-[#8B5CF6] tracking-widest uppercase font-['Manrope'] mb-3 block">
            Why Premium
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tighter text-[#0F172A] font-['Outfit']">
            Built for Trust
          </h2>
          <p className="text-base text-[#64748B] mt-4 max-w-xl mx-auto font-['Manrope']">
            We go above and beyond to ensure your property journey is smooth, safe, and rewarding.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {features.map((feat, i) => (
            <div
              key={feat.title}
              data-testid={`trust-feature-${i}`}
              className="group p-8 rounded-2xl border border-[#E2E8F0] bg-white hover:border-transparent hover:shadow-xl hover:shadow-black/5 transition-all duration-300 hover:-translate-y-1"
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110"
                style={{ background: `${feat.color}12` }}
              >
                <feat.icon className="w-6 h-6" style={{ color: feat.color }} />
              </div>
              <h3 className="text-lg font-semibold text-[#0F172A] mb-2 font-['Outfit']">
                {feat.title}
              </h3>
              <p className="text-sm text-[#64748B] leading-relaxed font-['Manrope']">
                {feat.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

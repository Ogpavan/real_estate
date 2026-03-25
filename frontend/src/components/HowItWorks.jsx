import { Search, MessageCircle, KeyRound } from "lucide-react";

const steps = [
  {
    icon: Search,
    step: "01",
    title: "Search Property",
    description: "Browse thousands of verified listings with our smart filters and AI-powered search.",
    color: "#8B5CF6",
  },
  {
    icon: MessageCircle,
    step: "02",
    title: "Connect with Owner",
    description: "Chat directly with property owners or verified agents. No middlemen, no hidden fees.",
    color: "#EC4899",
  },
  {
    icon: KeyRound,
    step: "03",
    title: "Visit & Finalize",
    description: "Schedule visits, negotiate, and close the deal with our secure transaction support.",
    color: "#3B82F6",
  },
];

export default function HowItWorks() {
  return (
    <section data-testid="how-it-works-section" className="relative bg-[#F8FAFC] py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-sm font-semibold text-[#EC4899] tracking-widest uppercase font-['Manrope'] mb-3 block">
            Simple Process
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tighter text-[#0F172A] font-['Outfit']">
            How It Works
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
          {steps.map((item, i) => (
            <div
              key={item.step}
              data-testid={`how-step-${i}`}
              className="relative text-center group"
            >
              {/* Connector line */}
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-[60%] w-[calc(100%-20%)] h-[2px] bg-gradient-to-r from-[#E2E8F0] to-[#E2E8F0]">
                  <div
                    className="absolute inset-0 bg-gradient-to-r opacity-50"
                    style={{
                      backgroundImage: `linear-gradient(to right, ${item.color}, ${steps[i + 1].color})`,
                    }}
                  />
                </div>
              )}

              {/* Step number */}
              <div className="relative inline-block mb-6">
                <div
                  className="w-24 h-24 rounded-3xl flex items-center justify-center mx-auto transition-all duration-300 group-hover:scale-105 group-hover:shadow-lg"
                  style={{
                    background: `${item.color}08`,
                    border: `1px solid ${item.color}25`,
                  }}
                >
                  <item.icon className="w-10 h-10" style={{ color: item.color }} />
                </div>
                <span
                  className="absolute -top-2 -right-2 w-8 h-8 rounded-full text-white text-xs font-bold flex items-center justify-center font-['Outfit']"
                  style={{ background: item.color }}
                >
                  {item.step}
                </span>
              </div>

              <h3 className="text-xl font-semibold text-[#0F172A] mb-3 font-['Outfit']">
                {item.title}
              </h3>
              <p className="text-sm text-[#64748B] leading-relaxed max-w-xs mx-auto font-['Manrope']">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

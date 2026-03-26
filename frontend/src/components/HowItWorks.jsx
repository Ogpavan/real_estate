const steps = [
  {
    step: "01",
    title: "Search Property",
    description: "Browse thousands of verified listings with our smart filters and AI-powered search.",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzZ8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBob3VzZSUyMGV4dGVyaW9yfGVufDB8fHx8MTc3NDUxODMxNHww&ixlib=rb-4.1.0&q=85",
  },
  {
    step: "02",
    title: "Connect with Owner",
    description: "Chat directly with property owners or verified agents. No middlemen, no hidden fees.",
    image: "https://images.unsplash.com/photo-1696861270495-7f35c35c3273?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjY2NzN8MHwxfHNlYXJjaHwxfHxoYW5kc2hha2UlMjBkZWFsJTIwa2V5cyUyMHNhdmluZ3MlMjBtb25leSUyMHNtYXJ0JTIwdGVjaG5vbG9neXxlbnwwfHx8fDE3NzQ1MTgzODV8MA&ixlib=rb-4.1.0&q=85",
  },
  {
    step: "03",
    title: "Visit & Finalize",
    description: "Schedule visits, negotiate, and close the deal with our secure transaction support.",
    image: "https://images.pexels.com/photos/7736029/pexels-photo-7736029.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  },
];

export default function HowItWorks() {
  return (
    <section data-testid="how-it-works-section" className="relative bg-white py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-sm font-semibold text-[#EC4899] tracking-widest uppercase font-['Manrope'] mb-3 block">Simple Process</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tighter text-[#0F172A] font-['Outfit']">How It Works</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
          {steps.map((item, i) => (
            <div key={item.step} data-testid={`how-step-${i}`} className="relative group">
              {/* Image */}
              <div className="relative rounded-2xl overflow-hidden mb-6">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-52 object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/5" />
                {/* Step badge */}
                <span className="absolute top-4 left-4 w-10 h-10 rounded-full bg-[#0F172A] text-white text-sm font-bold flex items-center justify-center font-['Outfit']">
                  {item.step}
                </span>
              </div>

              {/* Connector line between cards */}
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-24 left-[calc(100%+0.5rem)] w-[calc(3rem-1rem)] h-[2px] bg-[#E2E8F0]" />
              )}

              <h3 className="text-xl font-semibold text-[#0F172A] mb-3 font-['Outfit']">{item.title}</h3>
              <p className="text-sm text-[#64748B] leading-relaxed font-['Manrope']">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

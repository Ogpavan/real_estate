const steps = [
  { step: "01", title: "Search Property", description: "Browse thousands of verified listings with our smart filters and AI-powered search.", image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzZ8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBob3VzZSUyMGV4dGVyaW9yfGVufDB8fHx8MTc3NDUxODMxNHww&ixlib=rb-4.1.0&q=85" },
  { step: "02", title: "Connect with Owner", description: "Chat directly with property owners or verified agents. No middlemen, no hidden fees.", image: "https://images.unsplash.com/photo-1696861270495-7f35c35c3273?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjY2NzN8MHwxfHNlYXJjaHwxfHxoYW5kc2hha2UlMjBkZWFsJTIwa2V5cyUyMHNhdmluZ3MlMjBtb25leSUyMHNtYXJ0JTIwdGVjaG5vbG9neXxlbnwwfHx8fDE3NzQ1MTgzODV8MA&ixlib=rb-4.1.0&q=85" },
  { step: "03", title: "Visit & Finalize", description: "Schedule visits, negotiate, and close the deal with our secure transaction support.", image: "https://images.pexels.com/photos/7736029/pexels-photo-7736029.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940" },
];

export default function HowItWorks() {
  return (
    <section data-testid="how-it-works-section" className="relative bg-white py-20 sm:py-24 lg:py-32 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 sm:mb-16 reveal">
          <span className="text-sm font-semibold text-[#EC4899] tracking-widest uppercase font-['Manrope'] mb-3 block">Simple Process</span>
          <h2 className="text-2xl sm:text-3xl lg:text-5xl font-semibold tracking-tighter text-[#0F172A] font-['Outfit']">How It Works</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 lg:gap-12 reveal-stagger">
          {steps.map((item, i) => (
            <div key={item.step} data-testid={`how-step-${i}`} className="relative group hover-lift">
              <div className="relative rounded-2xl overflow-hidden mb-5 sm:mb-6">
                <img src={item.image} alt={item.title} className="w-full h-44 sm:h-52 object-cover img-zoom" />
                <div className="absolute inset-0 bg-black/5" />
                <span className="absolute top-4 left-4 w-10 h-10 rounded-full bg-[#0F172A] text-white text-sm font-bold flex items-center justify-center font-['Outfit'] transition-transform duration-300 group-hover:scale-110">{item.step}</span>
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-[#0F172A] mb-2 sm:mb-3 font-['Outfit']">{item.title}</h3>
              <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed font-['Manrope']">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const features = [
  { title: "Verified Listings", description: "Every property is personally verified by our team to ensure authenticity and quality.", image: "/homepage-images/property-inspection-checklist.webp" },
  { title: "Zero Brokerage", description: "Connect directly with owners. Save lakhs on brokerage with our direct listing model.", image: "/homepage-images/zero-brokerage.webp" },
  { title: "AI Recommendations", description: "Smart algorithms analyze your preferences to suggest the perfect properties for you.", image: "/homepage-images/ai-recommendations.webp" },
  { title: "Secure Transactions", description: "Bank-grade encryption and escrow services protect every rupee of your investment.", image: "/homepage-images/secure-transaction.webp" },
];

export default function WhyChooseUs() {
  return (
    <section data-testid="why-choose-section" className="relative bg-[#F8FAFC] py-20 sm:py-24 lg:py-32 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 sm:mb-16 reveal">
          <span className="text-sm font-semibold text-[#8B5CF6] tracking-widest uppercase font-['Manrope'] mb-3 block">Why Premium</span>
          <h2 className="text-2xl sm:text-3xl lg:text-5xl font-semibold tracking-tighter text-[#0F172A] font-['Outfit']">Built for Trust</h2>
          <p className="text-sm sm:text-base text-[#64748B] mt-4 max-w-xl mx-auto font-['Manrope']">We go above and beyond to ensure your property journey is smooth, safe, and rewarding.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8 reveal-stagger">
          {features.map((feat, i) => (
            <div key={feat.title} data-testid={`trust-feature-${i}`} className="group rounded-2xl border border-[#E2E8F0] bg-white overflow-hidden hover-lift">
              <div className="h-36 sm:h-44 overflow-hidden">
                <img src={feat.image} alt={feat.title} loading="lazy" decoding="async" className="w-full h-full object-cover img-zoom" />
              </div>
              <div className="p-5 sm:p-6">
                <h3 className="text-base sm:text-lg font-semibold text-[#0F172A] mb-2 font-['Outfit']">{feat.title}</h3>
                <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed font-['Manrope']">{feat.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


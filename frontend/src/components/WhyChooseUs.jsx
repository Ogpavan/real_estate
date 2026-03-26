const features = [
  {
    title: "Verified Listings",
    description: "Every property is personally verified by our team to ensure authenticity and quality.",
    image: "https://images.unsplash.com/photo-1716037991590-c975184b37df?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMzl8MHwxfHNlYXJjaHwxfHxwcm9wZXJ0eSUyMGluc3BlY3Rpb24lMjB2ZXJpZmllZCUyMGRvY3VtZW50JTIwY2hlY2tsaXN0fGVufDB8fHx8MTc3NDUxODM3OHww&ixlib=rb-4.1.0&q=85",
  },
  {
    title: "Zero Brokerage",
    description: "Connect directly with owners. Save lakhs on brokerage with our direct listing model.",
    image: "https://images.pexels.com/photos/7579199/pexels-photo-7579199.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  },
  {
    title: "AI Recommendations",
    description: "Smart algorithms analyze your preferences to suggest the perfect properties for you.",
    image: "https://images.unsplash.com/photo-1696861273647-92dfe8bb697c?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjY2NzN8MHwxfHNlYXJjaHwyfHxoYW5kc2hha2UlMjBkZWFsJTIwa2V5cyUyMHNhdmluZ3MlMjBtb25leSUyMHNtYXJ0JTIwdGVjaG5vbG9neXxlbnwwfHx8fDE3NzQ1MTgzODV8MA&ixlib=rb-4.1.0&q=85",
  },
  {
    title: "Secure Transactions",
    description: "Bank-grade encryption and escrow services protect every rupee of your investment.",
    image: "https://images.pexels.com/photos/7736029/pexels-photo-7736029.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  },
];

export default function WhyChooseUs() {
  return (
    <section data-testid="why-choose-section" className="relative bg-[#F8FAFC] py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-sm font-semibold text-[#8B5CF6] tracking-widest uppercase font-['Manrope'] mb-3 block">Why Premium</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tighter text-[#0F172A] font-['Outfit']">Built for Trust</h2>
          <p className="text-base text-[#64748B] mt-4 max-w-xl mx-auto font-['Manrope']">
            We go above and beyond to ensure your property journey is smooth, safe, and rewarding.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {features.map((feat, i) => (
            <div
              key={feat.title}
              data-testid={`trust-feature-${i}`}
              className="group rounded-2xl border border-[#E2E8F0] bg-white overflow-hidden hover:shadow-xl hover:shadow-black/5 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="h-44 overflow-hidden">
                <img
                  src={feat.image}
                  alt={feat.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="p-6">
                <h3 className="text-lg font-semibold text-[#0F172A] mb-2 font-['Outfit']">{feat.title}</h3>
                <p className="text-sm text-[#64748B] leading-relaxed font-['Manrope']">{feat.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

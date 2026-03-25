import { Button } from "../components/ui/button";
import { ArrowRight } from "lucide-react";

export default function CTABanner() {
  return (
    <section data-testid="cta-banner-section" className="relative bg-[#0F172A] py-24 lg:py-32 overflow-hidden">
      <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-8 text-center">
        <h2 className="text-3xl sm:text-4xl lg:text-6xl font-semibold tracking-tighter text-white font-['Outfit'] mb-6">
          Start Your Property
          <br />
          <span className="text-white">Journey Today</span>
        </h2>
        <p className="text-base sm:text-lg text-[#94A3B8] max-w-xl mx-auto mb-10 font-['Manrope']">
          Join millions of Indians who found their perfect home through our
          platform. Your dream property is just a click away.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Button
            data-testid="cta-browse-btn"
            className="bg-white text-[#0F172A] hover:bg-[#F1F5F9] rounded-full px-8 py-6 text-base font-semibold h-12 border-0 transition-all duration-200 hover:scale-105"
          >
            Browse Properties
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
          <Button
            data-testid="cta-post-btn"
            variant="outline"
            className="rounded-full px-8 py-6 text-base font-semibold h-12 border-white/20 text-white hover:bg-white/10 hover:border-white/40 bg-transparent"
          >
            Post Your Listing
          </Button>
        </div>
      </div>
    </section>
  );
}

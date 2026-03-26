import { Button } from "../components/ui/button";
import { ArrowRight } from "lucide-react";

export default function CTABanner() {
  return (
    <section data-testid="cta-banner-section" className="relative bg-[#0F172A] py-20 sm:py-24 lg:py-32 overflow-hidden px-4">
      {/* Subtle animated bg shapes */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-[#8B5CF6]/5 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#3B82F6]/5 rounded-full blur-3xl animate-float-slow" />

      <div className="relative z-10 max-w-4xl mx-auto text-center reveal">
        <h2 className="text-2xl sm:text-3xl lg:text-5xl xl:text-6xl font-semibold tracking-tighter text-white font-['Outfit'] mb-5 sm:mb-6">
          Start Your Property
          <br />
          Journey Today
        </h2>
        <p className="text-sm sm:text-base lg:text-lg text-[#94A3B8] max-w-xl mx-auto mb-8 sm:mb-10 font-['Manrope']">
          Join millions of Indians who found their perfect home through our platform. Your dream property is just a click away.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
          <Button data-testid="cta-browse-btn" className="bg-white text-[#0F172A] hover:bg-[#F1F5F9] rounded-full px-6 sm:px-8 py-5 sm:py-6 text-sm sm:text-base font-semibold h-11 sm:h-12 border-0 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-white/10 w-full sm:w-auto">
            Browse Properties <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
          <Button data-testid="cta-post-btn" variant="outline" className="rounded-full px-6 sm:px-8 py-5 sm:py-6 text-sm sm:text-base font-semibold h-11 sm:h-12 border-white/20 text-white hover:bg-white/10 hover:border-white/40 bg-transparent transition-all duration-300 hover:scale-105 w-full sm:w-auto">
            Post Your Listing
          </Button>
        </div>
      </div>
    </section>
  );
}

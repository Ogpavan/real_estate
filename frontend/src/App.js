import { useEffect, useRef } from "react";
import "@/App.css";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import StatsSection from "@/components/StatsSection";
import PropertyCategories from "@/components/PropertyCategories";
import FeaturedProperties from "@/components/FeaturedProperties";
import ExploreCities from "@/components/ExploreCities";
import WhyChooseUs from "@/components/WhyChooseUs";
import HowItWorks from "@/components/HowItWorks";
import NewProjects from "@/components/NewProjects";
import Testimonials from "@/components/Testimonials";
import BlogInsights from "@/components/BlogInsights";
import CTABanner from "@/components/CTABanner";
import Footer from "@/components/Footer";

function App() {
  const sectionsRef = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );

    const sections = document.querySelectorAll(".reveal-section");
    sections.forEach((section) => observer.observe(section));

    return () => sections.forEach((section) => observer.unobserve(section));
  }, []);

  return (
    <div className="App" data-testid="app-root">
      <Navbar />
      <main>
        <HeroSection />
        <StatsSection />
        <div className="reveal-section"><PropertyCategories /></div>
        <div className="reveal-section"><FeaturedProperties /></div>
        <div className="reveal-section"><ExploreCities /></div>
        <div className="reveal-section"><WhyChooseUs /></div>
        <div className="reveal-section"><HowItWorks /></div>
        <div className="reveal-section"><NewProjects /></div>
        <div className="reveal-section"><Testimonials /></div>
        <div className="reveal-section"><BlogInsights /></div>
        <CTABanner />
        <Footer />
      </main>
    </div>
  );
}

export default App;

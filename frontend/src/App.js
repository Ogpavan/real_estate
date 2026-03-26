import { useEffect } from "react";
import "@/App.css";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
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
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
    );

    const revealElements = document.querySelectorAll(
      ".reveal, .reveal-left, .reveal-right, .reveal-scale, .reveal-stagger"
    );
    revealElements.forEach((el) => observer.observe(el));

    return () => revealElements.forEach((el) => observer.unobserve(el));
  }, []);

  return (
    <div className="App" data-testid="app-root">
      <Navbar />
      <main>
        <HeroSection />
        <PropertyCategories />
        <FeaturedProperties />
        <ExploreCities />
        <WhyChooseUs />
        <HowItWorks />
        <NewProjects />
        <Testimonials />
        <BlogInsights />
        <CTABanner />
      </main>
      <Footer />
    </div>
  );
}

export default App;

import React from "react";
import { siteContent } from "../../lib/siteContent";
import { Anchor } from "lucide-react";

export function HeroHarborSplit() {
  const heroData = siteContent.hero;

  const handleScrollToContact = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    const element = document.getElementById("contact-section");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleScrollToHowItWorks = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const element = document.getElementById("journey-section");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative min-h-[90vh] flex items-center bg-[#F8F5F1] pt-24 pb-12 overflow-hidden">
      {/* Decorative background oval - visual hook evoking a harbor / inlet */}
      <div 
        className="absolute top-1/4 right-[-10%] w-[500px] h-[500px] rounded-full bg-[#A6C3B8]/20 blur-3xl pointer-events-none transition-transform duration-1000"
        style={{ transform: "translateY(10px)" }}
      />
      
      <div className="max-w-6xl mx-auto px-6 md:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column Text */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-6 text-left">
            <div className="inline-flex items-center space-x-2 text-xs uppercase tracking-widest text-[#1C4B5A] font-semibold">
              <Anchor className="w-4 h-4 text-[#A6C3B8]" />
              <span>{siteContent.brandName}</span>
            </div>
            
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl text-[#25323A] font-light leading-tight sm:leading-none tracking-tight">
              {heroData?.headline ?? "Stay home. Stay oriented. Stay together."}
            </h1>
            
            <p className="font-body text-lg text-[#25323A]/85 leading-relaxed max-w-xl">
              {heroData?.subheadline ?? ""}
            </p>

            <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-6 pt-2">
              <button
                onClick={handleScrollToContact}
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#1C4B5A] text-[#F8F5F1] font-body font-medium hover:bg-[#1C4B5A]/90 transition-all duration-300 shadow-md hover:shadow-lg active:translate-y-[1px]"
              >
                {heroData?.primaryCta ?? "Schedule a care call"}
              </button>
              
              <a
                href="#journey-section"
                onClick={handleScrollToHowItWorks}
                className="group inline-flex items-center font-body text-base text-[#1C4B5A] font-semibold hover:text-[#1C4B5A]/80 transition-colors py-2"
              >
                <span>{heroData?.secondaryCta ?? "Explore how it works"}</span>
                <span className="ml-2 transform group-hover:translate-x-1 transition-transform">→</span>
              </a>
            </div>

            {/* Reassurance Note */}
            <div className="pt-4 border-t border-[#A6C3B8]/30 max-w-lg">
              <p className="font-body text-xs text-[#25323A]/70 leading-relaxed italic">
                {heroData?.reassuranceNote ?? ""}
              </p>
            </div>
          </div>

          {/* Right Column Image */}
          <div className="lg:col-span-5 relative w-full flex justify-center">
            <div className="relative w-full max-w-md lg:max-w-none aspect-[4/5] object-cover">
              {/* Soft framing border background */}
              <div className="absolute -inset-2 bg-gradient-to-tr from-[#A6C3B8]/30 to-transparent rounded-[2.5rem] -rotate-2" />
              
              {/* Main Image with rounded mask */}
              <div className="relative h-full w-full rounded-[2rem] overflow-hidden shadow-xl border border-[#F8F5F1]">
                <img
                  src={heroData?.imageSrc ?? "https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?auto=format&fit=crop&w=1000&q=80"}
                  alt={heroData?.imageAlt ?? "Older woman and caregiver"}
                  className="w-full h-full object-cover select-none transition-transform duration-1000 hover:scale-105"
                  loading="eager"
                />
              </div>

              {/* Minimal overlay credential label */}
              <div className="absolute bottom-4 -left-4 bg-[#F8F5F1] border border-[#A6C3B8]/40 px-4 py-3 rounded-xl shadow-lg max-w-[170px] hidden sm:block">
                <p className="font-display text-[#1C4B5A] text-lg font-semibold leading-tight">Seattle-Based</p>
                <p className="font-body text-[11px] text-[#25323A]/80 mt-1">Dementia specializations</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

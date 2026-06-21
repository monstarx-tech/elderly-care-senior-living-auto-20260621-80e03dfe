import React, { useState, useEffect } from "react";
import { siteContent } from "./lib/siteContent";
import { HeroHarborSplit } from "./components/sections/hero-harbor-split";
import { ThreeMomentsJourney } from "./components/sections/three-moments-journey";
import { LayeredSupportBands } from "./components/sections/layered-support-bands";
import { HomeVignettesGrid } from "./components/sections/home-vignettes-grid";
import { GentleOptionsCompare } from "./components/sections/gentle-options-compare";
import { ClinicalTrustStrip } from "./components/sections/clinical-trust-strip";
import { QuestionsAndNextStep } from "./components/sections/questions-and-next-step";
import { Anchor, Menu, X, Mail, Phone, Heart } from "lucide-react";

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      // Offset for sticky navigation
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({
        top: elementPosition - offset,
        behavior: "smooth"
      });
    }
  };

  const handleScrollToContact = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const element = document.getElementById("contact-section");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="bg-[#F8F5F1] text-[#25323A] font-body min-h-screen selection:bg-[#A6C3B8]/30 selection:text-[#1C4B5A]">
      
      {/* Sticky semi-transparent custom editor navigation bar */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-[#F8F5F1]/95 shadow-md border-b border-[#A6C3B8]/20 backdrop-blur-md py-3" : "bg-transparent py-5"
      }`}>
        <div className="max-w-6xl mx-auto px-6 md:px-8 flex items-center justify-between">
          
          {/* Logo / Brand left-align with anchor */}
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-full bg-[#1C4B5A] flex items-center justify-center text-white">
              <Anchor className="w-4 h-4 text-[#A6C3B8]" />
            </div>
            <div>
              <span className="font-display text-xl tracking-tight font-semibold block leading-tight text-[#1C4B5A]">
                {siteContent.brandName}
              </span>
              <span className="text-[10px] uppercase tracking-wider text-[#25323A]/70 font-semibold block font-body">
                Seattle Memory practice
              </span>
            </div>
          </div>

          {/* Desktop Right aligned navigation items */}
          <nav className="hidden md:flex items-center space-x-8">
            <a 
              href="#journey-section" 
              onClick={(e) => handleNavClick(e, "journey-section")}
              className="text-xs uppercase tracking-widest font-semibold text-[#25323A]/75 hover:text-[#1C4B5A] transition-colors"
            >
              Home Life
            </a>
            <a 
              href="#services-section" 
              onClick={(e) => handleNavClick(e, "services-section")}
              className="text-xs uppercase tracking-widest font-semibold text-[#25323A]/75 hover:text-[#1C4B5A] transition-colors"
            >
              How We Help
            </a>
            <a 
              href="#vignettes-section" 
              onClick={(e) => handleNavClick(e, "vignettes-section")}
              className="text-xs uppercase tracking-widest font-semibold text-[#25323A]/75 hover:text-[#1C4B5A] transition-colors"
            >
              At A Glance
            </a>
            <a 
              href="#contact-section" 
              onClick={(e) => handleNavClick(e, "contact-section")}
              className="text-xs uppercase tracking-widest font-semibold text-[#25323A]/75 hover:text-[#1C4B5A] transition-colors"
            >
              Questions
            </a>

            <button
              onClick={handleScrollToContact}
              className="px-5 py-2.5 rounded-full border border-[#1C4B5A] text-[#1C4B5A] text-xs font-semibold uppercase tracking-widest hover:bg-[#1C4B5A] hover:text-[#F8F5F1] transition-all duration-300"
            >
              Care Call
            </button>
          </nav>

          {/* Mobile hamburger toggle */}
          <button 
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-[#1C4B5A] focus:outline-none p-1"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

        </div>

        {/* Mobile menu block */}
        {mobileMenuOpen && (
          <div className="absolute top-full left-0 right-0 bg-[#F8F5F1] border-b border-[#A6C3B8]/30 shadow-lg p-6 flex flex-col space-y-4 md:hidden animate-fadeIn">
            <a 
              href="#journey-section" 
              onClick={(e) => handleNavClick(e, "journey-section")}
              className="text-sm font-semibold text-[#25323A] hover:text-[#1C4B5A] py-1"
            >
              Home Life
            </a>
            <a 
              href="#services-section" 
              onClick={(e) => handleNavClick(e, "services-section")}
              className="text-sm font-semibold text-[#25323A] hover:text-[#1C4B5A] py-1"
            >
              How We Help
            </a>
            <a 
              href="#vignettes-section" 
              onClick={(e) => handleNavClick(e, "vignettes-section")}
              className="text-sm font-semibold text-[#25323A] hover:text-[#1C4B5A] py-1"
            >
              At A Glance
            </a>
            <a 
              href="#contact-section" 
              onClick={(e) => handleNavClick(e, "contact-section")}
              className="text-sm font-semibold text-[#25323A] hover:text-[#1C4B5A] py-1"
            >
              Questions
            </a>
            
            <button
              onClick={handleScrollToContact}
              className="w-full py-3 rounded-full bg-[#1C4B5A] text-[#F8F5F1] font-semibold text-xs uppercase tracking-widest text-center"
            >
              Care Call
            </button>
          </div>
        )}
      </header>

      {/* Structured Sections per Section Plan */}
      <main>
        {/* Section 1: Hero split harbor intro */}
        <HeroHarborSplit />

        {/* Section 2: Three moment journey */}
        <ThreeMomentsJourney />

        {/* Section 3: Layered support bands */}
        <LayeredSupportBands />

        {/* Section 4: Home vignettes grid */}
        <HomeVignettesGrid />

        {/* Section 5: Comparison explainer */}
        <GentleOptionsCompare />

        {/* Section 6: Trust Ribbon strip */}
        <ClinicalTrustStrip />

        {/* Section 7: FAQ with Contact Call Panel */}
        <QuestionsAndNextStep />
      </main>

      {/* Peaceful, Book-like Footer block */}
      <footer className="bg-[#25323A] text-[#F8F5F1] py-16">
        <div className="max-w-6xl mx-auto px-6 md:px-8">
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-[#F8F5F1]/10">
            
            {/* Logo Statement */}
            <div className="md:col-span-5 space-y-4">
              <div className="flex items-center space-x-2">
                <Anchor className="w-5 h-5 text-[#A6C3B8]" />
                <span className="font-display text-2xl text-white tracking-wide">
                  {siteContent.brandName}
                </span>
              </div>
              <p className="font-body text-xs text-[#F8F5F1]/70 leading-relaxed max-w-sm">
                A specialized, Seattle-based clinic designed by dementia-trained occupational therapists trying to ease daily life, secure environment habits, and preserve family laughter.
              </p>
            </div>

            {/* Quick footer pathways links */}
            <div className="md:col-span-3 space-y-4">
              <h5 className="font-body text-xs uppercase tracking-widest text-[#A6C3B8] font-bold">
                Navigation
              </h5>
              <ul className="space-y-2.5 text-xs">
                <li>
                  <a 
                    href="#journey-section" 
                    onClick={(e) => handleNavClick(e, "journey-section")}
                    className="hover:text-[#A6C3B8] transition-colors"
                  >
                    The Story / Journey
                  </a>
                </li>
                <li>
                  <a 
                    href="#services-section" 
                    onClick={(e) => handleNavClick(e, "services-section")}
                    className="hover:text-[#A6C3B8] transition-colors"
                  >
                    Clinical Pillars
                  </a>
                </li>
                <li>
                  <a 
                    href="#vignettes-section" 
                    onClick={(e) => handleNavClick(e, "vignettes-section")}
                    className="hover:text-[#A6C3B8] transition-colors"
                  >
                    Vignettes & Adaptation
                  </a>
                </li>
                <li>
                  <a 
                    href="#comparison-section" 
                    onClick={(e) => handleNavClick(e, "comparison-section")}
                    className="hover:text-[#A6C3B8] transition-colors"
                  >
                    Comparison Grid & Services
                  </a>
                </li>
              </ul>
            </div>

            {/* Seattle local presence contact details */}
            <div className="md:col-span-4 space-y-4">
              <h5 className="font-body text-xs uppercase tracking-widest text-[#A6C3B8] font-bold">
                Local Presence
              </h5>
              
              <ul className="space-y-3 text-xs text-[#F8F5F1]/80">
                <li className="flex items-center space-x-2">
                  <Mail className="w-4 h-4 text-[#A6C3B8]" />
                  <a href={`mailto:${siteContent.contactEmail}`} className="hover:underline">
                    {siteContent.contactEmail}
                  </a>
                </li>
                
                <li className="flex items-center space-x-2">
                  <Phone className="w-4 h-4 text-[#A6C3B8]" />
                  <a href={`tel:${siteContent.phone}`} className="hover:underline">
                    {siteContent.phone}
                  </a>
                </li>

                <li className="text-[11px] text-[#F8F5F1]/60 leading-normal">
                  Serving Queen Anne, Capitol Hill, Ballard, Magnolia, Fremont, and the greater Seattle metro area with physical home visits.
                </li>
              </ul>
            </div>

          </div>

          {/* Bottom attribution rules */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] text-[#F8F5F1]/50 gap-4">
            <p>
              &copy; {new Date().getFullYear()} {siteContent.brandName}. All rights reserved.
            </p>
            
            <div className="flex items-center space-x-1">
              <span>Made with care for caregivers</span>
              <Heart className="w-3 h-3 text-[#A6C3B8] fill-[#A6C3B8]" />
              <span>in Seattle, WA</span>
            </div>

            <p className="text-center sm:text-right">
              Licensed Occupational Therapy • Cognitive & Environmental Rehabilitation
            </p>
          </div>

        </div>
      </footer>

    </div>
  );
}

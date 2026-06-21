import React, { useState } from "react";
import { siteContent } from "../../lib/siteContent";
import { ChevronDown, Calendar, MessageSquare, Mail, Phone, Clock } from "lucide-react";

export function QuestionsAndNextStep() {
  const faqData = siteContent.faq;
  const faqQuestions = faqData?.items ?? [];
  const ctaBlock = faqData?.ctaBlock;

  // Track expanded Accordion item INDEX (null if none open)
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  // Simple form submit feedback state
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", note: "" });

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.email) {
      setFormSubmitted(true);
    }
  };

  return (
    <section id="contact-section" className="harbor-horizon py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        
        {/* Section layout grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left: Accordion list of answers */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <span className="text-sm uppercase tracking-widest text-[#1C4B5A] font-semibold font-body block mb-2">
                {faqData?.subtitle ?? "Common concerns"}
              </span>
              <h2 className="font-display text-3xl md:text-4xl text-[#25323A] font-light leading-tight mb-4">
                {faqData?.title ?? "Questions & A First Conversation"}
              </h2>
              <p className="font-body text-sm text-[#25323A]/80 max-w-xl">
                {faqData?.description ?? ""}
              </p>
            </div>

            {/* Accordion Questions */}
            <div className="space-y-4 pt-4">
              {faqQuestions.map((item, index) => {
                const isOpen = openIndex === index;
                return (
                  <div 
                    key={index} 
                    className="border border-[#A6C3B8]/30 rounded-xl overflow-hidden bg-[#F8F5F1]/30 hover:bg-[#F8F5F1]/50 transition-colors"
                  >
                    <button
                      type="button"
                      onClick={() => toggleAccordion(index)}
                      className="w-full text-left py-4 px-5 flex items-center justify-between gap-4 focus:outline-none"
                    >
                      <span className="font-body text-sm md:text-base font-semibold text-[#25323A] leading-snug">
                        {item.question}
                      </span>
                      <ChevronDown 
                        className={`w-5 h-5 text-[#1C4B5A] flex-shrink-0 transition-transform duration-300 ${isOpen ? "transform rotate-180" : ""}`} 
                      />
                    </button>
                    
                    <div 
                      className={`transition-all duration-300 overflow-hidden ${isOpen ? "max-h-72 opacity-100" : "max-h-0 opacity-0"}`}
                    >
                      <div className="p-5 pt-0 border-t border-[#A6C3B8]/20">
                        <p className="font-body text-sm text-[#25323A]/80 leading-relaxed">
                          {item.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Calm Contact Block & Soft Conversional Tool */}
          <div className="lg:col-span-5 bg-[#F8F5F1] border border-[#A6C3B8]/40 rounded-3xl p-6 md:p-8 relative overflow-hidden">
            
            {/* Harbor horizon curved watermark accent */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-[#1C4B5A]" />

            <div className="space-y-6">
              <div className="space-y-2">
                <div className="inline-flex items-center space-x-2 text-xs font-bold font-body text-[#1C4B5A] uppercase tracking-wider">
                  <Calendar className="w-4 h-4 text-[#A6C3B8]" />
                  <span>Free Consultation</span>
                </div>
                <h3 className="font-display text-2xl font-normal text-[#25323A] leading-tight">
                  {ctaBlock?.heading ?? "Start with a 20-minute care call"}
                </h3>
              </div>

              <p className="font-body text-xs md:text-sm text-[#25323A]/80 leading-relaxed">
                {ctaBlock?.description ?? ""}
              </p>

              {/* Action options */}
              {!formSubmitted ? (
                <form onSubmit={handleFormSubmit} className="space-y-4 pt-2">
                  <div>
                    <label className="block text-xs font-heading font-semibold uppercase tracking-wider text-[#1C4B5A] mb-1">Your Name</label>
                    <input 
                      type="text" 
                      required
                      placeholder="Eleanor"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full font-body text-sm px-4 py-3 bg-white border border-[#A6C3B8]/40 rounded-lg focus:outline-none focus:border-[#1C4B5A] text-[#25323A]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-heading font-semibold uppercase tracking-wider text-[#1C4B5A] mb-1">Your Email</label>
                    <input 
                      type="email" 
                      required
                      placeholder="eleanor@domain.com"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className="w-full font-body text-sm px-4 py-3 bg-white border border-[#A6C3B8]/40 rounded-lg focus:outline-none focus:border-[#1C4B5A] text-[#25323A]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-heading font-semibold uppercase tracking-wider text-[#1C4B5A] mb-1">A short note (Optional)</label>
                    <textarea 
                      rows={2}
                      placeholder="My mom lies awake at night or is misplacing her keys more often..."
                      value={formData.note}
                      onChange={(e) => setFormData({ ...formData, note: e.target.value })}
                      className="w-full font-body text-sm px-4 py-3 bg-white border border-[#A6C3B8]/40 rounded-lg focus:outline-none focus:border-[#1C4B5A] text-[#25323A]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 text-center rounded-full bg-[#1C4B5A] text-[#F8F5F1] font-body font-medium hover:bg-[#1C4B5A]/90 transition-all duration-300 shadow-sm"
                  >
                    {ctaBlock?.primaryCta ?? "Schedule a care call"}
                  </button>
                </form>
              ) : (
                <div className="bg-[#A6C3B8]/20 border border-[#A6C3B8]/50 p-6 rounded-xl text-center space-y-3">
                  <span className="text-xl">⚓</span>
                  <p className="font-display text-lg text-[#1C4B5A] font-semibold">Thank you, {formData.name}</p>
                  <p className="font-body text-xs text-[#25323A]/85">
                    We will email you at <strong>{formData.email}</strong> within four business hours to find a quiet time to hear your story. You are not alone.
                  </p>
                </div>
              )}

              {/* Mailto reassurance info */}
              <div className="pt-4 border-t border-[#A6C3B8]/30 space-y-3">
                <p className="font-body text-xs text-[#25323A]/70 text-center">
                  {ctaBlock?.alternativeNote ?? "or email us if that feels easier"}
                </p>
                
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-xs font-semibold text-[#1C4B5A]">
                  <a 
                    href={`mailto:${siteContent.contactEmail}`} 
                    className="inline-flex items-center space-x-1 hover:underline"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>{siteContent.contactEmail}</span>
                  </a>
                  
                  <span className="hidden sm:inline text-[#A6C3B8]">|</span>
                  
                  <a 
                    href={`tel:${siteContent.phone}`} 
                    className="inline-flex items-center space-x-1 hover:underline"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>{siteContent.phone}</span>
                  </a>
                </div>

                <div className="flex items-center justify-center space-x-1.5 text-[11px] text-[#25323A]/60">
                  <Clock className="w-3.5 h-3.5 text-[#A6C3B8]" />
                  <span>Licensed OTs Serving Greater Seattle • Response under 4 hours</span>
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

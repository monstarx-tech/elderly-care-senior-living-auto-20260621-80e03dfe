import React from "react";
import { siteContent } from "../../lib/siteContent";

export function ThreeMomentsJourney() {
  const journey = siteContent.journey;
  const moments = journey?.moments ?? [];

  return (
    <section id="journey-section" className="harbor-horizon py-20 bg-[#F8F5F1] overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-sm uppercase tracking-widest text-[#1C4B5A] font-semibold font-body block mb-2">
            {journey?.subtitle ?? "Understanding your story"}
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-[#25323A] font-light leading-tight mb-4">
            {journey?.title ?? "From Worry to a Calmer Routine"}
          </h2>
          <div className="w-16 h-[2px] bg-[#A6C3B8] mx-auto mb-6" />
          <p className="font-body text-base text-[#25323A]/85 leading-relaxed">
            {journey?.description ?? ""}
          </p>
        </div>

        {/* Narrative Journey Grid Column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {moments.map((moment, index) => (
            <div 
              key={moment.id || index}
              className="group flex flex-col bg-white border border-[#A6C3B8]/20 hover:border-[#1C4B5A]/30 rounded-2xl p-6 md:p-8 transition-all duration-300 hover:shadow-lg relative"
            >
              {/* Step indicator tag */}
              <div className="absolute top-6 right-6 text-sm font-display font-medium text-[#1C4B5A]/50 italic">
                Step 0{index + 1}
              </div>

              {/* Photo Vignette */}
              <div className="relative w-full h-44 rounded-xl overflow-hidden mb-6 bg-[#F8F5F1]">
                <img
                  src={moment.imageSrc}
                  alt={moment.imageAlt}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#25323A]/20 to-transparent" />
              </div>

              {/* Heading */}
              <h3 className="font-display text-2xl text-[#25323A] font-medium mb-3 group-hover:text-[#1C4B5A] transition-colors">
                {moment.title}
              </h3>

              {/* Body narrative text */}
              <p className="font-body text-sm text-[#25323A]/80 leading-relaxed mb-6 flex-grow">
                {moment.story}
              </p>

              {/* Secure anchor statement - What we do here */}
              <div className="pt-4 border-t border-[#A6C3B8]/30 mt-auto">
                <span className="font-body text-[13px] font-semibold text-[#1C4B5A] block leading-snug">
                  {moment.role}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Short human comfort note below */}
        <div className="text-center mt-12">
          <p className="font-body text-xs text-[#25323A]/70 italic">
            "You aren't overreacting. Dementia changes everyday life, but an experienced clinical eye can help you adapt. Let's make home feel comfortable again."
          </p>
        </div>

      </div>
    </section>
  );
}

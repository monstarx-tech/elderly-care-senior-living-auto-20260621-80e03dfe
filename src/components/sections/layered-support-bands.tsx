import React from "react";
import { siteContent } from "../../lib/siteContent";
import { Eye, Compass, Heart } from "lucide-react";

export function LayeredSupportBands() {
  const support = siteContent.support;
  const pillars = support?.pillars ?? [];

  // Map indexes to illustrative clean icons with soft backgrounds
  const getIcon = (index: number) => {
    switch (index) {
      case 0:
        return <Eye className="w-6 h-6 text-[#1C4B5A]" />;
      case 1:
        return <Compass className="w-6 h-6 text-[#1C4B5A]" />;
      case 2:
      default:
        return <Heart className="w-6 h-6 text-[#1C4B5A]" />;
    }
  };

  // Alternating soft backgrounds targeting target palette: warm wood tones, white, sea-glass green
  const getBgClass = (index: number) => {
    switch (index) {
      case 0:
        return "bg-white border-[#A6C3B8]/20";
      case 1:
        return "bg-[#A6C3B8]/10 border-[#1C4B5A]/10";
      case 2:
      default:
        return "bg-[#F8F5F1] border-[#A6C3B8]/20";
    }
  };

  return (
    <section id="services-section" className="harbor-horizon py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        
        {/* Title */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-sm uppercase tracking-widest text-[#1C4B5A] font-semibold font-body block mb-2">
            {support?.subtitle ?? "Three pillars of clinical, compassionate care"}
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-[#25323A] font-light leading-tight mb-4">
            {support?.title ?? "How We Support You at Home"}
          </h2>
          <div className="w-16 h-[2px] bg-[#1C4B5A] mx-auto mb-6" />
          <p className="font-body text-base text-[#25323A]/85 max-w-2xl mx-auto leading-relaxed">
            {support?.description ?? ""}
          </p>
        </div>

        {/* Stacked Layered Bands */}
        <div className="space-y-12">
          {pillars.map((pillar, index) => {
            const isEven = index % 2 === 0;
            return (
              <div 
                key={pillar.id || index}
                className={`border rounded-3xl p-8 lg:p-12 transition-all duration-300 hover:shadow-md ${getBgClass(index)}`}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                  
                  {/* Left Column or Right Column depending on structure (Alternating) */}
                  <div className={`lg:col-span-7 flex flex-col space-y-6 ${!isEven ? "lg:order-2" : ""}`}>
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-sm border border-[#A6C3B8]/30">
                        {getIcon(index)}
                      </div>
                      <h3 className="font-display text-2xl md:text-3xl font-medium text-[#25323A]">
                        {pillar.title}
                      </h3>
                    </div>

                    <p className="font-body text-base text-[#25323A]/90 leading-relaxed">
                      {pillar.description}
                    </p>

                    {/* Bullet elements with soft accent checks */}
                    <ul className="space-y-3 pt-2">
                      {(pillar.bullets ?? []).map((bullet, idx) => (
                        <li key={idx} className="flex items-start">
                          <span className="text-[#1C4B5A] font-bold mr-3 mt-[1px] select-none text-base">•</span>
                          <span className="font-body text-sm text-[#25323A]/80 leading-snug">
                            {bullet}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Contextual image panel overlapping column */}
                  <div className={`lg:col-span-5 ${!isEven ? "lg:order-1" : ""}`}>
                    <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-lg border border-[#A6C3B8]/30 bg-white">
                      <img
                        src={pillar.imageSrc}
                        alt={pillar.imageAlt}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-[#1C4B5A]/5 pointer-events-none" />
                    </div>
                  </div>

                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

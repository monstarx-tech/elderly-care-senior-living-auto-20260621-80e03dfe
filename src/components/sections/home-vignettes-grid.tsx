import React from "react";
import { siteContent } from "../../lib/siteContent";

export function HomeVignettesGrid() {
  const gallery = siteContent.gallery;
  const items = gallery?.items ?? [];

  return (
    <section id="vignettes-section" className="harbor-horizon py-20 bg-[#F8F5F1]">
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        
        {/* Title and Intro Paragraph */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-sm uppercase tracking-widest text-[#1C4B5A] font-semibold font-body block mb-2">
            {gallery?.subtitle ?? "Practical vignettes"}
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-[#25323A] font-light leading-tight mb-4">
            {gallery?.title ?? "Little Changes That Make Home Feel Safe Again"}
          </h2>
          <div className="w-16 h-[2px] bg-[#A6C3B8] mx-auto mb-6" />
          <p className="font-body text-base text-[#25323A]/85 leading-relaxed">
            {gallery?.description ?? ""}
          </p>
        </div>

        {/* 2x3 Grid with soft vignette corners */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {items.map((item, index) => (
            <div 
              key={item.id || index}
              className="bg-white border border-[#A6C3B8]/30 rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 group flex flex-col justify-between"
            >
              {/* Image Frame */}
              <div className="relative overflow-hidden aspect-[4/3] w-full bg-[#25323A]/5">
                <img
                  src={item.imageSrc}
                  alt={item.imageAlt}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                
                {/* Soft Sea-glass Overlay Tint */}
                <div className="absolute inset-0 bg-[#A6C3B8]/10 mix-blend-multiply transition-opacity duration-300 opacity-100 group-hover:opacity-0" />
              </div>

              {/* Caption Tag Strip at Bottom */}
              <div className="bg-white p-4 border-t border-[#A6C3B8]/20 flex-grow flex items-center justify-center">
                <p className="font-body text-sm text-[#25323A] font-medium text-center leading-normal">
                  {item.label}
                </p>
              </div>

            </div>
          ))}
        </div>

        {/* Advisory Bottom Reassurance */}
        <div className="mt-12 text-center bg-white p-6 rounded-2xl border border-[#A6C3B8]/20 max-w-2xl mx-auto">
          <p className="font-body text-xs text-[#25323A]/80 leading-relaxed italic">
            "These tiny shifts in lighting, labeling, and spatial setup reduce the cognitive burden on your parent, helping them self-orient throughout the day without asking where items reside."
          </p>
        </div>

      </div>
    </section>
  );
}

import React from "react";
import { siteContent } from "../../lib/siteContent";
import { Award, ShieldCheck, CheckCircle2 } from "lucide-react";

export function ClinicalTrustStrip() {
  const trust = siteContent.trust;
  const quote = trust?.quote;

  return (
    <section className="harbor-horizon py-16 bg-[#F8F5F1] border-y border-[#A6C3B8]/30">
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        
        {/* Three Column Grid split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Column 1: Clinical Credentials */}
          <div className="lg:col-span-3 space-y-4">
            <div className="flex items-center space-x-2 text-[#1C4B5A]">
              <ShieldCheck className="w-5 h-5 flex-shrink-0" />
              <h4 className="font-body text-xs uppercase tracking-widest font-bold">
                Credentials
              </h4>
            </div>
            
            <ul className="space-y-3">
              {(trust?.credentials ?? []).map((cred, index) => (
                <li key={index} className="flex items-start">
                  <CheckCircle2 className="w-4 h-4 text-[#A6C3B8] mr-2 mt-[2px] flex-shrink-0" />
                  <span className="font-body text-xs text-[#25323A]/85 leading-snug">
                    {cred}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: Affiliations & Associations */}
          <div className="lg:col-span-3 space-y-4">
            <div className="flex items-center space-x-2 text-[#1C4B5A]">
              <Award className="w-5 h-5 flex-shrink-0" />
              <h4 className="font-body text-xs uppercase tracking-widest font-bold">
                Affiliations
              </h4>
            </div>
            
            <ul className="space-y-3">
              {(trust?.affiliations ?? []).map((aff, index) => (
                <li key={index} className="flex items-start">
                  <span className="text-[#A6C3B8] font-bold mr-2 text-xs leading-none select-none">⚓</span>
                  <span className="font-body text-xs text-[#25323A]/85 leading-snug">
                    {aff}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Intimate Caregiver Sentiment Quote */}
          <div className="lg:col-span-6 bg-white p-6 rounded-2xl border border-[#A6C3B8]/30 shadow-sm relative">
            <span className="absolute top-4 right-4 text-4xl font-display text-[#A6C3B8]/30 select-none leading-none">
              ”
            </span>
            
            <p className="font-display text-base text-[#25323A] italic leading-relaxed mb-4">
              {quote?.text ?? ""}
            </p>

            <div className="flex items-center space-x-3 pt-2">
              {quote?.imageSrc && (
                <img
                  src={quote.imageSrc}
                  alt={quote.author}
                  className="w-10 h-10 rounded-full object-cover border border-[#A6C3B8]/40 grayscale"
                  loading="lazy"
                />
              )}
              <div>
                <p className="font-body text-xs font-semibold text-[#1C4B5A] leading-tight">
                  {quote?.author ?? ""}
                </p>
                <p className="font-body text-[10px] text-[#25323A]/60 mt-[2px]">
                  {quote?.relation ?? ""}
                </p>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

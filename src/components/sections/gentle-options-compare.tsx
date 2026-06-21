import React from "react";
import { siteContent } from "../../lib/siteContent";
import { Check, HelpCircle, AlertCircle, Sparkles } from "lucide-react";

export function GentleOptionsCompare() {
  const comparison = siteContent.comparison;
  const rows = comparison?.rows ?? [];

  return (
    <section id="comparison-section" className="harbor-horizon py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        
        {/* Two-Column Intro */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-16">
          <div className="lg:col-span-5">
            <span className="text-sm uppercase tracking-widest text-[#1C4B5A] font-semibold font-body block mb-2">
              {comparison?.subtitle ?? "Understanding your options"}
            </span>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-[#25323A] font-light leading-tight">
              {comparison?.title ?? "Where We Fit in Your Care Plan"}
            </h2>
            <div className="w-16 h-[2px] bg-[#A6C3B8] my-6" />
          </div>
          
          <div className="lg:col-span-7">
            <p className="font-body text-base text-[#25323A]/90 leading-relaxed">
              {comparison?.introText ?? ""}
            </p>
          </div>
        </div>

        {/* Structured Comparison Panel */}
        <div className="bg-[#F8F5F1] rounded-3xl p-6 md:p-8 lg:p-10 border border-[#A6C3B8]/30">
          
          {/* Main Grid table wrapper */}
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[700px]">
              <thead>
                <tr className="border-b border-[#A6C3B8]/30">
                  <th className="py-4 pr-4 w-1/4 font-body text-xs uppercase tracking-widest text-[#25323A]/65">
                    Care Perspective
                  </th>
                  <th className="py-4 px-4 w-1/4 font-display text-lg font-semibold text-[#25323A]/80">
                    <span className="inline-flex items-center space-x-1">
                      <AlertCircle className="w-4 h-4 text-orange-500/70" />
                      <span>On Your Own</span>
                    </span>
                  </th>
                  <th className="py-4 px-4 w-1/4 font-display text-lg font-semibold text-[#25323A]/80">
                    <span className="inline-flex items-center space-x-1">
                      <HelpCircle className="w-4 h-4 text-[#1C4B5A]/60" />
                      <span>Traditional Home Care</span>
                    </span>
                  </th>
                  <th className="py-4 pl-4 w-1/4 font-display text-xl font-bold text-[#1C4B5A]">
                    <span className="inline-flex items-center space-x-2 bg-[#A6C3B8]/20 px-3 py-1 rounded-full">
                      <Sparkles className="w-4 h-4 text-[#1C4B5A]" />
                      <span>Harborlight Home</span>
                    </span>
                  </th>
                </tr>
              </thead>
              
              <tbody className="divide-y divide-[#A6C3B8]/20">
                {rows.map((row, index) => (
                  <tr key={index} className="hover:bg-white/40 transition-colors duration-150">
                    {/* Perspective Label */}
                    <td className="py-6 pr-4 font-body text-sm font-semibold text-[#25323A]">
                      {row.label}
                    </td>
                    
                    {/* On Your Own */}
                    <td className="py-6 px-4 font-body text-sm text-[#25323A]/75 align-top">
                      {row.onYourOwn}
                    </td>
                    
                    {/* Traditional Home care */}
                    <td className="py-6 px-4 font-body text-sm text-[#25323A]/75 align-top">
                      {row.traditionalCare}
                    </td>
                    
                    {/* Harborlight */}
                    <td className="py-6 pl-4 font-body text-sm font-medium text-[#1C4B5A] align-top bg-[#A6C3B8]/5">
                      <div className="flex items-start">
                        <Check className="w-4 h-4 text-[#1C4B5A] mr-2 mt-[2px] flex-shrink-0" />
                        <span>{row.harborlight}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Table summary warning note */}
          <div className="mt-8 pt-6 border-t border-[#A6C3B8]/30 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="font-body text-xs text-[#25323A]/70 italic leading-relaxed text-center sm:text-left">
              {comparison?.summaryNote ?? ""}
            </p>
            
            <a 
              href="#contact-section"
              className="font-body text-xs font-semibold text-[#1C4B5A] hover:underline underline-offset-4 flexItems-center whitespace-nowrap"
            >
              Ask about clinical coordination →
            </a>
          </div>

        </div>

      </div>
    </section>
  );
}

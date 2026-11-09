"use client";

import React, { useState } from "react";
import { Check, Sparkles, MessageCircle, ArrowRight, Info } from "lucide-react";
import { pricingCategories, PricingCategory, PricingPlan } from "@/data/pricingData";

interface PricingSectionProps {
  initialCategoryId?: string;
  showTabs?: boolean;
}

export default function PricingSection({
  initialCategoryId = "property-production",
  showTabs = true,
}: PricingSectionProps) {
  const [activeCategoryId, setActiveCategoryId] = useState(initialCategoryId);

  const activeCategory: PricingCategory =
    pricingCategories.find((c) => c.id === activeCategoryId) || pricingCategories[0];

  const createWhatsAppLink = (categoryTitle: string, plan: PricingPlan) => {
    const text = encodeURIComponent(
      `Hello KODE Productions! I am interested in the *${plan.name} Package* (${plan.price}) for *${categoryTitle}*. Could you provide more details?`
    );
    return `https://wa.me/919746304568?text=${text}`;
  };

  return (
    <div className="w-full space-y-12">
      {/* Category Tabs */}
      {showTabs && (
        <div className="flex items-center justify-start sm:justify-center overflow-x-auto pb-4 no-scrollbar">
          <div className="flex items-center space-x-2 p-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] backdrop-blur-md">
            {pricingCategories.map((cat) => {
              const isActive = cat.id === activeCategoryId;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategoryId(cat.id)}
                  className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
                    isActive
                      ? "bg-[#703fed] text-white shadow-[0_0_20px_rgba(112,63,237,0.5)]"
                      : "text-zinc-400 hover:text-white hover:bg-white/[0.05]"
                  }`}
                >
                  {cat.title}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Category Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-xs uppercase tracking-widest text-[#703fed] font-mono font-semibold">
          {activeCategory.subtitle}
        </span>
        <h3 className="text-2xl sm:text-3xl font-bold text-white font-heading">
          {activeCategory.title} Packages
        </h3>
        <p className="text-sm text-zinc-400 leading-relaxed">
          {activeCategory.description}
        </p>
      </div>

      {/* Three-Column Pricing Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 items-stretch">
        {activeCategory.plans.map((plan) => {
          const isPopular = plan.popular;
          return (
            <div
              key={plan.id}
              className={`relative flex flex-col justify-between rounded-3xl p-6 sm:p-8 transition-all duration-300 ${
                isPopular
                  ? "bg-gradient-to-b from-[#1b1738] to-[#121224] border-2 border-[#703fed] shadow-[0_0_50px_rgba(112,63,237,0.25)] lg:-translate-y-2"
                  : "bg-[#0f0f1c]/80 backdrop-blur-md border border-white/[0.08] hover:border-white/[0.2]"
              }`}
            >
              {isPopular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-[#703fed] text-white text-[11px] font-bold uppercase tracking-wider shadow-[0_0_15px_rgba(112,63,237,0.6)] flex items-center">
                  <Sparkles className="w-3 h-3 mr-1" />
                  Most Popular & Recommended
                </div>
              )}

              <div>
                {/* Header */}
                <div className="space-y-2 border-b border-white/[0.08] pb-6">
                  <div className="flex items-center justify-between">
                    <h4 className="text-lg font-bold text-white tracking-wide font-heading">
                      {plan.name}
                    </h4>
                    {plan.travelNote && (
                      <span className="text-[11px] font-mono text-[#bfaeff] bg-[#703fed]/15 px-2.5 py-1 rounded-full border border-[#703fed]/30">
                        {plan.travelNote}
                      </span>
                    )}
                  </div>

                  <div className="pt-2">
                    <div className="flex items-baseline space-x-1">
                      <span className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                        {plan.price}
                      </span>
                    </div>
                    {plan.period && (
                      <p className="text-xs text-zinc-400 mt-1">{plan.period}</p>
                    )}
                  </div>

                  {plan.highlightNote && (
                    <p className="text-xs text-zinc-300 italic pt-1">
                      {plan.highlightNote}
                    </p>
                  )}
                </div>

                {/* Services Tags */}
                {plan.servicesIncluded && plan.servicesIncluded.length > 0 && (
                  <div className="py-4 border-b border-white/[0.08]">
                    <p className="text-[11px] uppercase tracking-wider text-zinc-500 font-mono mb-2">
                      Services Covered
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {plan.servicesIncluded.map((srv) => (
                        <span
                          key={srv}
                          className="text-[11px] px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/[0.06] text-zinc-300 font-medium"
                        >
                          {srv}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Deliverables List */}
                <div className="py-6 space-y-3">
                  <p className="text-xs uppercase tracking-wider text-[#703fed] font-mono font-bold">
                    What You Get
                  </p>
                  <ul className="space-y-2.5">
                    {plan.deliverables.map((item, idx) => (
                      <li key={idx} className="flex items-start text-xs sm:text-sm text-zinc-300">
                        <Check className="w-4 h-4 text-[#703fed] shrink-0 mr-2.5 mt-0.5" />
                        <span className="leading-snug">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Terms & Action Buttons */}
              <div className="pt-6 border-t border-white/[0.08] space-y-4">
                {plan.terms && plan.terms.length > 0 && (
                  <div className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.05] space-y-1">
                    <div className="flex items-center text-[11px] font-mono text-zinc-400">
                      <Info className="w-3 h-3 mr-1 text-[#703fed]" />
                      Package Terms
                    </div>
                    {plan.terms.map((t, idx) => (
                      <p key={idx} className="text-[11px] text-zinc-400 leading-tight">
                        • {t}
                      </p>
                    ))}
                  </div>
                )}

                <div className="space-y-2">
                  <a
                    href={`/contact?service=${encodeURIComponent(
                      activeCategory.title
                    )}&package=${encodeURIComponent(plan.name)}`}
                    className={`w-full py-3.5 px-4 rounded-full font-semibold text-xs sm:text-sm flex items-center justify-center transition-all ${
                      isPopular
                        ? "bg-[#703fed] hover:bg-[#8352ff] text-white shadow-[0_0_20px_rgba(112,63,237,0.5)]"
                        : "bg-white/[0.08] hover:bg-white/[0.15] text-white border border-white/[0.1]"
                    }`}
                  >
                    <span>Enquire for {plan.name}</span>
                    <ArrowRight className="w-4 h-4 ml-1.5" />
                  </a>

                  <a
                    href={createWhatsAppLink(activeCategory.title, plan)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2.5 px-4 rounded-full text-zinc-400 hover:text-white hover:bg-white/[0.04] text-xs font-medium flex items-center justify-center transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5 mr-1.5 text-emerald-400" />
                    Quick WhatsApp Enquiry
                  </a>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* General Terms Footer Note */}
      {activeCategory.generalTerms && activeCategory.generalTerms.length > 0 && (
        <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/[0.06] max-w-4xl mx-auto">
          <p className="text-xs uppercase tracking-wider text-zinc-400 font-mono font-semibold mb-2">
            Important Terms & Additional Conditions
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-zinc-400">
            {activeCategory.generalTerms.map((term, idx) => (
              <li key={idx} className="flex items-start">
                <span className="text-[#703fed] mr-2">•</span>
                <span>{term}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}


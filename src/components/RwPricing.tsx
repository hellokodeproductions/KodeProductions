"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Check, Sparkles, ArrowUpRight } from "lucide-react";
import PingButton from "./PingButton";

interface RwPricingProps {
  eyebrow?: string;
  heading?: string;
  intro?: string;
}

export default function RwPricing({
  eyebrow = "(05) PRICING & PACKAGES",
  heading = "Simple Monthly|*Retainers*.",
  intro = "No hidden agency fees. No markups on ad spend. Just high-return production and growth retainers designed to scale your hospitality bookings month after month.",
}: RwPricingProps) {
  const [billingQuarterly, setBillingQuarterly] = useState(false);

  const plans = [
    {
      num: "01",
      name: "Boutique & Cafe Stays",
      tagline: "Essential content & local visibility.",
      monthlyPrice: "₹45,000",
      quarterlyPrice: "₹38,250",
      featured: false,
      features: [
        "Monthly 4K Photo Shoot (40+ Edited Images)",
        "4 High-Impact Instagram Reels / Shorts",
        "Social Media Grid Curation & Management",
        "Google Business Profile Optimization",
        "Monthly Performance & Reach Report",
        "Direct WhatsApp Support Desk",
      ],
      cta: "Select Boutique Tier",
    },
    {
      num: "02",
      name: "Resort Growth Engine",
      tagline: "Full production + high-intent paid funnels.",
      monthlyPrice: "₹95,000",
      quarterlyPrice: "₹80,750",
      featured: true,
      features: [
        "Comprehensive 4K Villa & Architecture Shoot",
        "Licensed 4K Drone Aerial Survey & Cinematography",
        "8 Cinematic Viral Reels & Storytelling Clips",
        "Meta & Google Paid Ad Funnel Execution",
        "Direct Booking WhatsApp & Web Optimization",
        "Weekly Strategy Call & Live Telemetry Dashboard",
        "OTA Commission Recovery System",
      ],
      cta: "Launch Growth Engine",
    },
    {
      num: "03",
      name: "Estate & Multi-Property",
      tagline: "Full-stack enterprise hospitality growth.",
      monthlyPrice: "₹1,65,000",
      quarterlyPrice: "₹1,40,250",
      featured: false,
      features: [
        "Multi-Location Cinema Crew & 4K Drone Fleet",
        "16+ Monthly Cinematic Reels & Brand Films",
        "Omnichannel Paid Ads (Meta, Google & YouTube)",
        "Custom Direct Booking Landing Pages & CRM",
        "Influencer & Creator Collaboration Curation",
        "Dedicated Creative Director & Account Manager",
        "24/7 Priority Emergency Coverage",
      ],
      cta: "Scale Multi-Property",
    },
  ];

  const parts = heading.split("|");

  return (
    <section id="pricing" className="rwpr relative bg-[#07070d] py-28 sm:py-36 border-t border-white/[0.06] overflow-hidden">
      {/* Background ambient radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[550px] bg-[#703fed]/15 blur-[180px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-16">
        {/* Top Header & Billing Toggle */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="space-y-4 max-w-2xl">
            <span className="inline-flex items-center space-x-2 text-xs font-mono font-bold tracking-[0.2em] text-[#bfaeff] uppercase bg-white/[0.06] px-3 py-1 rounded-full border border-white/10">
              <span className="w-1.5 h-1.5 rounded-full bg-[#8c5ff8] animate-ping" />
              <span>{eyebrow}</span>
            </span>

            <h2 className="text-4xl sm:text-6xl md:text-7xl font-black font-heading tracking-tight text-white leading-[0.98]">
              {parts.map((p, i) => {
                if (p.includes("*")) {
                  const segments = p.split(/(\*[^*]+\*)/g);
                  return (
                    <React.Fragment key={i}>
                      {segments.map((seg, si) => {
                        if (seg.startsWith("*") && seg.endsWith("*")) {
                          const word = seg.slice(1, -1);
                          return (
                            <span
                              key={si}
                              className="inline-block bg-gradient-to-r from-[#703fed] to-[#8c5ff8] text-white font-black px-3 py-0.5 rounded-[0.2em] ml-1 leading-none shadow-[0_0_20px_rgba(112,63,237,0.45)]"
                            >
                              {word}
                            </span>
                          );
                        }
                        return seg;
                      })}
                      {i < parts.length - 1 && <br />}
                    </React.Fragment>
                  );
                }
                return (
                  <React.Fragment key={i}>
                    {p}
                    {i < parts.length - 1 && <br />}
                  </React.Fragment>
                );
              })}
            </h2>

            <p className="text-base sm:text-lg text-zinc-300 leading-relaxed font-sans">
              {intro}
            </p>
          </div>

          {/* Billing Switcher Toggle (Reachwise Style) */}
          <div className="self-start md:self-end">
            <div className="relative inline-flex items-center p-1.5 rounded-full bg-white/[0.06] border border-white/[0.12] backdrop-blur-md">
              <button
                type="button"
                onClick={() => setBillingQuarterly(false)}
                className={`min-h-[42px] px-4 sm:px-5 py-2.5 rounded-full text-xs font-mono font-bold uppercase tracking-wider transition-all duration-300 ${
                  !billingQuarterly
                    ? "bg-[#703fed] text-white shadow-[0_0_15px_rgba(112,63,237,0.5)]"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                Monthly
              </button>

              <button
                type="button"
                onClick={() => setBillingQuarterly(true)}
                className={`min-h-[42px] flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-full text-xs font-mono font-bold uppercase tracking-wider transition-all duration-300 ${
                  billingQuarterly
                    ? "bg-[#703fed] text-white shadow-[0_0_15px_rgba(112,63,237,0.5)]"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                <span>Quarterly</span>
                <span className="px-2 py-0.5 rounded-full bg-[#ff3e88] text-white text-[10px] font-bold">
                  Save 15%
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* 3 Tiered Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 xl:gap-8 items-stretch">
          {plans.map((plan) => {
            const isFeatured = plan.featured;
            const price = billingQuarterly ? plan.quarterlyPrice : plan.monthlyPrice;

            return (
              <div
                key={plan.num}
                className={`relative rounded-[28px] sm:rounded-[32px] p-6 sm:p-8 xl:p-10 flex flex-col justify-between space-y-8 transition-all duration-500 ${
                  isFeatured
                    ? "bg-gradient-to-b from-[#181133] via-[#100b24] to-[#07070d] border-2 border-[#703fed] shadow-[0_25px_70px_rgba(112,63,237,0.25)] lg:scale-[1.02] z-10"
                    : "bg-[#0b0a16] border border-white/[0.08] hover:border-white/20 shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
                }`}
              >
                {/* Featured Badge */}
                {isFeatured && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-[#703fed] to-[#8c5ff8] text-white text-xs font-mono font-black uppercase tracking-wider shadow-[0_0_20px_rgba(112,63,237,0.6)] flex items-center gap-1.5 border border-white/20 whitespace-nowrap">
                    <Sparkles className="w-3.5 h-3.5 shrink-0" />
                    <span>Most Popular</span>
                  </div>
                )}

                <div className="space-y-6">
                  {/* Top Header */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-sm font-bold text-white/30">
                      {plan.num}
                    </span>
                    <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-400 bg-white/[0.04] px-3 py-1 rounded-full border border-white/[0.06]">
                      {billingQuarterly ? "Billed Quarterly" : "Billed Monthly"}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-2xl font-black font-heading text-white">
                      {plan.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-zinc-400 font-sans">
                      {plan.tagline}
                    </p>
                  </div>

                  {/* Price */}
                  <div className="pt-2 flex flex-wrap items-baseline gap-2">
                    <span className="text-3xl sm:text-4xl xl:text-5xl font-black font-heading text-white tracking-tight">
                      {price}
                    </span>
                    <span className="text-xs font-mono text-zinc-500 uppercase">
                      / month
                    </span>
                  </div>

                  {/* Checklist */}
                  <div className="pt-4 border-t border-white/[0.08] space-y-3">
                    <span className="text-xs font-mono text-zinc-500 uppercase tracking-wider font-bold">
                      What&apos;s Included:
                    </span>
                    <ul className="space-y-2.5">
                      {plan.features.map((feat, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-300 font-sans">
                          <Check className="w-4 h-4 text-[#8c5ff8] shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Card CTA */}
                <div className="pt-6 border-t border-white/[0.08]">
                  <Link
                    href={`/contact?package=${encodeURIComponent(plan.name)}`}
                    className={`w-full py-4 rounded-full font-mono text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all duration-300 ${
                      isFeatured
                        ? "bg-[#703fed] hover:bg-[#8352ff] text-white shadow-[0_0_25px_rgba(112,63,237,0.5)]"
                        : "bg-white/[0.06] hover:bg-white/[0.12] text-white border border-white/10"
                    }`}
                  >
                    <span>{plan.cta}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

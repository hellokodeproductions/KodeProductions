"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronDown, ArrowUpRight } from "lucide-react";

interface FaqItem {
  q: string;
  a: string;
}

interface RwFaqProps {
  eyebrow?: string;
  heading?: string;
  items?: FaqItem[];
}

export default function RwFaq({
  eyebrow = "(09) FAQ",
  heading = "Questions|& *answers*.",
  items,
}: RwFaqProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const defaultFaqs: FaqItem[] = [
    {
      q: "How long does a resort production shoot take from start to delivery?",
      a: "A standard resort production takes 2–3 on-location shoot days to capture golden hour, twilight villa lighting, pool ambiance, and licensed 4K aerial drone surveys. Final edited photos and color-graded reels are delivered within 7–10 business days.",
    },
    {
      q: "Do you handle drone permissions and aerial licensing in Wayanad?",
      a: "Yes. All our drone pilots are DGCA-certified and operate licensed commercial 4K drones. We coordinate local permissions and terrain clearance across Wayanad, Munnar, Varkala, and South India to ensure 100% compliant shoots.",
    },
    {
      q: "How does KODE help us reduce reliance on OTAs (MakeMyTrip, Booking.com)?",
      a: "OTAs deduct 18–25% commission fees from every single booking. We build high-converting direct booking funnels via targeted Meta ads, automated WhatsApp concierge workflows, and custom fast-loading landing pages that drive travelers to book directly with your front desk.",
    },
    {
      q: "What camera gear and production standards do you shoot with?",
      a: "We shoot on cinema-grade full-frame Sony FX series cameras with G-Master prime lenses, DJI Ronin gimbals, licensed 4K/60fps HDR drones, and studio sound equipment. All footage is delivered in 4K 10-bit log with custom color grading.",
    },
    {
      q: "Can KODE handle our paid ads budget and Meta ad accounts?",
      a: "Yes. Under our Resort Growth Engine and Multi-Property retainers, we manage end-to-end paid campaign setup, audience retargeting, creative A/B testing, and weekly budget optimization with zero markup on your ad spend.",
    },
    {
      q: "Who owns the copyright and raw 4K footage after the project?",
      a: "You do. Upon project completion and final invoice settlement, all commercial rights to the edited photographs, video reels, and aerial footage belong 100% to your resort for unlimited perpetual use across all marketing channels.",
    },
  ];

  const faqs = items && items.length > 0 ? items : defaultFaqs;

  const parts = heading.split("|");

  return (
    <section id="faq" className="rwfq relative bg-[#ececeb] text-[#0d0e10] py-28 sm:py-36 border-t border-black/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Sticky Header & Direct Support Card */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-8">
            <div className="space-y-4">
              <span className="inline-flex items-center space-x-2 text-xs font-mono font-bold tracking-[0.2em] text-[#0d0e10] uppercase bg-black/[0.05] px-3.5 py-1.5 rounded-full border border-black/10">
                <span className="w-1.5 h-1.5 rounded-full bg-[#703fed] animate-ping" />
                <span>{eyebrow}</span>
              </span>

              <h2 className="text-4xl sm:text-6xl font-black font-heading tracking-tight text-[#0d0e10] leading-[0.98]">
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
                                className="inline-block bg-gradient-to-r from-[#703fed] to-[#8c5ff8] text-white font-black px-3 py-0.5 rounded-[0.2em] mx-1 leading-none shadow-[0_0_20px_rgba(112,63,237,0.4)]"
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

              <p className="text-base text-[#4a4a52] leading-relaxed font-sans pt-2">
                Have questions about shoot dates, customized packages, or commercial licensing? We&apos;re here to clarify.
              </p>
            </div>

            {/* Direct Consultation Sticky Card (Framer Dark Inset Card) */}
            <div className="rounded-[28px] bg-[#16161b] text-white p-8 shadow-[0_25px_60px_rgba(0,0,0,0.3)] space-y-6 border border-black/20">
              <div className="flex items-center gap-2.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#8c5ff8] animate-ping" />
                <span className="text-xs font-mono uppercase tracking-[0.16em] text-[#bfaeff] font-bold">
                  DIRECT CONSULTATION
                </span>
              </div>

              <div className="space-y-2">
                <h3 className="text-xl sm:text-2xl font-bold font-heading text-white">
                  Ask us on a free 30-minute call.
                </h3>
                <p className="text-xs sm:text-sm text-zinc-400 font-sans leading-relaxed">
                  Book a zero-pressure discovery call to evaluate your resort&apos;s current visual footprint and identify high-margin booking opportunities.
                </p>
              </div>

              <div className="pt-2">
                <Link
                  href="/contact"
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-[#703fed] hover:bg-[#8352ff] text-white font-mono text-xs font-bold uppercase tracking-wider transition-all duration-300 shadow-[0_0_20px_rgba(112,63,237,0.4)]"
                >
                  <span>Book Strategy Call</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="pt-4 border-t border-white/[0.08] text-xs font-mono text-zinc-400 space-y-1">
                <div>Email: <a href="mailto:hello@kodeproductions.in" className="text-white hover:underline">hello@kodeproductions.in</a></div>
                <div className="text-zinc-500">Fast response: within 2 hours</div>
              </div>
            </div>
          </div>

          {/* Right Column: FAQ Accordion List */}
          <div className="lg:col-span-7 space-y-4">
            {faqs.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={idx}
                  className={`rounded-2xl transition-all duration-300 border ${
                    isOpen
                      ? "bg-white border-black/20 shadow-[0_10px_30px_rgba(0,0,0,0.06)]"
                      : "bg-black/[0.02] border-black/5 hover:bg-black/[0.04]"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full p-6 text-left flex items-start justify-between gap-4"
                  >
                    <span className="text-base sm:text-lg font-bold font-heading text-[#0d0e10]">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 shrink-0 transition-transform duration-300 mt-1 ${
                        isOpen ? "rotate-180 text-[#0d0e10]" : "text-black/30"
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-6 pt-2 border-t border-black/5 animate-fadeIn">
                      <p className="text-sm sm:text-base text-[#4a4a52] leading-relaxed font-sans">
                        {faq.a}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

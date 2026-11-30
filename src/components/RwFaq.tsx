"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronDown, MessageSquare, Phone, ArrowUpRight, HelpCircle } from "lucide-react";

interface RwFaqProps {
  eyebrow?: string;
  heading?: string;
}

export default function RwFaq({
  eyebrow = "(06) FREQUENTLY ASKED",
  heading = "Everything You|*Need to Know*.",
}: RwFaqProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: "How long does a resort production shoot take from start to final delivery?",
      a: "A typical resort production takes 2–3 shoot days on location to capture golden hour, twilight villa lighting, pool ambiance, and aerial drone coverage. First-cut cinematic reels and color-graded stills are delivered within 7–10 business days.",
    },
    {
      q: "Do you handle drone permissions and aerial licensing in Wayanad & Kerala?",
      a: "Yes. All our drone pilots are DGCA-certified and operate licensed commercial 4K drones. We coordinate local permissions and terrain clearance across Wayanad, Munnar, Varkala, and South India to ensure 100% compliant shoots.",
    },
    {
      q: "How does KODE help us reduce reliance on OTAs (MakeMyTrip, Booking.com)?",
      a: "OTAs take 18–25% of your gross booking value on every stay. We build high-converting direct booking funnels via targeted Meta ads, automated WhatsApp concierge workflows, and custom fast-loading landing pages that drive travelers to book directly with your front desk.",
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

  const parts = heading.split("|");

  return (
    <section id="faq" className="rwfq relative bg-[#07070d] py-28 sm:py-36 border-t border-white/[0.06] overflow-hidden">
      {/* Background ambient radial glow */}
      <div className="absolute top-1/3 left-1/3 w-[600px] h-[500px] bg-[#703fed]/8 blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Sticky Header & Direct Support Card */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-8">
            <div className="space-y-4">
              <span className="inline-flex items-center space-x-2 text-xs font-mono font-bold tracking-[0.2em] text-[#d4ff3a] uppercase bg-[#d4ff3a]/10 px-3 py-1 rounded-full border border-[#d4ff3a]/20">
                <span className="w-1.5 h-1.5 rounded-full bg-[#d4ff3a] animate-ping" />
                <span>{eyebrow}</span>
              </span>

              <h2 className="text-4xl sm:text-5xl font-black font-heading tracking-tight text-white leading-[1.04]">
                {parts.map((p, i) => {
                  if (p.includes("*")) {
                    const [before, midAndAfter] = p.split("*");
                    const [highlighted, after] = midAndAfter.split("*");
                    return (
                      <React.Fragment key={i}>
                        {before}
                        <span className="relative inline-block text-[#d4ff3a] italic font-black px-1 mx-1">
                          <span className="relative z-10">{highlighted}</span>
                          <span className="absolute inset-0 bg-[#d4ff3a]/15 rounded-md -rotate-1" />
                        </span>
                        {after}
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

              <p className="text-base text-zinc-300 leading-relaxed font-sans pt-2">
                Have a specific question about dates, custom packages, or commercial licensing? We&apos;re here to help.
              </p>
            </div>

            {/* Direct Consultation Sticky Card */}
            <div className="rounded-[28px] bg-gradient-to-b from-[#121026] to-[#090816] border border-white/[0.1] p-8 shadow-[0_20px_50px_rgba(0,0,0,0.6)] space-y-6">
              <div className="flex items-center gap-2.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#d4ff3a] animate-ping" />
                <span className="text-xs font-mono uppercase tracking-[0.16em] text-[#d4ff3a] font-bold">
                  DIRECT CONSULTATION
                </span>
              </div>

              <div className="space-y-2">
                <h3 className="text-xl font-bold font-heading text-white">
                  Talk directly with our Creative Director.
                </h3>
                <p className="text-xs sm:text-sm text-zinc-400 font-sans leading-relaxed">
                  Book a free 20-minute discovery call to evaluate your resort&apos;s current marketing and identify direct booking opportunities.
                </p>
              </div>

              <div className="pt-2">
                <Link
                  href="/contact"
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-[#d4ff3a] hover:bg-[#c2ed2f] text-black font-mono text-xs font-bold uppercase tracking-wider transition-all duration-300 shadow-[0_0_20px_rgba(212,255,58,0.35)]"
                >
                  <span>Book 20-Min Discovery</span>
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
                      ? "bg-[#111022] border-[#d4ff3a]/40 shadow-[0_10px_30px_rgba(0,0,0,0.4)]"
                      : "bg-white/[0.02] border-white/[0.06] hover:bg-white/[0.04]"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full p-6 text-left flex items-start justify-between gap-4"
                  >
                    <span className={`text-base sm:text-lg font-bold font-heading transition-colors ${
                      isOpen ? "text-[#d4ff3a]" : "text-white"
                    }`}>
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 shrink-0 transition-transform duration-300 mt-1 ${
                        isOpen ? "rotate-180 text-[#d4ff3a]" : "text-zinc-500"
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-6 pt-2 border-t border-white/[0.06] animate-fadeIn">
                      <p className="text-sm sm:text-base text-zinc-300 leading-relaxed font-sans">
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

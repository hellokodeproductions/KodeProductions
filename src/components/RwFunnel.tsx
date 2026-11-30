"use client";

import React, { useState, useEffect, useRef } from "react";
import { ArrowUpRight, CheckCircle2, ChevronRight, Eye, MessageCircle, CalendarCheck, Sparkles, Zap } from "lucide-react";

interface RwFunnelProps {
  eyebrow?: string;
  heading?: string;
  intro?: string;
}

export default function RwFunnel({
  eyebrow = "(03) HOW WE WORK",
  heading = "From Attention|to *Confirmed Guests*.",
  intro = "Most creative agencies stop when the video renders. KODE builds the entire acquisition funnel: from the first 3 seconds of a 4K drone reel to the final direct payment in your property's bank account.",
}: RwFunnelProps) {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      num: "01",
      title: "Attention & Cinematic Reach",
      time: "Days 1–7",
      desc: "Licensed 4K drone cinematography, architectural photography, and emotional reels deployed across Instagram and YouTube.",
      metric: "1.4M+ Impressions",
      rate: "Top 5% Engagement",
      icon: Eye,
      detail: "Cinematic drone angles and sensory luxury capture travelers who are daydreaming about their next holiday.",
    },
    {
      num: "02",
      title: "High-Intent Lead Filtration",
      time: "Days 8–14",
      desc: "Precision paid campaigns target affluent travelers searching for weekend getaways, pool villas, and boutique dining.",
      metric: "4.8% Click-Through",
      rate: "₹4.20 Cost Per Click",
      icon: Zap,
      detail: "We filter out casual swipers and direct high-intent decision-makers to your property's booking channels.",
    },
    {
      num: "03",
      title: "Frictionless Direct Inquiry",
      time: "Days 15–21",
      desc: "Custom WhatsApp automation and fast mobile landing pages handle inquiries instantly with zero delay.",
      metric: "180+ Monthly Inquiries",
      rate: "78% Response in <2m",
      icon: MessageCircle,
      detail: "Travelers chat directly with your reservation desk, receive villa brochures, and check live availability.",
    },
    {
      num: "04",
      title: "Direct Booking & Zero Commission",
      time: "Ongoing",
      desc: "The guest reserves directly with you. You save 18–25% commission fees that would otherwise go to MakeMyTrip, Agoda, or Booking.com.",
      metric: "₹48k Avg Direct Ticket",
      rate: "0% OTA Cut Saved",
      icon: CalendarCheck,
      detail: "Over a 12-month period, recovering direct bookings adds ₹15L–₹60L in pure retained profit to your property.",
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % steps.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [steps.length]);

  const parts = heading.split("|");

  return (
    <section id="funnel" className="rwfn relative bg-[#07070d] py-28 sm:py-36 border-t border-white/[0.06] overflow-hidden">
      {/* Background ambient radial glow */}
      <div className="absolute top-1/3 left-1/4 w-[600px] h-[600px] bg-[#703fed]/10 blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Heading, Intro & Steps List */}
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-4">
              <span className="inline-flex items-center space-x-2 text-xs font-mono font-bold tracking-[0.2em] text-[#d4ff3a] uppercase bg-[#d4ff3a]/10 px-3 py-1 rounded-full border border-[#d4ff3a]/20">
                <span className="w-1.5 h-1.5 rounded-full bg-[#d4ff3a] animate-ping" />
                <span>{eyebrow}</span>
              </span>

              <h2 className="text-4xl sm:text-5xl md:text-6xl font-black font-heading tracking-tight text-white leading-[1.04]">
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

              <p className="text-base sm:text-lg text-zinc-300 leading-relaxed max-w-xl font-sans pt-2">
                {intro}
              </p>
            </div>

            {/* Interactive Step Accordion */}
            <div className="space-y-3 pt-4">
              {steps.map((s, idx) => {
                const isActive = activeStep === idx;
                const Icon = s.icon;
                return (
                  <div
                    key={s.num}
                    onClick={() => setActiveStep(idx)}
                    className={`cursor-pointer rounded-2xl p-5 sm:p-6 transition-all duration-400 border ${
                      isActive
                        ? "bg-[#121024] border-[#d4ff3a]/50 shadow-[0_10px_30px_rgba(212,255,58,0.08)]"
                        : "bg-white/[0.02] border-white/[0.06] hover:bg-white/[0.04] hover:border-white/10"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <span
                          className={`font-mono text-sm font-bold px-2.5 py-1 rounded-md transition-colors ${
                            isActive
                              ? "bg-[#d4ff3a] text-[#07070d]"
                              : "bg-white/[0.05] text-zinc-400"
                          }`}
                        >
                          {s.num}
                        </span>
                        <div>
                          <h3 className={`text-base sm:text-lg font-bold font-heading transition-colors ${
                            isActive ? "text-white" : "text-zinc-300"
                          }`}>
                            {s.title}
                          </h3>
                          <span className="text-xs font-mono text-zinc-500">{s.time}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className={`text-xs font-mono font-bold hidden sm:inline-block ${
                          isActive ? "text-[#d4ff3a]" : "text-zinc-500"
                        }`}>
                          {s.metric}
                        </span>
                        <ChevronRight
                          className={`w-4 h-4 transition-transform duration-300 ${
                            isActive ? "rotate-90 text-[#d4ff3a]" : "text-zinc-600"
                          }`}
                        />
                      </div>
                    </div>

                    {isActive && (
                      <div className="mt-4 pt-4 border-t border-white/[0.08] space-y-3 animate-fadeIn">
                        <p className="text-sm text-zinc-300 leading-relaxed font-sans">
                          {s.desc}
                        </p>
                        <div className="flex items-center justify-between text-xs font-mono pt-1">
                          <span className="text-zinc-400">{s.detail}</span>
                          <span className="px-2.5 py-0.5 rounded-full bg-[#ff3e88]/15 text-[#ff8ab5] border border-[#ff3e88]/30 font-bold">
                            {s.rate}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Visual Interactive Funnel Stage */}
          <div className="lg:col-span-6 lg:sticky lg:top-28">
            <div className="rounded-[32px] bg-gradient-to-b from-[#131128] to-[#0a0a14] border border-white/[0.1] p-8 sm:p-10 shadow-[0_30px_70px_rgba(0,0,0,0.7)] relative overflow-hidden space-y-8">
              {/* Funnel Stage Header */}
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-6">
                <div className="flex items-center gap-3">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#ff3e88] animate-ping" />
                  <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#ff8ab5] font-bold">
                    LIVE CONVERSION FLOW
                  </span>
                </div>
                <span className="text-xs font-mono text-zinc-400">
                  Step {activeStep + 1} of 4
                </span>
              </div>

              {/* Graphical Tapering Funnel Bands */}
              <div className="space-y-4">
                {steps.map((st, i) => {
                  const isCurrent = activeStep === i;
                  const isPast = activeStep > i;
                  const widths = ["100%", "82%", "64%", "48%"];
                  const width = widths[i];

                  return (
                    <div
                      key={st.num}
                      onClick={() => setActiveStep(i)}
                      className="cursor-pointer transition-all duration-500 mx-auto"
                      style={{ width }}
                    >
                      <div
                        className={`rounded-2xl p-4 transition-all duration-500 border flex items-center justify-between ${
                          isCurrent
                            ? "bg-gradient-to-r from-[#d4ff3a]/20 via-[#d4ff3a]/10 to-transparent border-[#d4ff3a] shadow-[0_0_25px_rgba(212,255,58,0.25)]"
                            : isPast
                            ? "bg-white/[0.04] border-white/10 opacity-70"
                            : "bg-white/[0.02] border-white/[0.06] opacity-40 hover:opacity-70"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <span
                            className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-mono font-bold ${
                              isCurrent
                                ? "bg-[#d4ff3a] text-black"
                                : isPast
                                ? "bg-white/20 text-white"
                                : "bg-white/5 text-zinc-500"
                            }`}
                          >
                            {st.num}
                          </span>
                          <span className={`text-xs sm:text-sm font-bold font-heading ${
                            isCurrent ? "text-white" : "text-zinc-300"
                          }`}>
                            {st.title}
                          </span>
                        </div>

                        <span
                          className={`text-xs font-mono font-bold px-2 py-0.5 rounded-md ${
                            isCurrent
                              ? "bg-[#ff3e88] text-black"
                              : "bg-white/[0.06] text-zinc-400"
                          }`}
                        >
                          {st.metric}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Active Step Highlight Card */}
              <div className="rounded-2xl bg-black/40 border border-white/[0.08] p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-[#d4ff3a] uppercase tracking-wider font-bold">
                    ACTIVE STEP: {steps[activeStep].title}
                  </span>
                  <span className="text-xs font-mono text-zinc-400">
                    {steps[activeStep].rate}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-sans">
                  {steps[activeStep].detail}
                </p>
                <div className="flex items-center justify-between pt-2 border-t border-white/[0.06] text-[11px] font-mono text-zinc-500">
                  <span>Targeting: Wayanad / Kerala Luxury Travelers</span>
                  <span className="text-[#d4ff3a]">ROI Positive</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

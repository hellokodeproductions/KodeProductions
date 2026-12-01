"use client";

import React, { useState, useEffect } from "react";
import { ChevronRight, Eye, Zap, MessageCircle, CalendarCheck } from "lucide-react";

interface RwFunnelProps {
  eyebrow?: string;
  heading?: string;
  intro?: string;
}

export default function RwFunnel({
  eyebrow = "(04) How we work",
  heading = "From attention|to *guests*.",
  intro = "Every retainer runs the same four steps. You see the funnel fill in your transparent telemetry report every week.",
}: RwFunnelProps) {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      num: "01",
      title: "Audit & Creative Strategy",
      time: "WEEK 1",
      desc: "We study your resort photography, website flow, and competitor ads to uncover the fastest booking wins.",
      band: "REACH",
      metric: "1.4M+",
      tip: "3.7% become clicks",
    },
    {
      num: "02",
      title: "Production & Campaign Launch",
      time: "WEEK 2–3",
      desc: "Licensed 4K drone videography, villa stills, and high-intent Meta campaigns go live across South India.",
      band: "CLICKS",
      metric: "48,200",
      tip: "High intent traffic",
    },
    {
      num: "03",
      title: "Direct Inquiry Engine",
      time: "MONTH 2",
      desc: "We test creatives, target keywords, and friction-free WhatsApp reservation flows every single week.",
      band: "INQUIRIES",
      metric: "180+",
      tip: "Warm direct leads",
    },
    {
      num: "04",
      title: "Scale & OTA Cut Recovery",
      time: "MONTH 3+",
      desc: "We double down on top-performing visuals and booking dates. You retain 100% of guest revenue without OTA cuts.",
      band: "GUESTS",
      metric: "₹48k Avg",
      tip: "0% OTA commission",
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
    <section id="funnel" className="rwfn relative bg-[#ececeb] text-[#0d0e10] py-28 sm:py-36 border-t border-black/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Heading, Intro & Steps List */}
          <div className="lg:col-span-6 space-y-8">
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

              <p className="text-base sm:text-lg text-[#4a4a52] leading-relaxed max-w-xl font-sans pt-2">
                {intro}
              </p>
            </div>

            {/* Steps List */}
            <div className="space-y-4 pt-4 border-t border-black/10">
              {steps.map((s, idx) => {
                const isActive = activeStep === idx;
                return (
                  <div
                    key={s.num}
                    onClick={() => setActiveStep(idx)}
                    className={`cursor-pointer rounded-2xl p-5 transition-all duration-300 border ${
                      isActive
                        ? "bg-white border-black/20 shadow-[0_8px_25px_rgba(0,0,0,0.06)]"
                        : "bg-black/[0.02] border-black/5 hover:bg-black/[0.04]"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <span className="font-mono text-xs font-bold text-[#6a6a75] px-2.5 py-1 rounded bg-black/5">
                          {s.num}
                        </span>
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="text-base sm:text-lg font-bold font-heading text-[#0d0e10]">
                              {s.title}
                            </h3>
                            <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-black/5 text-[#555560] whitespace-nowrap shrink-0">
                              {s.time}
                            </span>
                          </div>
                        </div>
                      </div>

                      <ChevronRight
                        className={`w-4 h-4 transition-transform duration-300 ${
                          isActive ? "rotate-90 text-[#0d0e10]" : "text-black/30"
                        }`}
                      />
                    </div>

                    {isActive && (
                      <div className="mt-3 pt-3 border-t border-black/5 space-y-2 animate-fadeIn">
                        <p className="text-xs sm:text-sm text-[#4a4a52] leading-relaxed font-sans">
                          {s.desc}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Geometric Tapering Funnel Visualization (Framer Signature) */}
          <div className="lg:col-span-6 lg:sticky lg:top-28">
            <div className="rounded-[28px] sm:rounded-[32px] bg-white border border-black/10 p-5 sm:p-8 lg:p-10 shadow-[0_25px_60px_rgba(0,0,0,0.08)] space-y-4">
              {steps.map((st, i) => {
                const widthClasses = [
                  "w-full",
                  "w-[94%] sm:w-[82%]",
                  "w-[88%] sm:w-[64%]",
                  "w-[82%] sm:w-[48%]",
                ];
                const isCurrent = activeStep === i;

                return (
                  <div
                    key={st.num}
                    onClick={() => setActiveStep(i)}
                    className={`cursor-pointer transition-all duration-500 mx-auto ${widthClasses[i]}`}
                  >
                    <div
                      className={`relative rounded-2xl p-4 sm:p-6 transition-all duration-400 border flex flex-col items-center justify-center space-y-2 ${
                        isCurrent
                          ? "bg-[#16161b] text-white border-black shadow-[0_15px_35px_rgba(0,0,0,0.2)]"
                          : "bg-[#f5f5f4] text-[#0d0e10] border-black/5 hover:border-black/20"
                      }`}
                    >
                      {/* Top Pill */}
                      <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
                        <span className={`text-[10px] font-mono uppercase tracking-wider font-bold px-2 py-0.5 rounded ${
                          isCurrent ? "bg-white/10 text-[#bfaeff]" : "bg-black/5 text-[#555560]"
                        }`}>
                          {st.num} {st.band}
                        </span>
                        {isCurrent && (
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#ff3e88] text-white font-bold">
                            {st.tip}
                          </span>
                        )}
                      </div>

                      {/* Big Readout */}
                      <div className={`text-3xl sm:text-4xl font-heading font-black tracking-tight ${
                        isCurrent ? "text-white" : "text-[#0d0e10]"
                      }`}>
                        {st.metric}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

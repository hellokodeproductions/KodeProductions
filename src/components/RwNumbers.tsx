"use client";

import React, { useState } from "react";
import { ArrowUpRight, TrendingUp, BarChart3, ShieldCheck } from "lucide-react";

interface RwNumbersProps {
  eyebrow?: string;
  heading?: string;
  line?: string;
}

export default function RwNumbers({
  eyebrow = "(05) THE NUMBERS",
  heading = "What our clients|*achieved* in 2025.",
  line = "Every campaign, video shoot, and ad rupee we spend is tied to transparent hospitality metrics: direct guest inquiries, reduced OTA reliance, and verified revenue.",
}: RwNumbersProps) {
  const [activeTab, setActiveTab] = useState("overview");

  const cards = [
    {
      num: "01",
      metric: "212%",
      label: "AVERAGE DIRECT GROWTH",
      note: "▲ VS LAST YEAR",
      sparkline: "M0,32 Q30,30 60,25 T120,18 T180,10 L240,4",
    },
    {
      num: "02",
      metric: "6.2×",
      label: "RETURN ON AD SPEND",
      note: "▲ VS LAST YEAR",
      sparkline: "M0,34 Q30,33 60,28 T120,20 T180,12 L240,3",
    },
    {
      num: "03",
      metric: "38M",
      label: "GUESTS REACHED IN 2025",
      note: "▲ VS LAST YEAR",
      sparkline: "M0,35 Q30,34 60,30 T120,22 T180,14 L240,5",
    },
    {
      num: "04",
      metric: "140+",
      label: "HOSPITALITY CLIENTS",
      note: "▲ VS LAST YEAR",
      sparkline: "M0,33 Q30,31 60,26 T120,19 T180,11 L240,4",
    },
  ];

  const parts = heading.split("|");

  return (
    <div id="numbers">
      {/* KODE LUXURY VIOLET TELEMETRY SECTION */}
      <section className="relative bg-gradient-to-b from-[#140e2b] via-[#0d091d] to-[#07070d] text-white pt-24 sm:pt-32 pb-16 rounded-t-[36px] sm:rounded-t-[48px] -mt-8 z-10 overflow-hidden border-t border-[#703fed]/30 shadow-[0_-20px_50px_rgba(112,63,237,0.15)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Top Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div className="space-y-4 max-w-2xl">
              <span className="inline-flex items-center space-x-2 text-xs font-mono font-bold tracking-[0.2em] text-[#bfaeff] uppercase bg-white/[0.06] px-3.5 py-1.5 rounded-full border border-white/10">
                <span className="w-1.5 h-1.5 rounded-full bg-[#8c5ff8] animate-ping" />
                <span>{eyebrow}</span>
              </span>

              <h2 className="text-[34px] sm:text-5xl lg:text-6xl xl:text-7xl font-black font-heading tracking-tight text-white leading-[1.02]">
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
                                className="inline-block bg-gradient-to-r from-[#703fed] to-[#8c5ff8] text-white font-black px-3 py-0.5 rounded-[0.2em] mx-1 leading-none shadow-[0_0_25px_rgba(112,63,237,0.45)]"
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
            </div>

            <p className="max-w-md text-sm sm:text-base text-zinc-300 leading-relaxed font-normal">
              {line}
            </p>
          </div>

          {/* Telemetry Console Chassis */}
          <div className="rounded-3xl bg-[#080612] border border-white/10 p-6 sm:p-8 shadow-[0_30px_90px_rgba(0,0,0,0.8)] space-y-8">
            {/* Console Control Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/[0.08]">
              <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                <span className="text-xs font-mono font-bold tracking-widest text-zinc-400 uppercase">
                  TELEMETRY:
                </span>
                <span className="px-3 py-1 rounded-full bg-[#ff3e88]/15 border border-[#ff3e88]/40 text-[#ff3e88] text-[11px] font-mono font-bold uppercase tracking-wider">
                  RESORT DIRECT BOOKINGS
                </span>
              </div>

              {/* Tabs */}
              <div className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl sm:rounded-full bg-white/[0.04] border border-white/10 self-start sm:self-auto max-w-full">
                {[
                  { id: "overview", label: "OVERVIEW" },
                  { id: "cinema", label: "RESORT PRODUCTION" },
                  { id: "direct", label: "DIRECT BOOKINGS" },
                  { id: "ads", label: "PAID ADS" },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`min-h-[38px] px-3.5 py-2 rounded-full text-xs font-mono font-bold transition-all duration-200 ${
                      activeTab === tab.id
                        ? "bg-[#703fed] text-white shadow-[0_0_15px_rgba(112,63,237,0.5)]"
                        : "text-zinc-400 hover:text-white"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <span className="text-xs font-mono text-zinc-500 hidden xl:inline">
                Timeframe: Last 12 Months
              </span>
            </div>

            {/* Metrics 4-Card Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {cards.map((c, i) => (
                <div
                  key={c.num}
                  className="p-5 sm:p-6 rounded-2xl bg-white/[0.02] border border-white/[0.08] hover:border-[#703fed]/50 transition-all duration-300 flex flex-col justify-between space-y-6"
                >
                  <div className="space-y-1">
                    <div className="flex items-start justify-between gap-2 text-xs font-mono text-zinc-400">
                      <span className="text-[#8c5ff8] font-bold shrink-0">{c.num}</span>
                      <span className="text-right leading-snug">{c.label}</span>
                    </div>
                    <div className="text-3xl sm:text-4xl xl:text-5xl font-black font-heading tracking-tight text-white pt-2">
                      {c.metric}
                    </div>
                  </div>

                  <div className="space-y-3">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-[#703fed]/20 text-[#bfaeff] text-[10px] font-mono font-bold">
                      {c.note}
                    </span>

                    {/* SVG Sparkline Graph */}
                    <div className="h-12 w-full pt-2">
                      <svg
                        viewBox="0 0 240 40"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        className="w-full h-12 overflow-visible stroke-[#8c5ff8]"
                      >
                        <path
                          d={c.sparkline}
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          fill="none"
                        />
                        <defs>
                          <linearGradient
                            id={`spark-${i}`}
                            x1="0"
                            y1="0"
                            x2="0"
                            y2="1"
                          >
                            <stop offset="0%" stopColor="#8c5ff8" />
                            <stop offset="100%" stopColor="#8c5ff8" stopOpacity="0" />
                          </linearGradient>
                        </defs>
                      </svg>
                    </div>

                    <div className="flex items-center justify-between text-[10px] font-mono text-zinc-600 pt-1">
                      <span>JAN</span>
                      <span>DEC</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CONTINUOUS TICKER STRIP IN KODE VIOLET */}
      <div className="w-full bg-[#703fed] py-3.5 border-y border-[#8c5ff8]/40 overflow-hidden relative z-20">
        <div className="flex w-max animate-marquee space-x-8 items-center text-xs sm:text-sm font-mono font-black tracking-widest uppercase text-white whitespace-nowrap">
          {[...Array(2)].map((_, loopIdx) => (
            <React.Fragment key={loopIdx}>
              <span className="inline-flex items-center space-x-2">
                <span className="w-2 h-2 rounded-full bg-[#ff3e88] animate-ping" />
                <span>#1 FOR &ldquo;RESORT IN WAYANAD&rdquo; · SILENT SLOPES · 26 MIN AGO</span>
              </span>
              <span>&bull;</span>
              <span>★★★★★ 5-STAR REVIEW · TERRAWOODS ESTATE · 34 MIN AGO</span>
              <span>&bull;</span>
              <span>₹48,000 DIRECT VILLA RESERVATION · GRAND PAVILION · 42 MIN AGO</span>
              <span>&bull;</span>
              <span>+340% GOOGLE INQUIRIES · AMBER RESORT &bull; 1 HR AGO</span>
              <span>&bull;</span>
              <span>PRORES 422 HQ MASTER DELIVERED · VYTHIRI WOODS · 2 HR AGO</span>
              <span>&bull;</span>
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
}

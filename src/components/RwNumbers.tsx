"use client";

import React, { useState } from "react";
import { TrendingUp, ArrowUpRight, DollarSign, Users, Award, Zap } from "lucide-react";

interface RwNumbersProps {
  eyebrow?: string;
  heading?: string;
  intro?: string;
}

export default function RwNumbers({
  eyebrow = "(04) THE NUMBERS",
  heading = "What Our Clients|*Achieved* Last Year.",
  intro = "Every campaign, video shoot, and ad rupee we spend is tied to transparent hospitality business metrics: direct guest inquiries, reduced OTA reliance, and verified bank receipts.",
}: RwNumbersProps) {
  const [activeTab, setActiveTab] = useState(0);

  const tabs = ["Overview", "Resort Production", "Direct Bookings", "Paid Ads"];

  const tabData = [
    {
      label: "Overview",
      report: "ANNUAL HOSPITALITY PORTFOLIO",
      tiles: [
        {
          num: "01",
          value: "+340%",
          label: "Direct Booking Growth",
          sub: "Year-over-year direct inquiries",
          path: "M0,60 C30,55 60,40 90,45 C120,50 150,25 180,30 C210,35 240,15 270,10 L300,5",
        },
        {
          num: "02",
          value: "₹1.48Cr",
          label: "Direct Revenue Generated",
          sub: "Commission saved from OTAs",
          path: "M0,65 C40,60 80,45 120,50 C160,35 200,20 250,15 L300,8",
        },
        {
          num: "03",
          value: "6.8×",
          label: "Average Meta Ad ROAS",
          sub: "Every ₹1 spent returned ₹6.80",
          path: "M0,70 C50,65 100,50 150,45 C200,30 250,20 280,10 L300,6",
        },
        {
          num: "04",
          value: "1.48M+",
          label: "Qualified Guest Impressions",
          sub: "Across 4K drone reels & ads",
          path: "M0,68 C45,55 90,60 135,40 C180,30 225,15 270,8 L300,4",
        },
      ],
    },
    {
      label: "Resort Production",
      report: "CINEMATOGRAPHY & DRONE REACH",
      tiles: [
        {
          num: "01",
          value: "1.48M+",
          label: "Total Video Views",
          sub: "Targeted to South India travelers",
          path: "M0,60 C40,50 80,45 130,30 C180,25 240,15 300,6",
        },
        {
          num: "02",
          value: "90+",
          label: "Cinema Assets Per Resort",
          sub: "Photos, 4K reels, and drone surveys",
          path: "M0,50 C50,45 100,35 150,30 C200,20 250,15 300,10",
        },
        {
          num: "03",
          value: "4.8%",
          label: "Instagram Reel Engagement",
          sub: "3.2× industry benchmark (1.5%)",
          path: "M0,65 C60,55 120,40 180,30 C240,20 270,12 L300,5",
        },
        {
          num: "04",
          value: "100%",
          label: "4K 10-Bit Color Delivery",
          sub: "Cinema grade color grading",
          path: "M0,40 C50,40 100,40 150,40 C200,40 250,40 300,40",
        },
      ],
    },
    {
      label: "Direct Bookings",
      report: "OTA COMMISSION RECOVERY",
      tiles: [
        {
          num: "01",
          value: "₹24.8L",
          label: "Avg OTA Commissions Saved",
          sub: "Retained direct by resort owners",
          path: "M0,68 C40,60 90,45 140,40 C190,25 240,15 300,8",
        },
        {
          num: "02",
          value: "₹48,000",
          label: "Avg Direct Booking Value",
          sub: "Multi-night pool villa stays",
          path: "M0,55 C50,50 100,40 150,35 C200,25 250,15 300,10",
        },
        {
          num: "03",
          value: "78%",
          label: "Direct Weekend Occupancy",
          sub: "Direct guest reservations",
          path: "M0,60 C60,50 120,45 180,35 C240,20 300,10",
        },
        {
          num: "04",
          value: "<2 min",
          label: "WhatsApp Response Time",
          sub: "Automated booking dispatch",
          path: "M0,30 C60,40 120,50 180,60 C240,70 300,75",
        },
      ],
    },
    {
      label: "Paid Ads",
      report: "HIGH-INTENT META & GOOGLE ADS",
      tiles: [
        {
          num: "01",
          value: "6.8×",
          label: "Blended Funnel ROAS",
          sub: "Across all active client campaigns",
          path: "M0,70 C50,60 100,50 150,35 C200,25 250,15 300,5",
        },
        {
          num: "02",
          value: "₹4.20",
          label: "Cost Per Click (CPC)",
          sub: "Optimized travel audience targeting",
          path: "M0,40 C50,50 100,60 150,70 200,75 300,80",
        },
        {
          num: "03",
          value: "180+",
          label: "Verified Leads / Month",
          sub: "High-ticket weekend travelers",
          path: "M0,65 C60,55 120,40 180,30 240,20 300,8",
        },
        {
          num: "04",
          value: "92.4%",
          label: "Campaign Delivery Accuracy",
          sub: "Bangalore, Kochi, Calicut travelers",
          path: "M0,50 C50,45 100,35 150,25 200,20 300,12",
        },
      ],
    },
  ];

  const current = tabData[activeTab];
  const parts = heading.split("|");

  return (
    <section className="rwnm relative bg-[#07070d] py-28 sm:py-36 border-t border-white/[0.06] overflow-hidden">
      {/* Background ambient radial glow */}
      <div className="absolute top-1/2 right-1/4 w-[600px] h-[500px] bg-[#d4ff3a]/8 blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-16">
        {/* Top Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="space-y-4 max-w-2xl">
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

            <p className="text-base sm:text-lg text-zinc-300 leading-relaxed font-sans">
              {intro}
            </p>
          </div>

          <div className="text-xs font-mono text-zinc-400 flex items-center gap-2 self-start md:self-end bg-white/[0.04] px-4 py-2 rounded-full border border-white/[0.08]">
            <span className="w-2 h-2 rounded-full bg-[#d4ff3a]" />
            <span>Audited Data · 40+ Partner Properties</span>
          </div>
        </div>

        {/* Dashboard Chassis */}
        <div className="rounded-[32px] bg-gradient-to-b from-[#111024] to-[#090814] border border-white/[0.1] shadow-[0_30px_80px_rgba(0,0,0,0.8)] overflow-hidden">
          {/* Top Chassis Telemetry Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 sm:p-6 border-b border-white/[0.08] bg-black/30">
            <div className="flex items-center gap-3">
              <span className="w-2.5 h-2.5 rounded-full bg-[#ff3e88] animate-ping" />
              <span className="text-xs font-mono uppercase tracking-[0.16em] text-zinc-300 font-bold">
                TELEMETRY:
              </span>
              <span className="text-xs font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#ff3e88]/15 text-[#ff8ab5] border border-[#ff3e88]/30 font-bold">
                {current.report}
              </span>
            </div>

            {/* Category Filter Tabs */}
            <div className="flex items-center gap-1.5 p-1 rounded-full bg-white/[0.05] border border-white/[0.08] self-start sm:self-auto overflow-x-auto max-w-full">
              {tabs.map((tab, idx) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(idx)}
                  className={`px-4 py-1.5 rounded-full text-xs font-mono font-bold tracking-wider uppercase transition-all duration-300 whitespace-nowrap ${
                    activeTab === idx
                      ? "bg-[#d4ff3a] text-black shadow-[0_0_15px_rgba(212,255,58,0.4)]"
                      : "text-zinc-400 hover:text-white"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            <div className="text-xs font-mono text-zinc-500 hidden lg:block">
              Timeframe: Last 12 Months
            </div>
          </div>

          {/* 4-Tile Performance Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-white/[0.08]">
            {current.tiles.map((tile) => (
              <div
                key={tile.num}
                className="p-8 sm:p-9 space-y-6 group hover:bg-white/[0.02] transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-white/30 group-hover:text-[#d4ff3a] transition-colors">
                    {tile.num}
                  </span>
                  <span className="w-2 h-2 rounded-full bg-[#d4ff3a]/40 group-hover:bg-[#d4ff3a] transition-colors" />
                </div>

                <div className="space-y-1">
                  <div className="text-3xl sm:text-4xl lg:text-5xl font-black font-heading text-white tracking-tight group-hover:text-[#d4ff3a] transition-colors">
                    {tile.value}
                  </div>
                  <h4 className="text-sm sm:text-base font-bold text-zinc-200 font-heading">
                    {tile.label}
                  </h4>
                  <p className="text-xs text-zinc-400 font-sans">
                    {tile.sub}
                  </p>
                </div>

                {/* Dynamic SVG Sparkline */}
                <div className="pt-4">
                  <svg
                    viewBox="0 0 300 80"
                    fill="none"
                    className="w-full h-12 overflow-visible stroke-[#d4ff3a] group-hover:stroke-[#d4ff3a] transition-colors"
                  >
                    <path
                      d={tile.path}
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d={`${tile.path} L300,80 L0,80 Z`}
                      fill="url(#sparkline-grad)"
                      opacity="0.12"
                    />
                    <defs>
                      <linearGradient id="sparkline-grad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#d4ff3a" />
                        <stop offset="100%" stopColor="#d4ff3a" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                  </svg>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Live Event Readout Stream */}
          <div className="p-4 sm:p-5 bg-black/50 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs font-mono">
            <div className="flex items-center gap-2 text-zinc-400">
              <span className="w-2 h-2 rounded-full bg-[#d4ff3a]" />
              <span className="text-white font-bold">Latest Verified Event:</span>
              <span className="text-[#d4ff3a]">
                Amber Resort (Wayanad) · ₹48,000 Direct Villa Reservation
              </span>
            </div>
            <span className="text-zinc-500">
              3 mins ago · 0% OTA Commission Paid
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

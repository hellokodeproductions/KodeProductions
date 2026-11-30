"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import {
  Film,
  Sparkles,
  TrendingUp,
  MessageCircle,
  Eye,
  Heart,
  Share2,
  Bookmark,
  Zap,
  ArrowUpRight,
  Disc,
} from "lucide-react";
import RollingNumber from "./RollingNumber";

export default function BentoGrowthEngine() {
  const [activeLead, setActiveLead] = useState(0);

  const liveLeads = [
    { property: "Amber Resort", type: "Private Pool Villa", value: "₹48,000", time: "2m ago" },
    { property: "Silent Slopes", type: "Eco Luxury Suite", value: "₹36,500", time: "8m ago" },
    { property: "Terrawoods", type: "Estate Weekend Stay", value: "₹62,000", time: "14m ago" },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveLead((prev) => (prev + 1) % liveLeads.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [liveLeads.length]);

  return (
    <section id="growth-engine" className="py-24 sm:py-32 relative bg-[#05050a] border-b border-white/[0.06] bg-dot-grid">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <span className="text-[11px] uppercase tracking-[0.2em] text-[#d3c2ff] font-mono font-bold flex items-center">
              <Zap className="w-3.5 h-3.5 mr-1.5 text-[#703fed]" />
              THE VIRAL & DIRECT GROWTH ENGINE
            </span>
            <h2 className="text-3xl sm:text-5xl font-black font-heading text-white tracking-[-0.03em]">
              Short-Form Done Right. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-[#d3c2ff] to-[#703fed]">
                Same Budget. Different Math.
              </span>
            </h2>
            <p className="text-sm sm:text-base text-zinc-400">
              How our integrated cinema production and paid lead funnels convert passive social scrollers into high-margin direct guests.
            </p>
          </div>

          <a
            href="/services"
            className="inline-flex items-center text-xs sm:text-sm font-semibold text-[#bfaeff] hover:text-white transition-colors"
          >
            <span>Explore creative architecture</span>
            <ArrowUpRight className="w-4 h-4 ml-1.5" />
          </a>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-stretch">
          {/* Bento Item 1: Refined iPhone 16 Pro Vertical Reel (Viral SMA Style) */}
          <div className="md:col-span-5 rounded-[36px] bg-gradient-to-b from-[#131126] to-[#090913] border border-[#703fed]/35 p-6 sm:p-8 flex flex-col justify-between space-y-6 relative overflow-hidden shadow-[0_20px_50px_rgba(112,63,237,0.18)]">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono font-bold uppercase tracking-[0.18em] text-[#bfaeff] bg-[#703fed]/20 px-3 py-1 rounded-full border border-[#703fed]/30">
                  Mobile First &bull; 9:16 Feed
                </span>
                <span className="text-xs text-emerald-400 font-mono font-medium flex items-center">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping mr-1.5" />
                  Viral Engine
                </span>
              </div>
              <h3 className="text-2xl font-bold font-heading text-white">
                Vertical Reels Engineered for Conversion
              </h3>
              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                Shot specifically for 9:16 mobile viewports with 1-second sensory hooks, cinematic sound design, and direct booking CTA overlays.
              </p>
            </div>

            {/* REALISTIC SMARTPHONE FRAME */}
            <div className="relative mx-auto w-full max-w-[270px] aspect-[9/16] rounded-[44px] overflow-hidden border-2 border-zinc-700/80 bg-black shadow-[0_25px_60px_rgba(0,0,0,0.9),0_0_30px_rgba(112,63,237,0.25)]">
              <video
                autoPlay
                loop
                muted
                playsInline
                poster="/assets/projects/amber-resort/DSC07010.jpg"
                className="w-full h-full object-cover filter brightness-[0.97]"
              >
                <source src="/assets/videos/hero-cinematic.mp4" type="video/mp4" />
              </video>

              {/* Realistic Vignette */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/40 pointer-events-none" />

              {/* DYNAMIC ISLAND CUTOUT */}
              <div className="absolute top-3 left-1/2 -translate-x-1/2 w-20 h-4 bg-black rounded-full border border-white/10 flex items-center justify-end pr-2">
                <span className="w-1.5 h-1.5 rounded-full bg-zinc-800" />
              </div>

              {/* TOP VIRAL FLOATING BADGE */}
              <div className="absolute top-10 left-3 right-3 z-10 flex justify-between items-center text-[10px] font-mono">
                <div className="flex items-center space-x-1 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-amber-300 border border-amber-500/20 shadow-lg">
                  <Zap className="w-3 h-3 fill-amber-300 text-amber-300" />
                  <span className="font-bold">1.4M Organic Views</span>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-[#703fed]/40 text-[#d3c2ff] border border-[#703fed]/50 text-[9px]">
                  REEL
                </span>
              </div>

              {/* RIGHT ACTION COLUMN */}
              <div className="absolute right-3 bottom-14 z-10 flex flex-col items-center space-y-3.5 text-white">
                <div className="flex flex-col items-center">
                  <div className="w-8 h-8 rounded-full bg-black/50 backdrop-blur-md flex items-center justify-center text-rose-400">
                    <Heart className="w-4 h-4 fill-rose-500" />
                  </div>
                  <span className="text-[9px] font-mono mt-0.5 font-bold">84.2K</span>
                </div>

                <div className="flex flex-col items-center">
                  <div className="w-8 h-8 rounded-full bg-black/50 backdrop-blur-md flex items-center justify-center text-zinc-200">
                    <Bookmark className="w-4 h-4 fill-amber-400 text-amber-400" />
                  </div>
                  <span className="text-[9px] font-mono mt-0.5 font-bold">28.6K</span>
                </div>

                <div className="flex flex-col items-center">
                  <div className="w-8 h-8 rounded-full bg-black/50 backdrop-blur-md flex items-center justify-center text-zinc-200">
                    <Share2 className="w-4 h-4" />
                  </div>
                  <span className="text-[9px] font-mono mt-0.5 font-bold">14.1K</span>
                </div>

                <div className="w-7 h-7 rounded-full bg-black/70 border border-white/20 flex items-center justify-center animate-spin">
                  <Disc className="w-4 h-4 text-[#bfaeff]" />
                </div>
              </div>

              {/* BOTTOM POST CAPTION & AUDIO */}
              <div className="absolute bottom-3 left-3 right-14 z-10 text-white space-y-1">
                <div className="flex items-center space-x-1">
                  <span className="text-xs font-bold font-heading">@kodeproductions</span>
                  <span className="w-3 h-3 rounded-full bg-[#703fed] text-[8px] flex items-center justify-center font-bold">✓</span>
                </div>
                <p className="text-[10px] text-zinc-200 line-clamp-2 leading-tight">
                  Morning mist over the private pool villa at Amber Resort Wayanad 🌿 Book direct for zero commission.
                </p>
                <div className="flex items-center space-x-1 text-[9px] font-mono text-[#bfaeff]">
                  <span>♫ Original Audio — KODE Productions</span>
                </div>
              </div>
            </div>

            <div className="pt-2 flex items-center justify-between text-xs text-zinc-400 font-mono">
              <span>Avg Watch Time: 88%</span>
              <span className="text-[#bfaeff] font-bold">+340% WhatsApp Inquiries</span>
            </div>
          </div>

          {/* Bento Item 2 & 3: Direct Commercial Math & 4K Cinema Standard */}
          <div className="md:col-span-7 flex flex-col justify-between gap-6 sm:gap-8">
            {/* Top Right: Direct Booking Revenue Math with Live Performance Chart */}
            <div className="rounded-[36px] bg-[#0c0c18] border border-white/[0.08] hover:border-[#703fed]/40 transition-all p-7 sm:p-9 space-y-6 glass-specular">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#bfaeff] bg-white/[0.04] px-3 py-1 rounded-full border border-white/10">
                  Commercial Revenue Math
                </span>
                <span className="text-xs text-emerald-400 font-mono font-bold flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  +₹38,00,000 Net Retained
                </span>
              </div>

              <div className="space-y-2">
                <h3 className="text-2xl sm:text-3xl font-bold font-heading text-white">
                  Stop Surrendering 22% of Your Revenue to OTAs
                </h3>
                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                  Every booking through Booking.com or MakeMyTrip costs you 18% to 25% in commissions and robs you of direct guest relationship data.
                </p>
              </div>

              {/* LIVE SVG PERFORMANCE GROWTH CHART (REACHWISE BENCHMARK) */}
              <div className="relative rounded-2xl p-4 bg-black/40 border border-white/[0.06] overflow-hidden space-y-3">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-zinc-400">Direct Inquiries Growth &bull; 12 Months</span>
                  <span className="text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                    +212% YoY
                  </span>
                </div>

                <div className="relative h-28 w-full">
                  <svg className="w-full h-full" viewBox="0 0 400 120" preserveAspectRatio="none">
                    <defs>
                      <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#703fed" stopOpacity="0.45" />
                        <stop offset="100%" stopColor="#703fed" stopOpacity="0.0" />
                      </linearGradient>
                    </defs>
                    <line x1="0" x2="400" y1="30" y2="30" stroke="rgba(255,255,255,0.05)" strokeDasharray="4 4" />
                    <line x1="0" x2="400" y1="65" y2="65" stroke="rgba(255,255,255,0.05)" strokeDasharray="4 4" />
                    <line x1="0" x2="400" y1="100" y2="100" stroke="rgba(255,255,255,0.05)" strokeDasharray="4 4" />
                    <path
                      d="M 0 100 C 60 95, 110 75, 170 80 C 230 85, 270 35, 330 25 C 365 20, 385 15, 400 10 L 400 120 L 0 120 Z"
                      fill="url(#chartGrad)"
                    />
                    <path
                      d="M 0 100 C 60 95, 110 75, 170 80 C 230 85, 270 35, 330 25 C 365 20, 385 15, 400 10"
                      fill="none"
                      stroke="#703fed"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                    <circle cx="400" cy="10" r="3.5" fill="#ffffff" />
                    <circle cx="400" cy="10" r="7" fill="#703fed" opacity="0.6" className="animate-ping" />
                  </svg>
                </div>

                {/* Real-time lead ticker notification badge */}
                <div className="pt-1 flex items-center justify-between text-[11px] font-mono border-t border-white/[0.06]">
                  <div className="flex items-center space-x-2 text-emerald-400">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span>Live Booking: {liveLeads[activeLead].property} &bull; {liveLeads[activeLead].type}</span>
                  </div>
                  <span className="font-bold text-white">{liveLeads[activeLead].value}</span>
                </div>
              </div>

              {/* Side-by-Side Visual Comparison Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                {/* OTA Trap */}
                <div className="p-5 rounded-2xl bg-zinc-900/60 border border-zinc-800 space-y-2">
                  <div className="flex items-center justify-between">
                    <p className="text-[11px] font-mono uppercase text-zinc-400 font-bold">
                      Standard OTA Trap
                    </p>
                    <span className="text-xs text-rose-400 font-mono">Commission</span>
                  </div>
                  <p className="text-3xl font-black font-heading text-zinc-300">18% – 25%</p>
                  <p className="text-[11px] text-zinc-500 leading-relaxed">
                    Paid on every booking. Zero guest data retention. Competing against your neighbors on the same page.
                  </p>
                </div>

                {/* KODE Direct Engine */}
                <div className="p-5 rounded-2xl bg-gradient-to-b from-[#181533] to-[#0f0e20] border border-[#703fed]/50 space-y-2 shadow-[0_0_25px_rgba(112,63,237,0.2)]">
                  <div className="flex items-center justify-between">
                    <p className="text-[11px] font-mono uppercase text-[#d3c2ff] font-bold">
                      KODE Direct Engine
                    </p>
                    <span className="text-xs text-emerald-400 font-mono">Blended CAC</span>
                  </div>
                  <p className="text-3xl font-black font-heading text-white">3.4% Cost/Lead</p>
                  <p className="text-[11px] text-zinc-300 leading-relaxed">
                    Direct WhatsApp & phone bookings. 100% owned guest CRM. Repeat guests with zero commissions.
                  </p>
                </div>
              </div>
            </div>

            {/* Bottom Right: 4K Cinema Production Standard */}
            <div className="rounded-[36px] bg-[#0c0c18] border border-white/[0.08] hover:border-white/[0.2] transition-all p-7 sm:p-9 grid grid-cols-1 sm:grid-cols-12 gap-6 items-center glass-specular">
              <div className="sm:col-span-7 space-y-3">
                <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#703fed]">
                  Hardware Specification
                </span>
                <h4 className="text-xl sm:text-2xl font-bold font-heading text-white">
                  Cinema Glass & DaVinci Color Science
                </h4>
                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                  We deploy cinema-line sensors, licensed high-altitude 4K drones, stabilized anamorphic glass, and calibrated studio color science.
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  <span className="text-[10px] font-mono px-2.5 py-1 rounded-md bg-white/[0.04] text-[#d3c2ff] border border-white/[0.08]">
                    Sony FX Cinema Line
                  </span>
                  <span className="text-[10px] font-mono px-2.5 py-1 rounded-md bg-white/[0.04] text-[#d3c2ff] border border-white/[0.08]">
                    DJI 4K Drone
                  </span>
                  <span className="text-[10px] font-mono px-2.5 py-1 rounded-md bg-white/[0.04] text-[#d3c2ff] border border-white/[0.08]">
                    DaVinci Resolve Studio
                  </span>
                </div>
              </div>

              <div className="sm:col-span-5 relative aspect-[4/3] rounded-2xl overflow-hidden border border-white/10 shadow-lg">
                <Image
                  src="/assets/projects/amber-resort/DSC07015.jpg"
                  alt="KODE Cinema Camera Setup"
                  fill
                  sizes="(max-width: 768px) 100vw, 30vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-3">
                  <span className="text-[10px] font-mono text-zinc-300">
                    Wayanad Amber Shoot &bull; 4K DCI
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

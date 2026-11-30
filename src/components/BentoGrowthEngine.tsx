"use client";

import React from "react";
import Image from "next/image";
import {
  Film,
  Sparkles,
  TrendingUp,
  MessageCircle,
  Eye,
  Heart,
  Share2,
  CheckCircle2,
  Zap,
  ArrowUpRight,
} from "lucide-react";

export default function BentoGrowthEngine() {
  return (
    <section className="py-24 sm:py-32 relative bg-[#07070d] border-b border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <span className="text-xs uppercase tracking-widest text-[#703fed] font-mono font-bold flex items-center">
              <Zap className="w-3.5 h-3.5 mr-1.5" />
              THE VIRAL & GROWTH ENGINE
            </span>
            <h2 className="text-3xl sm:text-5xl font-black font-heading text-white tracking-tight">
              Short-Form Done Right. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-[#bfaeff] to-[#703fed]">
                Same Budget. Different Math.
              </span>
            </h2>
            <p className="text-sm sm:text-base text-zinc-400">
              How our integrated production and paid media systems turn casual scrollers into verified, high-paying bookings.
            </p>
          </div>

          <a
            href="/services"
            className="inline-flex items-center text-xs sm:text-sm font-semibold text-[#bfaeff] hover:text-white transition-colors"
          >
            <span>Explore full creative architecture</span>
            <ArrowUpRight className="w-4 h-4 ml-1.5" />
          </a>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-stretch">
          {/* Bento Item 1: Vertical 9:16 Reel Phone Frame (Viral SMA style) */}
          <div className="md:col-span-5 rounded-3xl bg-gradient-to-b from-[#15122b] to-[#0c0c17] border border-[#703fed]/40 p-6 sm:p-8 flex flex-col justify-between space-y-6 relative overflow-hidden group shadow-[0_15px_40px_rgba(112,63,237,0.15)]">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#bfaeff] bg-[#703fed]/20 px-3 py-1 rounded-full border border-[#703fed]/30">
                  Short-Form Video Engine
                </span>
                <span className="text-xs text-emerald-400 font-mono font-medium flex items-center">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping mr-1.5" />
                  High Retention
                </span>
              </div>
              <h3 className="text-2xl font-bold font-heading text-white">
                Vertical Reels Engineered for Virality
              </h3>
              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                We shoot specifically for 9:16 mobile feeds with 1-second sensory hooks, rhythm cuts, and trending sound curation.
              </p>
            </div>

            {/* Simulated Phone Frame */}
            <div className="relative mx-auto w-full max-w-[280px] aspect-[9/15] rounded-[36px] overflow-hidden border-4 border-zinc-800 bg-black shadow-2xl">
              <video
                autoPlay
                loop
                muted
                playsInline
                poster="/assets/projects/amber-resort/DSC07010.jpg"
                className="w-full h-full object-cover"
              >
                <source src="/assets/videos/hero-cinematic.mp4" type="video/mp4" />
              </video>

              {/* Overlay Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30 pointer-events-none" />

              {/* Phone Dynamic Notch */}
              <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-20 h-4 bg-zinc-900 rounded-full" />

              {/* Floating Social Proof Metrics on Reel */}
              <div className="absolute bottom-4 left-4 right-4 space-y-2 z-10 text-white">
                <div className="flex items-center justify-between text-[11px] font-mono bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10">
                  <span className="flex items-center text-amber-300">
                    <Eye className="w-3 h-3 mr-1" />
                    1.2M Views
                  </span>
                  <span className="flex items-center text-rose-400">
                    <Heart className="w-3 h-3 mr-1" />
                    84.2K Likes
                  </span>
                  <span className="flex items-center text-[#bfaeff]">
                    <Share2 className="w-3 h-3 mr-1" />
                    14K Shares
                  </span>
                </div>
                <p className="text-xs font-bold font-heading line-clamp-1">
                  Amber Resort — Morning Mist Villa Suite
                </p>
                <p className="text-[10px] text-zinc-300">@kodeproductions &bull; Original Reel</p>
              </div>
            </div>

            <div className="pt-2 flex items-center justify-between text-xs text-zinc-400 font-mono">
              <span>Average Watch Time: 88%</span>
              <span className="text-[#bfaeff]">+340% Inquiries</span>
            </div>
          </div>

          {/* Bento Item 2 & 3 Right Column */}
          <div className="md:col-span-7 flex flex-col justify-between gap-6 sm:gap-8">
            {/* Top Right: Direct Booking Math (Overtake Style) */}
            <div className="rounded-3xl bg-[#0f0f1e]/80 border border-white/[0.08] hover:border-[#703fed]/40 transition-all p-6 sm:p-8 space-y-5">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-zinc-400">
                  Commercial Revenue Math
                </span>
                <span className="text-xs text-[#bfaeff] font-mono">Direct vs OTA</span>
              </div>

              <h3 className="text-2xl font-bold font-heading text-white">
                Stop Surrendering 22% of Your Revenue to OTAs
              </h3>

              {/* Visual Comparison Bar */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/20 space-y-1.5">
                  <p className="text-xs font-mono uppercase text-rose-400 font-bold">
                    Standard Booking.com / OTA
                  </p>
                  <p className="text-2xl font-black font-heading text-white">18% – 25%</p>
                  <p className="text-[11px] text-zinc-400 leading-snug">
                    Paid on every booking. Zero guest data retention. No retargeting rights.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-[#703fed]/20 border border-[#703fed]/50 space-y-1.5 shadow-[0_0_20px_rgba(112,63,237,0.2)]">
                  <p className="text-xs font-mono uppercase text-[#bfaeff] font-bold">
                    KODE Direct Acquisition Funnel
                  </p>
                  <p className="text-2xl font-black font-heading text-white">3.4% Cost/Lead</p>
                  <p className="text-[11px] text-zinc-300 leading-snug">
                    Direct WhatsApp inquiries. 100% guest ownership. Repeat loyalty bookings.
                  </p>
                </div>
              </div>
            </div>

            {/* Bottom Right: 4K Cinema Production Quality */}
            <div className="rounded-3xl bg-[#0e0e1a]/80 border border-white/[0.08] hover:border-white/[0.2] transition-all p-6 sm:p-8 grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
              <div className="sm:col-span-7 space-y-3">
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#703fed]">
                  Production Standard
                </span>
                <h4 className="text-xl font-bold font-heading text-white">
                  Cinema Glass & DaVinci Resolve Mastery
                </h4>
                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                  We don&apos;t use shaky mobile cameras. We deploy prime cinema sensors, high-altitude licensed 4K drones, stabilized gimbals, and studio color science.
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  <span className="text-[10px] font-mono px-2.5 py-1 rounded bg-white/[0.04] text-zinc-300 border border-white/[0.06]">
                    4K/6K Cinema Rig
                  </span>
                  <span className="text-[10px] font-mono px-2.5 py-1 rounded bg-white/[0.04] text-zinc-300 border border-white/[0.06]">
                    DJI 4K Drone
                  </span>
                  <span className="text-[10px] font-mono px-2.5 py-1 rounded bg-white/[0.04] text-zinc-300 border border-white/[0.06]">
                    Film Color LUTs
                  </span>
                </div>
              </div>

              <div className="sm:col-span-5 relative aspect-[4/3] rounded-2xl overflow-hidden border border-white/10">
                <Image
                  src="/assets/projects/amber-resort/DSC07015.jpg"
                  alt="KODE Cinema Camera Setup"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-3">
                  <span className="text-[10px] font-mono text-zinc-300">
                    Wayanad Amber Shoot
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

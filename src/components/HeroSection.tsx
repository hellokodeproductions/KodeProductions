"use client";

import React, { useState } from "react";
import {
  Play,
  Volume2,
  ChevronDown,
  Sparkles,
  Heart,
  Star,
  TrendingUp,
  CheckCircle2,
} from "lucide-react";
import VideoModal from "./VideoModal";
import PingButton from "./PingButton";
import RollingNumber from "./RollingNumber";

export default function HeroSection() {
  const [showreelOpen, setShowreelOpen] = useState(false);

  return (
    <section className="relative min-h-screen flex flex-col justify-center pt-32 pb-24 overflow-hidden bg-[#05050a] bg-dot-grid">
      {/* Volumetric Radial Light Nebula */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[850px] h-[550px] bg-[radial-gradient(circle_at_center,rgba(112,63,237,0.22)_0%,rgba(30,30,53,0.12)_50%,transparent_75%)] blur-[140px] pointer-events-none" />
      <div className="absolute top-2/3 right-10 w-[500px] h-[500px] bg-[#1e1e35]/20 rounded-full blur-[160px] pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-7">
        {/* Floating Status Pill with Live Rolling Guests Reached Metric */}
        <div className="inline-flex items-center space-x-2.5 px-4 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.1] backdrop-blur-xl shadow-[0_0_25px_rgba(112,63,237,0.25),inset_0_1px_0_0_rgba(255,255,255,0.15)]">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500 shadow-[0_0_8px_#10b981]" />
          </span>
          <span className="text-[11px] sm:text-xs font-semibold tracking-[0.16em] text-[#d3c2ff] uppercase font-mono flex items-center gap-1.5">
            <span>KODE PRODUCTIONS</span>
            <span className="text-zinc-500">&bull;</span>
            <span className="text-emerald-400 font-bold flex items-center">
              <RollingNumber text="1,482,900" />+
            </span>
            <span>GUESTS REACHED</span>
          </span>
        </div>

        {/* Oversized Magnetik Headline */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-[5.5rem] font-black tracking-[-0.03em] font-heading leading-[1.02] text-white">
          WE CREATE BRANDS THAT <br className="hidden sm:inline" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-[#d3c2ff] to-[#703fed] drop-shadow-[0_0_40px_rgba(112,63,237,0.35)]">
            MOVE BUSINESSES
          </span>{" "}
          FORWARD.
        </h1>

        {/* Alternative Micro Tagline */}
        <div className="text-xs sm:text-sm font-mono text-[#bfaeff] font-medium tracking-[0.2em] uppercase">
          Creative Ideas &bull; Powerful Stories &bull; Measurable Growth
        </div>

        {/* Supporting Paragraph */}
        <p className="max-w-2xl mx-auto text-sm sm:text-base md:text-lg text-zinc-300 font-normal leading-relaxed">
          We bring together cinema-grade production, luxury visual storytelling, and high-margin direct booking funnels for premier resorts, boutique cafes, and lifestyle brands.
        </p>

        {/* THE PING BUTTONS (REACHWISE / FRAMER ARCHITECTURE) */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-5 pt-2">
          {/* Primary Ping Button with rolling label and +1 pink notification dot */}
          <PingButton
            href="/#featured-work"
            label="Explore Selected Work"
            variant="solid"
          />

          {/* Secondary Showreel Button */}
          <button
            type="button"
            onClick={() => setShowreelOpen(true)}
            className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-3.5 text-sm font-bold text-white bg-white/[0.05] hover:bg-white/[0.1] rounded-full border border-white/[0.12] transition-all duration-300 group backdrop-blur-xl shadow-[inset_0_1px_0_0_rgba(255,255,255,0.12)] min-h-[54px]"
          >
            <div className="w-6 h-6 rounded-full bg-[#703fed] flex items-center justify-center mr-2.5 transition-transform group-hover:scale-110 shadow-[0_0_12px_rgba(112,63,237,0.6)]">
              <Play className="w-3 h-3 fill-white text-white ml-0.5" />
            </div>
            <span>Watch 2026 Showreel</span>
          </button>
        </div>

        {/* HARDWARE CINEMA MONITOR BEZEL WITH ORBITING REACH CHIPS */}
        <div className="pt-8 max-w-5xl mx-auto relative group">
          {/* Ambient Video Glow Dispersion */}
          <div className="absolute -inset-2 bg-gradient-to-r from-[#703fed]/35 via-[#bfaeff]/25 to-[#703fed]/35 rounded-[44px] blur-2xl opacity-60 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

          {/* FLOATING REACHWISE NOTIFICATION CHIPS AROUND THE BEZEL */}
          <div className="hidden lg:block absolute -top-4 -left-6 z-30 pointer-events-none">
            <span className="rwh-chip">
              <i className="rwh-chip-p" />
              <b className="rwh-chip-i">
                <Heart className="w-3 h-3 fill-rose-400 text-rose-400" />
              </b>
              <span className="font-mono">1.4M views on Amber reel</span>
            </span>
          </div>

          <div className="hidden lg:block absolute -top-4 -right-6 z-30 pointer-events-none">
            <span className="rwh-chip" style={{ animationDelay: "1.5s" }}>
              <i className="rwh-chip-p" />
              <b className="rwh-chip-i">
                <Star className="w-3 h-3 fill-amber-300 text-amber-300" />
              </b>
              <span className="font-mono">New 5-star resort review</span>
            </span>
          </div>

          <div className="hidden lg:block absolute -bottom-5 -right-4 z-30 pointer-events-none">
            <span className="rwh-chip" style={{ animationDelay: "0.8s" }}>
              <i className="rwh-chip-p" />
              <b className="rwh-chip-i">
                <TrendingUp className="w-3 h-3 text-emerald-300" />
              </b>
              <span className="font-mono">+340% WhatsApp direct surge</span>
            </span>
          </div>

          {/* Outer Hardware Chassis Frame */}
          <div className="relative rounded-[32px] sm:rounded-[40px] p-2.5 sm:p-3.5 bg-gradient-to-b from-[#1a1932] via-[#0d0d1a] to-[#07070e] border border-white/15 shadow-[0_30px_90px_rgba(0,0,0,0.9),0_0_60px_rgba(112,63,237,0.25)]">
            {/* Inner Screen Viewport */}
            <div className="relative rounded-[22px] sm:rounded-[30px] overflow-hidden bg-black aspect-[16/9] w-full border border-white/10">
              <video
                autoPlay
                loop
                muted
                playsInline
                poster="/assets/projects/amber-resort/DSC07010.jpg"
                className="w-full h-full object-cover filter brightness-[0.96] contrast-105"
              >
                <source src="/assets/videos/hero-cinematic.mp4" type="video/mp4" />
              </video>

              {/* Cinematic Vignette */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/50 pointer-events-none" />

              {/* TOP STUDIO HUD BAR */}
              <div className="absolute top-3 sm:top-4 left-3 sm:left-4 right-3 sm:right-4 z-20 flex items-center justify-between pointer-events-none">
                {/* Left: REC Status & Timecode */}
                <div className="flex items-center space-x-2.5 px-3 py-1.5 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-white text-[10px] sm:text-xs font-mono">
                  <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse shadow-[0_0_8px_#f43f5e]" />
                  <span className="font-bold tracking-wider text-rose-300">REC</span>
                  <span className="text-zinc-500">&bull;</span>
                  <span className="text-zinc-200">00:01:24:18</span>
                  <span className="hidden md:inline text-zinc-500">&bull;</span>
                  <span className="hidden md:inline text-[#d3c2ff]">4K DCI</span>
                </div>

                {/* Center: Live Equalizer Audio Level Bars */}
                <div className="hidden sm:flex items-center space-x-1 px-3 py-1.5 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-[10px] font-mono text-zinc-300">
                  <span className="text-[9px] uppercase tracking-wider text-zinc-400 mr-1.5">Audio 48kHz</span>
                  <div className="flex items-end space-x-0.5 h-3">
                    <span className="w-1 bg-[#703fed] rounded-full animate-equalizer-1" />
                    <span className="w-1 bg-[#8c5ff8] rounded-full animate-equalizer-2" />
                    <span className="w-1 bg-[#bfaeff] rounded-full animate-equalizer-3" />
                    <span className="w-1 bg-[#703fed] rounded-full animate-equalizer-4" />
                  </div>
                </div>

                {/* Right: Master Codec Pill */}
                <div className="flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-[10px] sm:text-xs font-mono text-zinc-300">
                  <span className="text-[#bfaeff]">PRORES 422 HQ</span>
                </div>
              </div>

              {/* CENTER EXPANSIVE FROSTED GLASS PLAY DISK */}
              <div className="absolute inset-0 flex items-center justify-center z-20">
                <button
                  type="button"
                  onClick={() => setShowreelOpen(true)}
                  className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-white/15 hover:bg-[#703fed] backdrop-blur-xl border border-white/25 hover:border-white/40 flex items-center justify-center text-white shadow-[0_0_50px_rgba(112,63,237,0.6)] transition-all duration-300 hover:scale-110 active:scale-95 group/play"
                  aria-label="Play 2026 Showreel in 4K"
                >
                  <Play className="w-6 h-6 sm:w-7 sm:h-7 fill-white ml-1 text-white group-hover/play:scale-110 transition-transform" />
                </button>
              </div>

              {/* BOTTOM STUDIO HUD BAR */}
              <div className="absolute bottom-3 sm:bottom-4 left-3 sm:left-4 right-3 sm:right-4 z-20 flex items-center justify-between">
                {/* Left: Active Production Metadata */}
                <div className="flex items-center space-x-2 px-3 sm:px-3.5 py-1.5 rounded-full bg-black/70 backdrop-blur-md border border-white/10 text-white text-[10px] sm:text-xs font-mono">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#703fed]" />
                  <span className="font-semibold text-zinc-200">Amber Resort & Villas</span>
                  <span className="hidden md:inline text-zinc-500">&bull;</span>
                  <span className="hidden md:inline text-zinc-400">11.6854° N, 76.1320° E</span>
                </div>

                {/* Right: Interactive Sound Switch */}
                <button
                  type="button"
                  onClick={() => setShowreelOpen(true)}
                  className="flex items-center space-x-1.5 px-3 sm:px-3.5 py-1.5 rounded-full bg-[#703fed]/80 hover:bg-[#703fed] backdrop-blur-md text-white text-[10px] sm:text-xs font-mono font-medium transition-colors shadow-[0_0_20px_rgba(112,63,237,0.4)]"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>Watch with Sound</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Subtle Scroll Indicator */}
        <div className="pt-4 flex flex-col items-center justify-center space-y-1.5 opacity-60 hover:opacity-100 transition-opacity">
          <span className="text-[10px] uppercase tracking-[0.2em] text-zinc-400 font-mono">
            Scroll to explore
          </span>
          <ChevronDown className="w-3.5 h-3.5 text-[#703fed] animate-bounce" />
        </div>
      </div>

      <VideoModal
        isOpen={showreelOpen}
        onClose={() => setShowreelOpen(false)}
        videoSrc="/assets/videos/amber-showreel.mp4"
        title="KODE Productions — Cinematic Hospitality Showreel"
      />
    </section>
  );
}

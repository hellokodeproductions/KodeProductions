"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  Play,
  Sparkles,
  ChevronDown,
  Volume2,
  TrendingUp,
  Award,
  Film,
  MessageCircle,
} from "lucide-react";
import VideoModal from "./VideoModal";

export default function HeroSection() {
  const [showreelOpen, setShowreelOpen] = useState(false);

  return (
    <section className="relative min-h-screen flex flex-col justify-center pt-32 pb-20 overflow-hidden bg-[#07070d]">
      {/* Background Ambient Radial Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-[#703fed]/15 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute top-1/2 right-10 w-[400px] h-[400px] bg-[#1e1e35]/30 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
        {/* Floating Status Pill Badge (Growdio & Viral SMA style) */}
        <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] backdrop-blur-md shadow-[0_0_20px_rgba(112,63,237,0.2)]">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
          </span>
          <span className="text-xs sm:text-sm font-semibold tracking-widest text-[#bfaeff] uppercase font-mono">
            KODE PRODUCTIONS &bull; THE HOUSE OF CREATIVES
          </span>
        </div>

        {/* Oversized Magnetik Headline */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight font-heading leading-[1.04] text-white">
          WE CREATE BRANDS THAT <br className="hidden sm:inline" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-[#d3c2ff] to-[#703fed]">
            MOVE BUSINESSES
          </span>{" "}
          FORWARD.
        </h1>

        {/* Alternative Tagline Pill */}
        <div className="text-xs sm:text-sm font-mono text-[#bfaeff] font-medium tracking-widest uppercase">
          Creative Ideas &bull; Powerful Stories &bull; Measurable Growth
        </div>

        {/* Supporting Paragraph */}
        <p className="max-w-3xl mx-auto text-sm sm:text-base md:text-lg text-zinc-300 font-normal leading-relaxed">
          We combine cinematic production, strategic marketing, and performance-driven execution to help luxury resorts, cafes, and hospitality businesses attract the right audience, generate qualified leads, and accelerate bookings.
        </p>

        {/* Action Button Row (Growdio + Overtake Style) */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-5 pt-2">
          <a
            href="#featured-work"
            className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 text-sm font-bold text-white bg-[#703fed] hover:bg-[#8352ff] rounded-full shadow-[0_0_35px_rgba(112,63,237,0.5)] hover:shadow-[0_0_45px_rgba(112,63,237,0.8)] transition-all duration-300 group"
          >
            <span>Explore Selected Work</span>
            <ArrowUpRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>

          <button
            type="button"
            onClick={() => setShowreelOpen(true)}
            className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-4 text-sm font-bold text-white bg-white/[0.05] hover:bg-white/[0.1] rounded-full border border-white/[0.12] transition-all duration-300 group backdrop-blur-md"
          >
            <div className="w-6 h-6 rounded-full bg-[#703fed] flex items-center justify-center mr-2.5 transition-transform group-hover:scale-110">
              <Play className="w-3 h-3 fill-white text-white ml-0.5" />
            </div>
            <span>Watch 2026 Showreel</span>
          </button>

          <a
            href="https://wa.me/919746304568?text=Hello%20KODE%20Productions!%20I%20would%20like%20to%20discuss%20a%20project."
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-4 text-sm font-semibold text-emerald-400 hover:text-white bg-emerald-500/10 hover:bg-emerald-500/20 rounded-full border border-emerald-500/30 transition-all"
          >
            <MessageCircle className="w-4 h-4 mr-2 text-emerald-400" />
            Quick WhatsApp
          </a>
        </div>

        {/* FLOATING 16:9 CINEMATIC BEZEL SHOWCASE (Overtake & Predictable Papaya Style) */}
        <div className="pt-10 max-w-5xl mx-auto relative group">
          {/* Subtle Ambient Glow Behind Player */}
          <div className="absolute -inset-1 bg-gradient-to-r from-[#703fed]/40 via-[#bfaeff]/30 to-[#703fed]/40 rounded-[34px] blur-xl opacity-70 group-hover:opacity-100 transition-opacity duration-500" />

          <div className="relative rounded-[32px] overflow-hidden bg-[#0c0c18] border-2 border-white/[0.15] shadow-[0_25px_70px_rgba(0,0,0,0.8)] aspect-[16/9] w-full">
            <video
              autoPlay
              loop
              muted
              playsInline
              poster="/assets/projects/amber-resort/DSC07010.jpg"
              className="w-full h-full object-cover filter brightness-95 contrast-105"
            >
              <source src="/assets/videos/hero-cinematic.mp4" type="video/mp4" />
            </video>

            {/* Dark Vignette Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/30 pointer-events-none" />

            {/* Floating Top-Left Micro Badge */}
            <div className="absolute top-4 left-4 z-10 flex items-center space-x-2 px-3 py-1.5 rounded-full bg-black/60 backdrop-blur-md text-white border border-white/10 text-xs font-mono">
              <span className="w-2 h-2 rounded-full bg-[#703fed] animate-pulse" />
              <span>4K Cinema Rig & FPV Drone</span>
            </div>

            {/* Floating Top-Right Micro Badge */}
            <div className="absolute top-4 right-4 z-10 hidden sm:flex items-center space-x-2 px-3 py-1.5 rounded-full bg-black/60 backdrop-blur-md text-white border border-white/10 text-xs font-mono">
              <Award className="w-3.5 h-3.5 text-[#bfaeff]" />
              <span>Wayanad Amber Resort — Original Shoot</span>
            </div>

            {/* Center Play Button Overlay on Hover */}
            <div className="absolute inset-0 flex items-center justify-center z-10">
              <button
                type="button"
                onClick={() => setShowreelOpen(true)}
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#703fed]/90 hover:bg-[#8352ff] backdrop-blur-md border border-white/20 flex items-center justify-center text-white shadow-[0_0_40px_rgba(112,63,237,0.7)] transition-transform duration-300 hover:scale-110 active:scale-95 group/btn"
                aria-label="Play showreel with sound"
              >
                <Play className="w-6 h-6 sm:w-8 sm:h-8 fill-white ml-1 text-white group-hover/btn:scale-105 transition-transform" />
              </button>
            </div>

            {/* Floating Bottom Left Stat Badge */}
            <div className="absolute bottom-4 left-4 z-10 flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-black/70 backdrop-blur-md text-white border border-white/10 text-xs font-mono">
              <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
              <span>3.8x Direct Booking Surge</span>
            </div>

            {/* Floating Bottom Right Sound Prompt */}
            <button
              type="button"
              onClick={() => setShowreelOpen(true)}
              className="absolute bottom-4 right-4 z-10 flex items-center space-x-1.5 px-3.5 py-1.5 rounded-full bg-[#703fed]/80 hover:bg-[#703fed] backdrop-blur-md text-white text-xs font-mono font-medium transition-colors"
            >
              <Volume2 className="w-3.5 h-3.5" />
              <span>Watch with Sound</span>
            </button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="pt-6 flex flex-col items-center justify-center space-y-2 opacity-60 hover:opacity-100 transition-opacity">
          <span className="text-[10px] uppercase tracking-widest text-zinc-400 font-mono">
            Scroll to explore
          </span>
          <ChevronDown className="w-4 h-4 text-[#703fed] animate-bounce" />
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

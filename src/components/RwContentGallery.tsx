"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Play, Volume2, ArrowUpRight, Sparkles, Film } from "lucide-react";
import VideoModal from "./VideoModal";

interface ReelItem {
  id: string;
  client: string;
  location: string;
  title: string;
  views: string;
  roas: string;
  audioTrack: string;
  image: string;
  category: string;
}

const reels: ReelItem[] = [
  {
    id: "amber-reel-1",
    client: "Amber Resort",
    location: "Wayanad",
    title: "Twilight Pool Villa Cinematic Tour",
    views: "1.4M Views",
    roas: "6.8× ROAS",
    audioTrack: "Original Score · 48kHz",
    image: "/assets/projects/amber-resort/DSC07010.jpg",
    category: "4K CINEMA REEL",
  },
  {
    id: "silent-slopes-reel",
    client: "Silent Slopes",
    location: "Western Ghats",
    title: "Monsoon Rainforest Sanctuary Reveal",
    views: "980k Views",
    roas: "5.4× ROAS",
    audioTrack: "Sensory Audio Mastering",
    image: "/assets/projects/silent-slopes/DSC07110.jpg",
    category: "DRONE CINEMATOGRAPHY",
  },
  {
    id: "sukoon-cafe-reel",
    client: "Sukoon Cafe",
    location: "Calicut",
    title: "Artisanal Pour-Over & Pastry Macro",
    views: "850k Views",
    roas: "+340% Footfall",
    audioTrack: "Ambient Cafe Soundscape",
    image: "/assets/projects/cafes/cafe-ambience.jpg",
    category: "VIRAL FOOD REEL",
  },
  {
    id: "terrawoods-reel",
    client: "Terrawoods Estate",
    location: "Kerala Hills",
    title: "Private Mountain Estate Aerial Walkthrough",
    views: "640k Views",
    roas: "₹38L Revenue",
    audioTrack: "Binaural Nature Audio",
    image: "/assets/projects/property/terrawoods-1.jpg",
    category: "HNW ARCHITECTURE",
  },
];

export default function RwContentGallery() {
  const [videoModalOpen, setVideoModalOpen] = useState(false);

  return (
    <section className="relative bg-[#07070d] text-white py-24 sm:py-32 px-4 sm:px-6 lg:px-8 border-t border-white/[0.08] overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[850px] h-[500px] bg-[#703fed]/10 blur-[170px] pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-12 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-4 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.06] border border-white/10 text-xs font-mono font-bold tracking-[0.16em] uppercase text-[#bfaeff]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#8c5ff8] animate-ping" />
              (06) SOCIAL CONTENT GALLERY
            </div>
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black font-heading tracking-tight leading-[1.02] text-white">
              Content that stops the{" "}
              <span className="inline-block bg-gradient-to-r from-[#703fed] to-[#8c5ff8] text-white px-3 py-0.5 rounded-[0.2em] shadow-[0_0_25px_rgba(112,63,237,0.45)]">
                scroll cold.
              </span>
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base text-zinc-400 leading-relaxed">
            9:16 vertical short-form films engineered for mobile attention spans, sensory hooks, and immediate direct bookings.
          </p>
        </div>

        {/* 4-Card Vertical Reel Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {reels.map((reel) => (
            <div
              key={reel.id}
              onClick={() => setVideoModalOpen(true)}
              className="group relative rounded-3xl overflow-hidden aspect-[4/5] sm:aspect-[9/16] bg-[#0c0c18] border border-white/10 hover:border-[#703fed]/70 transition-all duration-500 cursor-pointer shadow-[0_20px_50px_rgba(0,0,0,0.6)] flex flex-col justify-between p-5"
            >
              {/* Background Poster Image */}
              <Image
                src={reel.image}
                alt={reel.title}
                fill
                sizes="(max-width: 768px) 100vw, 25vw"
                className="object-cover opacity-75 group-hover:opacity-90 group-hover:scale-105 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-black/60 pointer-events-none" />

              {/* Top Meta Bar */}
              <div className="relative z-10 flex flex-wrap items-center justify-between gap-1.5">
                <span className="px-2.5 py-1 rounded-md bg-black/60 backdrop-blur-md border border-white/10 text-[10px] font-mono text-[#bfaeff] font-bold">
                  {reel.category}
                </span>
                <span className="px-2.5 py-1 rounded-full bg-[#703fed]/80 backdrop-blur-md text-[10px] font-mono text-white font-bold shadow-[0_0_15px_rgba(112,63,237,0.5)]">
                  {reel.views}
                </span>
              </div>

              {/* Center Play Disk */}
              <div className="relative z-10 my-auto flex justify-center">
                <div className="w-14 h-14 rounded-full bg-white/20 group-hover:bg-[#703fed] backdrop-blur-xl border border-white/30 flex items-center justify-center text-white transition-all duration-300 group-hover:scale-110 shadow-[0_0_30px_rgba(112,63,237,0.6)]">
                  <Play className="w-5 h-5 fill-white ml-0.5" />
                </div>
              </div>

              {/* Bottom Content */}
              <div className="relative z-10 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-1.5 text-[11px] font-mono text-zinc-300">
                  <span>{reel.client} · {reel.location}</span>
                  <span className="text-emerald-400 font-bold">{reel.roas}</span>
                </div>
                <h4 className="font-heading font-bold text-base text-white line-clamp-2 leading-snug group-hover:text-[#bfaeff] transition-colors">
                  {reel.title}
                </h4>
                <div className="pt-1 flex items-center gap-1.5 text-[10px] font-mono text-zinc-400">
                  <Volume2 className="w-3 h-3 text-[#bfaeff]" />
                  <span>{reel.audioTrack}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Banner */}
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/10 text-xs font-mono text-zinc-400">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span>All short-form assets delivered color-graded in Apple ProRes 422 HQ &amp; Rec.709</span>
          </div>
          <button
            type="button"
            onClick={() => setVideoModalOpen(true)}
            className="inline-flex items-center justify-center gap-2 min-h-[42px] px-4 py-2 rounded-full bg-white/[0.06] hover:bg-[#703fed] border border-white/10 text-[#bfaeff] hover:text-white transition-all"
          >
            <span>Watch Full 2026 Showreel</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <VideoModal
        isOpen={videoModalOpen}
        onClose={() => setVideoModalOpen(false)}
        videoSrc="/assets/videos/amber-showreel.mp4"
        title="KODE Productions — 4K Resort Cinema Showreel"
      />
    </section>
  );
}

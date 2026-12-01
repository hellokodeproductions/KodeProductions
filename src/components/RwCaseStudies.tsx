"use client";

import React, { useState, useRef, useCallback } from "react";
import Image from "next/image";
import { ArrowUpRight, TrendingUp, Sparkles, Film, Compass, ChevronLeft, ChevronRight } from "lucide-react";

interface CaseStudy {
  id: string;
  client: string;
  location: string;
  year: string;
  category: string;
  headline: string;
  subhead: string;
  description: string;
  channels: string[];
  metrics: { label: string; value: string }[];
  beforeImage: string;
  afterImage: string;
  beforeLabel: string;
  afterLabel: string;
  href: string;
}

const caseStudies: CaseStudy[] = [
  {
    id: "amber-resort",
    client: "Amber Resort & Private Pool Villas",
    location: "Wayanad, Kerala",
    year: "2025",
    category: "LUXURY HOSPITALITY",
    headline: 'From 12% to 64% Direct Bookings with Cinema Storytelling',
    subhead: "Recovering ₹34L in direct reservations without paying OTA commissions.",
    description:
      "Amber Resort was trapped in the 22% OTA commission trap with low-margin occupancy. We produced cinema 4K anamorphic films, twilight villa drone sweeps, and launched a direct WhatsApp reservation funnel targeting Bangalore luxury travelers.",
    channels: ["Cinema 4K", "Drone Survey", "Direct Funnel", "Meta Ads"],
    metrics: [
      { label: "Direct Bookings", value: "+340%" },
      { label: "Return on Ad Spend", value: "6.8×" },
      { label: "Avg Booking Value", value: "₹48,000" },
      { label: "Commission Saved", value: "₹34L" },
    ],
    beforeImage: "/assets/projects/amber-resort/DSC07034.jpg",
    afterImage: "/assets/projects/amber-resort/DSC07010.jpg",
    beforeLabel: "BEFORE KODE: Standard OTA snapshot (12% direct)",
    afterLabel: "AFTER KODE: 4K Anamorphic Cinema (64% direct)",
    href: "/projects/amber-resort-wayanad",
  },
  {
    id: "silent-slopes",
    client: "Silent Slopes Eco Retreat",
    location: "Western Ghats, Kerala",
    year: "2025",
    category: "ECO LUXURY",
    headline: '1.4M Organic Views & 180+ Weekend Direct Reservations',
    subhead: "Transforming an secluded rainforest sanctuary into a sold-out destination.",
    description:
      "We captured mist-covered aerial valleys, sensory sound design, and designed an editorial direct inquiry engine that captured verified weekend escapists from Kochi, Calicut, and Bangalore.",
    channels: ["Aerial Drone", "Sensory Audio", "Meta Ads", "Brand Identity"],
    metrics: [
      { label: "Organic Views", value: "1.4M+" },
      { label: "Direct Leads", value: "180+" },
      { label: "Weekend Occupancy", value: "98%" },
      { label: "ROAS Surge", value: "5.4×" },
    ],
    beforeImage: "/assets/projects/silent-slopes/DSC07138.jpg",
    afterImage: "/assets/projects/silent-slopes/DSC07110.jpg",
    beforeLabel: "BEFORE KODE: Overlooked hidden retreat",
    afterLabel: "AFTER KODE: 1.4M Viral Views & Sold-Out",
    href: "/projects/silent-slopes-resort",
  },
  {
    id: "terrawoods",
    client: "Terrawoods Private Living Estate",
    location: "Kerala Hills",
    year: "2025",
    category: "PRIVATE RESIDENCES",
    headline: '₹38,00,000 in Direct High-Net-Worth Stays Retained',
    subhead: "Zero OTA listing. 100% private invitation and direct booking engine.",
    description:
      "Exclusive property photography, twilight drone topography surveys, and precision Google & Meta search funnels targeting high-net-worth families.",
    channels: ["Architectural 4K", "Licensed Drone", "HNW Meta Ads", "Private Web"],
    metrics: [
      { label: "Direct Revenue", value: "₹38L" },
      { label: "OTA Commission Paid", value: "₹0" },
      { label: "Avg Guest Stay", value: "3.2 Nights" },
      { label: "Verified Inquiries", value: "94" },
    ],
    beforeImage: "/assets/projects/property/terrawoods-2.jpg",
    afterImage: "/assets/projects/property/terrawoods-1.jpg",
    beforeLabel: "BEFORE KODE: Zero digital footprint",
    afterLabel: "AFTER KODE: ₹38L Direct HNW Bookings",
    href: "/projects/terrawoods-estate",
  },
  {
    id: "sukoon-cafe",
    client: "Sukoon Artisanal Bistro & Specialty Cafe",
    location: "Calicut, Kerala",
    year: "2025",
    category: "CULINARY & DINING",
    headline: 'Viral Food Reels Driving 340% Daily Footfall Surge',
    subhead: "From local neighborhood cafe to the region's most trending dining hotspot.",
    description:
      "Sensory culinary macro cinematography, signature coffee brewing reels, and localized geotargeted Meta ad campaigns that generated lines out the door.",
    channels: ["Macro Food 4K", "Viral Reels", "Local Meta Ads", "Menu Branding"],
    metrics: [
      { label: "Footfall Surge", value: "+340%" },
      { label: "Reel Reach", value: "850k" },
      { label: "Weekend Wait Time", value: "45m" },
      { label: "Avg Table Spend", value: "+42%" },
    ],
    beforeImage: "/assets/projects/cafes/DSC07044.jpg",
    afterImage: "/assets/projects/cafes/cafe-ambience.jpg",
    beforeLabel: "BEFORE KODE: Low weekday footfall",
    afterLabel: "AFTER KODE: +340% Footfall & 850k Reach",
    href: "/pricing#cafe-production",
  },
];

export default function RwCaseStudies() {
  const [activeTab, setActiveTab] = useState("amber-resort");
  const [sliderPos, setSliderPos] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const activeCase = caseStudies.find((c) => c.id === activeTab) || caseStudies[0];

  const handleMove = useCallback(
    (clientX: number) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const x = clientX - rect.left;
      const pos = Math.max(0, Math.min(100, (x / rect.width) * 100));
      setSliderPos(pos);
    },
    []
  );

  const handleTouchMove = (e: React.TouchEvent) => {
    if (e.touches[0]) handleMove(e.touches[0].clientX);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging) handleMove(e.clientX);
  };

  return (
    <section id="case-studies" className="relative bg-[#07070d] text-white py-24 sm:py-32 px-4 sm:px-6 lg:px-8 border-t border-white/[0.08] overflow-hidden">
      {/* Fallback anchors for direct navigation */}
      <div id="work" className="absolute -top-24 pointer-events-none" />
      <div id="featured-work" className="absolute -top-24 pointer-events-none" />
      {/* Background Subtle Violet Ambient Glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[500px] bg-[#703fed]/12 blur-[170px] pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-12 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-4 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.06] border border-white/10 text-xs font-mono font-bold tracking-[0.16em] uppercase text-[#bfaeff]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#8c5ff8] animate-ping" />
              (03) CASE STUDIES
            </div>
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black font-heading tracking-tight leading-[1.02] text-white">
              Results you can{" "}
              <span className="inline-block bg-gradient-to-r from-[#703fed] to-[#8c5ff8] text-white px-3 py-0.5 rounded-[0.2em] shadow-[0_0_25px_rgba(112,63,237,0.45)]">
                count on.
              </span>
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base text-zinc-400 leading-relaxed">
            Four verified resort transformations. One habit: we measure real bookings, direct inquiries, and recovered OTA commissions.
          </p>
        </div>

        {/* Tab Selector Buttons */}
        <div className="flex flex-wrap lg:flex-nowrap items-center gap-2 lg:overflow-x-auto pb-3 scrollbar-none border-b border-white/[0.08]">
          {caseStudies.map((cs) => {
            const isSelected = cs.id === activeTab;
            return (
              <button
                key={cs.id}
                type="button"
                onClick={() => {
                  setActiveTab(cs.id);
                  setSliderPos(50);
                }}
                className={`min-h-[42px] px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-mono font-bold transition-all duration-300 text-left sm:whitespace-nowrap max-w-full flex flex-wrap sm:flex-nowrap items-center gap-1.5 sm:gap-2 ${
                  isSelected
                    ? "bg-[#703fed] text-white shadow-[0_0_20px_rgba(112,63,237,0.5)] border border-[#8c5ff8]"
                    : "bg-white/[0.04] text-zinc-400 hover:text-white hover:bg-white/[0.08] border border-white/[0.06]"
                }`}
              >
                <span>{cs.client.split("&")[0].trim()}</span>
                <span className="text-[10px] opacity-70">({cs.location.split(",")[0]})</span>
              </button>
            );
          })}
        </div>

        {/* Interactive Before / After Comparison Showcase */}
        <div className="space-y-8">
          {/* Draggable Slider Container */}
          <div
            ref={containerRef}
            onMouseDown={() => setIsDragging(true)}
            onMouseUp={() => setIsDragging(false)}
            onMouseLeave={() => setIsDragging(false)}
            onMouseMove={handleMouseMove}
            onTouchMove={handleTouchMove}
            className="relative w-full aspect-[4/3] sm:aspect-[16/9] lg:aspect-[21/9] rounded-2xl sm:rounded-3xl overflow-hidden border border-white/10 select-none touch-pan-y cursor-ew-resize shadow-[0_30px_90px_rgba(0,0,0,0.8)]"
          >
            {/* Background Full Image: AFTER (High-Quality Cinema Grade) */}
            <div className="absolute inset-0">
              <Image
                src={activeCase.afterImage}
                alt={activeCase.afterLabel}
                fill
                sizes="(max-width: 1440px) 100vw, 1440px"
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30 pointer-events-none" />
            </div>

            {/* Foreground Clipped Image: BEFORE (Lower Contrast / Simulated Standard Listing) */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                clipPath: `inset(0 ${100 - sliderPos}% 0 0)`,
                WebkitClipPath: `inset(0 ${100 - sliderPos}% 0 0)`,
              }}
            >
              <Image
                src={activeCase.beforeImage}
                alt={activeCase.beforeLabel}
                fill
                sizes="(max-width: 1440px) 100vw, 1440px"
                className="object-cover filter contrast-[0.85] brightness-[0.9] saturate-[0.8]"
              />
              <div className="absolute inset-0 bg-black/40 pointer-events-none" />
            </div>

            {/* Split Line & Draggable Handle */}
            <div
              className="absolute top-0 bottom-0 w-0.5 bg-white shadow-[0_0_15px_rgba(255,255,255,0.8)] pointer-events-none"
              style={{ left: `${sliderPos}%` }}
            >
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-[#0d0e10] border-2 border-white flex items-center justify-center text-white shadow-[0_0_25px_rgba(112,63,237,0.8)]">
                <div className="flex items-center gap-0.5">
                  <ChevronLeft className="w-3.5 h-3.5" />
                  <ChevronRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </div>

            {/* Top Badges */}
            <div className="flex flex-wrap items-center justify-between gap-2 absolute top-3 left-3 right-3 z-20 pointer-events-none">
              <span className="px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 text-[10px] sm:text-[11px] font-mono text-zinc-300 max-w-[48%] truncate">
                {activeCase.beforeLabel}
              </span>
              <span className="px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full bg-[#703fed]/90 backdrop-blur-md border border-white/20 text-[10px] sm:text-[11px] font-mono text-white font-bold shadow-[0_0_20px_rgba(112,63,237,0.5)] max-w-[48%] truncate">
                {activeCase.afterLabel}
              </span>
            </div>

            {/* Bottom Slider Hint */}
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 w-max max-w-[calc(100%-24px)] px-3.5 py-1.5 rounded-full bg-black/65 backdrop-blur-md border border-white/10 text-[10px] font-mono uppercase tracking-wider sm:tracking-widest text-zinc-200 whitespace-nowrap truncate pointer-events-none">
              ◀ Drag slider to compare ▶
            </div>
          </div>

          {/* Case Study Details Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pt-4">
            {/* Left Story & Channels (7 cols) */}
            <div className="lg:col-span-7 space-y-5">
              <div className="flex items-center gap-3">
                <span className="text-xs font-mono uppercase tracking-wider text-[#bfaeff] font-bold">
                  {activeCase.category} · {activeCase.year}
                </span>
                <span className="text-zinc-600">&bull;</span>
                <span className="text-xs font-mono text-zinc-400">
                  {activeCase.location}
                </span>
              </div>

              <h3 className="text-2xl sm:text-4xl font-black font-heading tracking-tight text-white leading-tight">
                {activeCase.headline}
              </h3>

              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                {activeCase.description}
              </p>

              {/* Channel Tags */}
              <div className="flex flex-wrap items-center gap-2 pt-2">
                {activeCase.channels.map((ch, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 rounded-full bg-white/[0.05] border border-white/10 text-xs font-mono text-zinc-300"
                  >
                    {ch}
                  </span>
                ))}
              </div>

              {/* Action Link */}
              <div className="pt-2">
                <a
                  href={activeCase.href}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#703fed] hover:bg-[#8352ff] text-white font-mono text-xs font-bold uppercase tracking-wider transition-all duration-300 shadow-[0_0_25px_rgba(112,63,237,0.4)]"
                >
                  <span>Read Full Case Study</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Right Metrics Cards (5 cols) */}
            <div className="lg:col-span-5 grid grid-cols-2 gap-4">
              {activeCase.metrics.map((m, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-2xl bg-[#0c0c18] border border-white/10 flex flex-col justify-between space-y-3"
                >
                  <span className="text-xs font-mono uppercase tracking-wider text-zinc-400">
                    {m.label}
                  </span>
                  <span className="text-2xl sm:text-3xl font-black font-heading text-white tracking-tight">
                    {m.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

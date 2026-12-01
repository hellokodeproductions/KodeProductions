"use client";

import React, { useState } from "react";
import { ArrowUpRight, Check, Plus, Minus, Film, Compass, Target, Layers, Sparkles } from "lucide-react";

interface ServiceItem {
  id: string;
  num: string;
  shortTitle: string;
  title: string;
  category: string;
  tagline: string;
  description: string;
  deliverables: string[];
  swatches: string[];
  turnaround: string;
  price: string;
  href: string;
  icon: any;
}

const servicesList: ServiceItem[] = [
  {
    id: "cinema",
    num: "01",
    shortTitle: "Resort Cinema",
    title: "Resort Cinema & 4K Films",
    category: "CREATIVE PRODUCTION",
    tagline: "Cinema-grade visual storytelling that makes luxury travelers book directly.",
    description: "Full-scale on-location production capturing architectural lighting, pool villa ambiance, and evocative sensory experiences.",
    deliverables: [
      "Cinema-Grade 4K Master Film (60–90s)",
      "10+ High-Impact Vertical Social Reels (9:16)",
      "40+ High-Res Architectural & Interior Stills",
      "Custom Sound Design & Color Grading",
      "Drone Aerial Sweeps & Location Shots",
    ],
    swatches: ["#07070D", "#703FED", "#8C5FF8", "#ECECEB"],
    turnaround: "3 days on location · 10 days delivery",
    price: "₹95,000",
    href: "/services/resort-hospitality-production",
    icon: Film,
  },
  {
    id: "drone",
    num: "02",
    shortTitle: "Drone & Aerial",
    title: "Licensed 4K Aerial Videography",
    category: "AERIAL CINEMATOGRAPHY",
    tagline: "Spectacular aerial perspectives of expansive estates, mountain retreats, and private villas.",
    description: "Licensed drone pilots executing golden-hour aerial sweeps, landscape mapping, and breathtaking property reveals.",
    deliverables: [
      "DGCA-Compliant Commercial Drone Pilots",
      "Golden-Hour & Twilight Aerial Stills",
      "Smooth 4K 60fps Landscape & Valley Sweeps",
      "Full Commercial Licensing & Copyright Release",
    ],
    swatches: ["#0D0E10", "#8C5FF8", "#BFAEFF", "#FFFFFF"],
    turnaround: "24-48 hours delivery",
    price: "₹45,000",
    href: "/services/resort-photography-videography",
    icon: Compass,
  },
  {
    id: "funnels",
    num: "03",
    shortTitle: "Direct Funnels",
    title: "Direct Booking Engine & Funnels",
    category: "REVENUE INFRASTRUCTURE",
    tagline: "Stop surrendering 22% OTA commission fees to MakeMyTrip and Booking.com.",
    description: "High-speed mobile landing pages and direct WhatsApp booking flows designed specifically to recover guest margins.",
    deliverables: [
      "Custom Direct Booking Microsite / Landing Page",
      "1-Click Direct WhatsApp Reservation Flow",
      "Meta Pixel & Server-Side Conversion API Setup",
      "Live OTA Commission Recovery Dashboard",
    ],
    swatches: ["#07070D", "#703FED", "#BFAEFF", "#ECECEB"],
    turnaround: "2 weeks to launch",
    price: "₹65,000",
    href: "/services/website-development",
    icon: Target,
  },
  {
    id: "branding",
    num: "04",
    shortTitle: "Brand Identity",
    title: "Hospitality Branding & Positioning",
    category: "IDENTITY & DESIGN",
    tagline: "Cohesive visual identity for boutique hotels, heritage villas, and culinary ventures.",
    description: "Distinctive logo design, typography systems, color guidelines, and guest-facing collateral that command premium rates.",
    deliverables: [
      "Property Narrative & Brand Positioning",
      "Master Logo, Monogram & Vector Suite",
      "Digital Typography System & Color Tokens",
      "Guest Collateral (Keycards, Menus, Signage)",
      "Social Media Content Kit & Templates",
    ],
    swatches: ["#141126", "#703FED", "#8C5FF8", "#FFFFFF"],
    turnaround: "3 weeks to launch",
    price: "₹55,000",
    href: "/services/branding-creative-strategy",
    icon: Layers,
  },
  {
    id: "ads",
    num: "05",
    shortTitle: "Paid Performance",
    title: "Meta & Google Direct Ads",
    category: "PERFORMANCE GROWTH",
    tagline: "Targeted advertising funnels bringing high-net-worth guests straight to your inquiry pipeline.",
    description: "Continuous testing of video creative, geo-targeting high-intent weekend escapists in Bangalore, Kochi, Calicut, and Hyderabad.",
    deliverables: [
      "Geo-Targeted Meta Ads (Instagram & Facebook)",
      "Google Search Intent Campaigns ('Resort in Wayanad')",
      "Custom Audience Retargeting for Past Guests",
      "Weekly CAC & Direct Inquiry Telemetry",
    ],
    swatches: ["#0D0E10", "#8C5FF8", "#703FED", "#ECECEB"],
    turnaround: "Continuous monthly scaling",
    price: "₹35,000 / mo",
    href: "/services/performance-marketing",
    icon: Sparkles,
  },
];

export default function RwServices() {
  const [activeId, setActiveId] = useState("cinema");
  const activeService = servicesList.find((s) => s.id === activeId) || servicesList[0];
  const activeIdx = servicesList.findIndex((s) => s.id === activeId);

  return (
    <section id="services" className="relative bg-[#ececeb] text-[#0d0e10] py-24 sm:py-32 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Top Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-4 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/[0.06] border border-black/10 text-xs font-mono font-bold tracking-[0.16em] uppercase text-[#0d0e10]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#703fed] animate-ping" />
              (02) WHAT WE DELIVER
            </div>
            <h2 className="text-[32px] sm:text-5xl lg:text-6xl font-black font-heading tracking-tight leading-[1.08] text-[#0d0e10]">
              Creative production &amp; growth channels{" "}
              <span className="inline box-decoration-clone bg-gradient-to-r from-[#703fed] to-[#8c5ff8] text-white px-2.5 sm:px-3 py-0.5 rounded-[0.18em] shadow-[0_0_25px_rgba(112,63,237,0.4)]">
                engineered for resorts.
              </span>
            </h2>
          </div>
          <div className="max-w-md space-y-4">
            <p className="text-sm sm:text-base text-[#68687a] leading-relaxed">
              Five core capabilities. Zero bloat. Every service delivers high-resolution cinema assets and direct booking infrastructure.
            </p>
            <a
              href="/services"
              className="inline-flex items-center gap-2.5 pl-4 pr-2 py-2 rounded-full border border-black/20 hover:bg-[#0d0e10] hover:text-white text-[#0d0e10] font-semibold text-xs sm:text-sm transition-all duration-300 group"
            >
              <span>Explore dedicated Services page</span>
              <span className="w-7 h-7 rounded-full bg-black/[0.06] group-hover:bg-[#703fed] text-current group-hover:text-white flex items-center justify-center transition-colors">
                <ArrowUpRight className="w-3.5 h-3.5" />
              </span>
            </a>
          </div>
        </div>

        {/* Desktop Interactive Expanding Drawer */}
        <div className="hidden lg:flex gap-3 h-[520px] w-full">
          {servicesList.map((srv) => {
            const isActive = srv.id === activeId;
            const Icon = srv.icon;

            return (
              <div
                key={srv.id}
                onClick={() => setActiveId(srv.id)}
                className={`relative rounded-3xl transition-all duration-700 cursor-pointer overflow-hidden flex flex-col justify-between p-7 border ${
                  isActive
                    ? "flex-[3.5] bg-[#0d0e10] text-white border-black shadow-[0_25px_60px_rgba(0,0,0,0.25)]"
                    : "flex-1 bg-white/70 hover:bg-white text-[#0d0e10] border-black/[0.08] hover:border-[#703fed]/40 shadow-sm"
                }`}
              >
                {isActive ? (
                  /* Expanded Content View */
                  <div className="flex flex-col justify-between h-full space-y-6">
                    {/* Top Row: Meta & Swatches */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-md bg-[#703fed]/30 text-[#bfaeff] border border-[#703fed]/40">
                          {srv.num}
                        </span>
                        <span className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                          {srv.category}
                        </span>
                      </div>

                      {/* Brand Swatches Preview */}
                      <div className="flex items-center gap-1.5 p-1 rounded-full bg-white/[0.06] border border-white/10">
                        {srv.swatches.map((color, idx) => (
                          <span
                            key={idx}
                            className="w-3.5 h-3.5 rounded-full border border-black/20"
                            style={{ backgroundColor: color }}
                            title={color}
                          />
                        ))}
                      </div>
                    </div>

                    {/* Middle: Title, Tagline & Deliverables */}
                    <div className="space-y-4">
                      <h3 className="text-2xl sm:text-3xl font-black font-heading tracking-tight text-white">
                        {srv.title}
                      </h3>
                      <p className="text-sm text-zinc-300 leading-relaxed max-w-xl">
                        {srv.description}
                      </p>

                      <div className="pt-2 grid grid-cols-1 xl:grid-cols-2 gap-2.5">
                        {srv.deliverables.map((item, idx) => (
                          <div key={idx} className="flex items-center gap-2 text-xs text-zinc-200">
                            <span className="w-4 h-4 rounded-full bg-[#703fed]/30 border border-[#703fed]/50 flex items-center justify-center shrink-0">
                              <Check className="w-2.5 h-2.5 text-[#bfaeff]" />
                            </span>
                            <span className="line-clamp-1">{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Bottom Action Strip */}
                    <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span className="text-[11px] font-mono uppercase tracking-wider px-3 py-1 rounded-full bg-[#703fed]/20 text-[#d3c2ff] border border-[#703fed]/30">
                          {srv.turnaround}
                        </span>
                        <span className="font-mono text-xs text-zinc-400">
                          FROM <strong className="text-white text-sm">{srv.price}</strong>
                        </span>
                      </div>

                      <a
                        href={srv.href}
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#703fed] to-[#8c5ff8] hover:from-[#8352ff] hover:to-[#9b72ff] text-white font-mono text-xs font-bold uppercase tracking-wider transition-all duration-300 shadow-[0_0_20px_rgba(112,63,237,0.5)]"
                      >
                        <span>Explore</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                ) : (
                  /* Collapsed Pill View */
                  <div className="flex flex-col justify-between items-center h-full py-2">
                    <span className="font-mono text-xs font-bold text-[#68687a]">
                      {srv.num}
                    </span>
                    <span className="[writing-mode:vertical-lr] rotate-180 font-heading font-black text-xl tracking-tight text-[#0d0e10]">
                      {srv.shortTitle}
                    </span>
                    <span className="w-8 h-8 rounded-full bg-black/[0.05] flex items-center justify-center text-[#0d0e10] group-hover:bg-[#703fed] group-hover:text-white transition-colors">
                      <Plus className="w-4 h-4" />
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Mobile Accordion View */}
        <div className="lg:hidden space-y-4">
          {servicesList.map((srv) => {
            const isExpanded = srv.id === activeId;

            return (
              <div
                key={srv.id}
                className="rounded-2xl border border-black/10 bg-white overflow-hidden transition-all duration-300 shadow-sm"
              >
                <button
                  type="button"
                  onClick={() => setActiveId(isExpanded ? "" : srv.id)}
                  className="w-full flex items-center justify-between p-5 text-left"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-black/5 text-[#703fed]">
                      {srv.num}
                    </span>
                    <span className="font-heading font-bold text-lg text-[#0d0e10]">
                      {srv.shortTitle}
                    </span>
                  </div>
                  <span className="w-7 h-7 rounded-full bg-black/5 flex items-center justify-center text-[#0d0e10]">
                    {isExpanded ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                  </span>
                </button>

                {isExpanded && (
                  <div className="px-5 pb-6 pt-2 space-y-4 border-t border-black/5 bg-[#0d0e10] text-white">
                    <p className="text-xs text-zinc-300 leading-relaxed">
                      {srv.description}
                    </p>
                    <div className="space-y-2">
                      {srv.deliverables.map((item, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-xs text-zinc-200">
                          <Check className="w-3.5 h-3.5 text-[#bfaeff] shrink-0" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                    <div className="pt-3 border-t border-white/10 flex items-center justify-between">
                      <span className="font-mono text-xs text-zinc-400">
                        FROM <strong className="text-white text-sm">{srv.price}</strong>
                      </span>
                      <a
                        href={srv.href}
                        className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 rounded-full bg-[#703fed] text-white font-mono text-xs font-bold"
                      >
                        <span>Explore</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom Tracker Strip */}
        <div className="flex items-center justify-between pt-4 border-t border-black/10 text-xs font-mono text-[#68687a]">
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded bg-[#703fed]/15 text-[#703fed] font-bold">
              0{activeIdx + 1} / 0{servicesList.length}
            </span>
            <span className="uppercase tracking-wider font-semibold">
              {activeService.shortTitle}
            </span>
          </div>
          <span className="hidden sm:inline tracking-widest text-[11px] uppercase">
            Click or tap to switch service divisions
          </span>
        </div>
      </div>
    </section>
  );
}

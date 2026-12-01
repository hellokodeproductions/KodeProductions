"use client";

import React from "react";
import Image from "next/image";
import { Star, Quote, ArrowUpRight, CheckCircle2 } from "lucide-react";

interface Review {
  id: string;
  resort: string;
  location: string;
  author: string;
  role: string;
  avatar: string;
  rating: number;
  metric: string;
  metricLabel: string;
  quote: string;
}

const reviews: Review[] = [
  {
    id: "amber",
    resort: "Amber Resort & Pool Villas",
    location: "Wayanad",
    author: "Mathews Cherian",
    role: "Managing Director",
    avatar: "/assets/projects/amber-resort/DSC07052.jpg",
    rating: 5,
    metric: "+340%",
    metricLabel: "Direct Bookings Surge",
    quote:
      "Before KODE, we were giving away nearly a quarter of our revenue to MakeMyTrip and Booking.com. KODE's 4K cinematic film and direct WhatsApp campaign completely flipped our booking ratio — 64% of our guests now reserve directly with us.",
  },
  {
    id: "silent",
    resort: "Silent Slopes Eco Sanctuary",
    location: "Western Ghats",
    author: "Dr. Ananya Menon",
    role: "Proprietor & Conservationist",
    avatar: "/assets/projects/silent-slopes/DSC07125.jpg",
    rating: 5,
    metric: "1.4M+",
    metricLabel: "Organic Views on Reels",
    quote:
      "The cinematic drone cinematography and sound design captured our mist-covered forest in a way standard photography never could. Their video reels went viral across South India, and our weekend villas have been 98% occupied for six straight months.",
  },
  {
    id: "terrawoods",
    resort: "Terrawoods Estate",
    location: "Kerala Hills",
    author: "Rohit Varma",
    role: "Partner & Asset Manager",
    avatar: "/assets/projects/property/terrawoods-3.jpg",
    rating: 5,
    metric: "₹38,00,000",
    metricLabel: "Direct Revenue Retained",
    quote:
      "KODE is not an agency that sends vanity reports. Every single rupee we put into their performance campaigns translated into verified luxury inquiries. They are true masters of high-end resort storytelling.",
  },
  {
    id: "sukoon",
    resort: "Sukoon Artisanal Cafe",
    location: "Calicut",
    author: "Faris Rahman",
    role: "Founder & Head Roaster",
    avatar: "/assets/projects/cafes/DSC07063.jpg",
    rating: 5,
    metric: "+340%",
    metricLabel: "Daily Footfall Increase",
    quote:
      "The food reels they shot for our specialty coffee and artisanal bakery brought a massive influx of daily footfall. The production quality looks like an international cinema commercial.",
  },
];

export default function RwReviews() {
  return (
    <section className="relative bg-[#07070d] text-white py-24 sm:py-32 px-4 sm:px-6 lg:px-8 border-t border-white/[0.08] overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[550px] bg-[#703fed]/10 blur-[180px] pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-12 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-4 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.06] border border-white/10 text-xs font-mono font-bold tracking-[0.16em] uppercase text-[#bfaeff]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#8c5ff8] animate-ping" />
              (08) VERIFIED REVIEWS
            </div>
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black font-heading tracking-tight leading-[1.02] text-white">
              Trusted by founders &amp;{" "}
              <span className="inline-block bg-gradient-to-r from-[#703fed] to-[#8c5ff8] text-white px-3 py-0.5 rounded-[0.2em] shadow-[0_0_25px_rgba(112,63,237,0.45)]">
                resort owners.
              </span>
            </h2>
          </div>
          <div className="space-y-2 max-w-md">
            <div className="flex items-center gap-1.5 text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-400" />
              ))}
              <span className="ml-2 font-mono text-sm font-bold text-white">4.9 / 5.0</span>
            </div>
            <p className="text-sm text-zinc-400">
              Verified performance across 40+ luxury resorts, boutique villas, and dining brands in South India.
            </p>
          </div>
        </div>

        {/* 2x2 Testimonial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {reviews.map((rev) => (
            <div
              key={rev.id}
              className="group p-6 sm:p-8 rounded-3xl bg-[#0c0c18] border border-white/10 hover:border-[#703fed]/60 transition-all duration-500 flex flex-col justify-between space-y-6 shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
            >
              {/* Top Row: Metric & Stars */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="space-y-0.5">
                  <span className="text-2xl sm:text-3xl font-black font-heading text-white tracking-tight">
                    {rev.metric}
                  </span>
                  <p className="text-[11px] font-mono uppercase tracking-wider text-[#bfaeff]">
                    {rev.metricLabel}
                  </p>
                </div>
                <div className="flex items-center gap-1 text-amber-400 bg-white/[0.04] px-3 py-1 rounded-full border border-white/10">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                  ))}
                </div>
              </div>

              {/* Quote Body */}
              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed italic">
                &ldquo;{rev.quote}&rdquo;
              </p>

              {/* Author Footer */}
              <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="relative w-11 h-11 rounded-full overflow-hidden border border-white/20 shrink-0">
                    <Image
                      src={rev.avatar}
                      alt={rev.author}
                      fill
                      sizes="44px"
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-heading font-bold text-sm text-white truncate">
                      {rev.author}
                    </h4>
                    <p className="text-xs text-zinc-400">
                      {rev.role} &bull; <span className="text-zinc-300 font-medium">{rev.resort}</span>
                    </p>
                  </div>
                </div>
                <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest hidden sm:inline">
                  {rev.location}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

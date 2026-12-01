"use client";

import React from "react";
import Image from "next/image";
import { ArrowUpRight, BookOpen, Clock, Sparkles } from "lucide-react";

interface Article {
  slug: string;
  title: string;
  category: string;
  readTime: string;
  excerpt: string;
  image: string;
  date: string;
}

const articles: Article[] = [
  {
    slug: "cinematic-video-production-increases-direct-resort-bookings",
    title: "Why Cinematic Video Production Increases Direct Resort Bookings by 340%",
    category: "PRODUCTION STRATEGY",
    readTime: "5 min read",
    excerpt:
      "Standard phone video leaves money on the table. Discover how cinema optics, twilight drone sweeps, and anamorphic color grading convert luxury scrollers into high-paying direct guests.",
    image: "/assets/projects/amber-resort/amber-01.jpg",
    date: "Jan 2026",
  },
  {
    slug: "why-kerala-resorts-lose-revenue-on-otas-performance-marketing",
    title: "Why Kerala Resorts Lose 22% of Revenue on OTAs & How Direct Funnels Fix It",
    category: "COMMISSION RECOVERY",
    readTime: "7 min read",
    excerpt:
      "A breakdown of the true cost of MakeMyTrip and Booking.com commissions, and the exact step-by-step Meta ad and WhatsApp funnel architecture to recapture your margins.",
    image: "/assets/projects/silent-slopes/DSC07120.jpg",
    date: "Feb 2026",
  },
  {
    slug: "guide-to-cafe-food-photography-viral-reels",
    title: "The Playbook for Viral Food Reels & Driving Daily Cafe Footfall",
    category: "CULINARY VIRALITY",
    readTime: "4 min read",
    excerpt:
      "Sensory audio hooks, macro steam shots, and localized geo-fenced Meta campaigns that turn casual local foodies into consistent daily tables.",
    image: "/assets/projects/cafes/cafe-coffee.jpg",
    date: "Feb 2026",
  },
];

export default function RwInsights() {
  return (
    <section className="relative bg-[#ececeb] text-[#0d0e10] py-24 sm:py-32 px-4 sm:px-6 lg:px-8 border-t border-black/10 overflow-hidden">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-4 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/[0.06] border border-black/10 text-xs font-mono font-bold tracking-[0.16em] uppercase text-[#0d0e10]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#703fed] animate-ping" />
              (11) EDITORIAL INSIGHTS
            </div>
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black font-heading tracking-tight leading-[1.02] text-[#0d0e10]">
              Intelligence for hospitality{" "}
              <span className="inline-block bg-gradient-to-r from-[#703fed] to-[#8c5ff8] text-white px-3 py-0.5 rounded-[0.2em] shadow-[0_0_25px_rgba(112,63,237,0.4)]">
                decision-makers.
              </span>
            </h2>
          </div>
          <div className="space-y-3 max-w-md">
            <p className="text-sm sm:text-base text-[#68687a] leading-relaxed">
              Tactical guides on direct booking funnels, 4K resort cinematography, and recovering 22% OTA commissions.
            </p>
            <a
              href="/blog"
              className="inline-flex items-center gap-1.5 min-h-[42px] px-5 py-2.5 rounded-full bg-[#0d0e10] hover:bg-[#703fed] text-white font-mono text-xs font-bold uppercase transition-colors"
            >
              <span>Explore All Articles</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* 3-Article Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {articles.map((art) => (
            <a
              key={art.slug}
              href={`/blog/${art.slug}`}
              className="group rounded-3xl overflow-hidden bg-white border border-black/[0.08] hover:border-[#703fed]/60 p-5 flex flex-col justify-between space-y-5 transition-all duration-500 hover:shadow-[0_20px_40px_rgba(0,0,0,0.08)]"
            >
              {/* Feature Image */}
              <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden bg-[#0d0e10]">
                <Image
                  src={art.image}
                  alt={art.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-3 left-3">
                  <span className="px-2.5 py-1 rounded-md bg-black/75 backdrop-blur-md border border-white/10 text-[10px] font-mono text-white font-bold">
                    {art.category}
                  </span>
                </div>
              </div>

              {/* Title & Excerpt */}
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-[11px] font-mono text-[#68687a]">
                  <span>{art.date}</span>
                  <span>&bull;</span>
                  <span>{art.readTime}</span>
                </div>
                <h3 className="font-heading font-black text-xl text-[#0d0e10] group-hover:text-[#703fed] transition-colors leading-snug line-clamp-2">
                  {art.title}
                </h3>
                <p className="text-xs text-[#68687a] leading-relaxed line-clamp-3">
                  {art.excerpt}
                </p>
              </div>

              {/* Read Link */}
              <div className="pt-3 border-t border-black/[0.06] flex items-center justify-between text-xs font-mono font-bold text-[#703fed] group-hover:text-[#8c5ff8] transition-colors">
                <span>Read Article</span>
                <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

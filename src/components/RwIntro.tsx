"use client";

import React, { useRef, useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Sparkles, TrendingUp, ShieldCheck, Film, Compass } from "lucide-react";

interface RwIntroProps {
  eyebrow?: string;
  heading?: string;
  subtext?: string;
  btnLabel?: string;
  btnHref?: string;
}

export default function RwIntro({
  eyebrow = "(01) THE KODE ADVANTAGE",
  heading = "More Than Just Creative.|*Built for Measurable Growth*.",
  subtext = "At KODE Productions, we don't believe in vanity metrics or empty aesthetics. We combine cinematic resort storytelling with performance-engineered direct booking funnels so luxury properties command attention, capture qualified inquiries, and eliminate OTA commissions.",
  btnLabel = "Our Story & Team",
  btnHref = "/about",
}: RwIntroProps) {
  const [inView, setInView] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
        }
      },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const facts = [
    "Zero Guesswork Funnels",
    "4K Cinema Drone Fleet",
    "Wayanad & Kerala Specialists",
    "Direct Booking Systems",
    "Full-Stack Production + Paid Ads",
  ];

  const pillars = [
    {
      num: "01",
      tag: "CREATE",
      title: "Resort Cinema & Aerial Photography",
      desc: "Evocative 4K drone cinematography, architectural villa photography, and sensory food reels that captivate travelers in their social feeds.",
      badge: "4K 10-Bit Log",
      stat: "1.4M+ reach",
      icon: Film,
    },
    {
      num: "02",
      tag: "CONNECT",
      title: "High-Intent Meta & Google Funnels",
      desc: "Targeted paid traffic systems built specifically for luxury travel seekers, weekend escapists, and corporate retreat decision-makers.",
      badge: "6.8× ROAS",
      stat: "4.8% CTR",
      icon: TrendingUp,
    },
    {
      num: "03",
      tag: "CONVERT",
      title: "Direct Booking Engine & WhatsApp Funnel",
      desc: "Automated booking workflows and friction-free direct reservations that bypass 18–25% OTA commissions and put profits back into your property.",
      badge: "0% OTA Cut",
      stat: "₹48k Avg Ticket",
      icon: Compass,
    },
  ];

  // Parse heading pipes and asterisks for Reachwise highlighted italics
  const parts = heading.split("|");

  return (
    <section ref={ref} className="rwin relative bg-[#07070d] py-28 sm:py-36 border-t border-white/[0.06] overflow-hidden">
      {/* Background ambient radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-[#703fed]/12 blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top Header Grid */}
        <div className="rwin-top grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-end mb-16 sm:mb-20">
          <div className="lg:col-span-7 space-y-6">
            <span className="inline-flex items-center space-x-2 text-xs font-mono font-bold tracking-[0.2em] text-[#d4ff3a] uppercase bg-[#d4ff3a]/10 px-3 py-1 rounded-full border border-[#d4ff3a]/20">
              <span className="w-1.5 h-1.5 rounded-full bg-[#d4ff3a] animate-ping" />
              <span>{eyebrow}</span>
            </span>

            <h2 className={`text-4xl sm:text-6xl md:text-7xl font-black font-heading tracking-tight text-white leading-[1.02] ${inView ? "is-on" : ""}`}>
              {parts.map((p, i) => {
                if (p.includes("*")) {
                  const [before, midAndAfter] = p.split("*");
                  const [highlighted, after] = midAndAfter.split("*");
                  return (
                    <React.Fragment key={i}>
                      {before}
                      <span className="rw-it relative inline-block text-[#d4ff3a] font-black px-1 mx-1 italic">
                        <span className="relative z-10">{highlighted}</span>
                        <span
                          className={`absolute inset-0 bg-[#d4ff3a]/15 rounded-md -rotate-1 transition-transform duration-700 origin-left ${
                            inView ? "scale-x-100" : "scale-x-0"
                          }`}
                        />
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
          </div>

          <div className="lg:col-span-5 space-y-6 lg:pb-2">
            <p className="text-base sm:text-lg text-zinc-300 leading-relaxed font-sans">
              {subtext}
            </p>

            <div className="flex items-center gap-4 pt-2">
              <Link
                href={btnHref}
                className="inline-flex items-center px-6 py-3 rounded-full bg-white/[0.06] hover:bg-white/[0.12] text-xs font-mono uppercase tracking-wider text-white border border-white/10 transition-all duration-300 group"
              >
                <span>{btnLabel}</span>
                <ArrowUpRight className="w-3.5 h-3.5 ml-1.5 text-[#d4ff3a] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </Link>
            </div>

            <ul className="flex flex-wrap gap-2.5 pt-4 border-t border-white/[0.08] text-[11px] font-mono uppercase tracking-wider text-zinc-400">
              {facts.map((fact, idx) => (
                <li key={idx} className="flex items-center gap-1.5 bg-white/[0.03] px-3 py-1 rounded-full border border-white/[0.06]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#d4ff3a]" />
                  <span>{fact}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* The 3 Pillars Interactive Bento Panel */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.num}
                className="group relative rounded-[28px] p-8 sm:p-9 bg-gradient-to-b from-[#111022] to-[#0a0a14] border border-white/[0.08] hover:border-[#d4ff3a]/50 transition-all duration-500 flex flex-col justify-between space-y-8 shadow-[0_20px_50px_rgba(0,0,0,0.5)] hover:shadow-[0_20px_60px_rgba(212,255,58,0.1)]"
              >
                {/* Header row */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-2xl font-black text-white/20 group-hover:text-[#d4ff3a] transition-colors">
                      {pillar.num}
                    </span>
                    <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#d4ff3a] bg-[#d4ff3a]/10 px-2.5 py-0.5 rounded-md border border-[#d4ff3a]/25">
                      {pillar.tag}
                    </span>
                  </div>
                  <div className="w-11 h-11 rounded-2xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-zinc-300 group-hover:scale-110 group-hover:text-[#d4ff3a] group-hover:border-[#d4ff3a]/30 transition-all">
                    <Icon className="w-5 h-5" />
                  </div>
                </div>

                {/* Content */}
                <div className="space-y-3">
                  <h3 className="text-xl sm:text-2xl font-black text-white font-heading group-hover:text-[#d4ff3a] transition-colors leading-snug">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-zinc-400 leading-relaxed font-sans">
                    {pillar.desc}
                  </p>
                </div>

                {/* Bottom stats row */}
                <div className="pt-6 border-t border-white/[0.06] flex items-center justify-between text-xs font-mono">
                  <span className="text-zinc-500 uppercase tracking-wider">{pillar.stat}</span>
                  <span className="px-3 py-1 rounded-full bg-[#ff3e88]/15 text-[#ff8ab5] border border-[#ff3e88]/30 font-bold">
                    {pillar.badge}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

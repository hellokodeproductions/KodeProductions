"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Calendar, Mail, MapPin, Phone, BarChart3, Sparkles, Lock } from "lucide-react";
import { founderData } from "@/data/teamData";

interface StoryStep {
  num: string;
  label: string;
  text: string;
}

const STORY_STEPS: StoryStep[] = [
  { num: "01", label: "Vision", text: "Cinema craft built for commercial outcome" },
  { num: "02", label: "Optics", text: "Sony FX full-frame & prime storytelling rigs" },
  { num: "03", label: "Aerial", text: "DGCA-licensed 4K mountain & villa mapping" },
  { num: "04", label: "Hospitality", text: "Dedicated focus on luxury resorts & stays" },
  { num: "05", label: "Funnels", text: "Meta, Google & WhatsApp booking systems" },
  { num: "06", label: "Your Stay", text: "Ready to scale direct guest reservations" },
];

const CORE_VALUES = [
  {
    num: "01",
    title: "We Create",
    tag: "Cinematic Production",
    desc: "We craft visual narratives that command attention instantly — luxury resort films, licensed aerial passes, twilight interiors, and sensory culinary reels.",
    Icon: Sparkles,
  },
  {
    num: "02",
    title: "We Connect",
    tag: "Brand & Community",
    desc: "Attention means little without trust. We align identity systems, editorial Instagram feeds, and lightning-fast Next.js websites into one voice.",
    Icon: BarChart3,
  },
  {
    num: "03",
    title: "We Convert",
    tag: "Direct Booking ROI",
    desc: "Every frame works for occupancy. Targeted Meta & Google search funnels paired with direct WhatsApp concierge flows help reclaim 22% OTA commissions.",
    Icon: Lock,
  },
];

export default function RwAbout() {
  const [heroOn, setHeroOn] = useState(false);
  const pinRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeStep, setActiveStep] = useState(0);
  const [traceProgress, setTraceProgress] = useState(0.18);

  useEffect(() => {
    const t = window.setTimeout(() => setHeroOn(true), 80);
    return () => window.clearTimeout(t);
  }, []);

  // Scroll-driven horizontal ECG signal progress across STORY_STEPS on desktop
  useEffect(() => {
    const el = pinRef.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setTraceProgress(1);
      setActiveStep(STORY_STEPS.length - 1);
      return;
    }

    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect();
        const vh = window.innerHeight || 900;
        if (window.innerWidth < 1024) {
          const p = Math.min(1, Math.max(0.15, (vh * 0.72 - rect.top) / Math.max(1, rect.height)));
          setTraceProgress(p);
          setActiveStep(Math.min(STORY_STEPS.length - 1, Math.floor(p * STORY_STEPS.length)));
          return;
        }
        const scrollable = Math.max(1, el.offsetHeight - vh);
        const pp = Math.min(1, Math.max(0, -rect.top / scrollable));
        const p = Math.min(1, Math.max(0.08, pp));
        setTraceProgress(p);
        setActiveStep(Math.min(STORY_STEPS.length - 1, Math.floor(pp * STORY_STEPS.length * 0.99)));
      });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Build SVG ECG trace path
  const trackWidth = 1320;
  const xs = STORY_STEPS.map((_, i) => 110 + i * 220);
  const tracePath = (() => {
    let d = "M0,50";
    for (const x of xs) {
      d += ` L${x - 28},50 L${x - 16},40 L${x - 8},64 L${x},14 L${x + 8},70 L${x + 16},46 L${x + 24},50`;
    }
    return `${d} L${trackWidth},50`;
  })();

  const studioPhotos = [
    {
      src: "/placeholders/studio-cover.svg",
      caption: "On-location cinema production",
      badge: "◎",
      aspect: "aspect-[5/4]",
      rounded: "rounded-[24px]",
      offset: "",
    },
    {
      src: founderData.image,
      caption: `${founderData.name} · Founder`,
      badge: "✎",
      aspect: "aspect-[4/5]",
      rounded: "rounded-full",
      offset: "md:mt-14",
    },
    {
      src: "/placeholders/studio-systems.svg",
      caption: "Resort & hospitality growth systems",
      badge: "✓",
      aspect: "aspect-square",
      rounded: "rounded-[24px]",
      offset: "md:mt-28",
    },
  ];

  return (
    <section className="rwab relative bg-[#ECECEB] text-[#0D0E10] overflow-x-clip">
      {/* 1. CHALK HERO + 3 STAGGERED STUDIO PHOTOS */}
      <div className="pt-32 sm:pt-40 pb-20 sm:pb-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
            {/* Left Copy */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/[0.05] border border-black/10 text-xs font-mono font-bold tracking-[0.14em] uppercase text-[#0D0E10]">
                <span className="w-2 h-2 rounded-full bg-[#703fed]" />
                <span>About KODE Productions</span>
              </div>

              <h1 className="text-[36px] sm:text-6xl lg:text-[78px] font-black font-heading tracking-[-0.045em] leading-[1.12] text-[#0D0E10]">
                <span className="block">We put hospitality</span>
                <span className="block mt-1.5">
                  <span className="inline box-decoration-clone bg-gradient-to-r from-[#703fed] to-[#8c5ff8] text-white px-2.5 sm:px-3.5 py-0.5 rounded-[0.16em] leading-[1.1] shadow-[0_0_28px_rgba(112,63,237,0.38)]">
                    in front of guests.
                  </span>
                </span>
              </h1>
            </div>

            {/* Right Bio, Facts & CTAs */}
            <div className="lg:col-span-5 space-y-6">
              <p className="text-base sm:text-lg text-[#3a3a44] leading-relaxed font-sans">
                KODE Productions — The House of Creatives — unites cinema production, licensed aerial filmmaking, brand architecture, and performance marketing across Kerala &amp; South India to turn boutique resorts and venues into direct-booking leaders.
              </p>

              <ul className="flex flex-wrap gap-2 list-none p-0 m-0 font-mono text-xs">
                {[
                  "Wayanad & Calicut, Kerala",
                  "Cinema + Growth Funnels",
                  "Hospitality Specialists",
                ].map((fact) => (
                  <li
                    key={fact}
                    className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-black/15 bg-white/60 text-[#0D0E10]"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#703fed]" />
                    <span>{fact}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-between sm:justify-center gap-3 pl-6 pr-2.5 py-2.5 rounded-full bg-[#0D0E10] hover:bg-[#1b1b22] text-white font-semibold text-sm shadow-lg transition-all group"
                >
                  <span>Check availability</span>
                  <span className="w-8 h-8 rounded-full bg-[#703fed] text-white flex items-center justify-center transition-transform group-hover:scale-105">
                    <Calendar className="w-4 h-4" />
                  </span>
                </Link>

                <Link
                  href="/projects"
                  className="inline-flex items-center justify-between sm:justify-center gap-3 pl-6 pr-2.5 py-2.5 rounded-full border border-black/25 hover:bg-[#0D0E10] hover:text-white text-[#0D0E10] font-semibold text-sm transition-all group"
                >
                  <span>Explore projects</span>
                  <span className="w-8 h-8 rounded-full bg-black/[0.06] group-hover:bg-[#703fed] text-current group-hover:text-white flex items-center justify-center transition-colors">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </Link>
              </div>
            </div>
          </div>

          {/* 3 Staggered Parallax Studio & Production Photos */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-6 sm:gap-8 mt-14 sm:mt-20 items-start">
            <figure className={`lg:col-span-5 relative m-0 group transition-all duration-700 ${heroOn ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
              <div className={`relative w-full ${studioPhotos[0].aspect} ${studioPhotos[0].rounded} overflow-hidden bg-zinc-200 border border-black/10 shadow-xl`}>
                <Image
                  src={studioPhotos[0].src}
                  alt={studioPhotos[0].caption}
                  fill
                  sizes="(max-width: 768px) 100vw, 44vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  priority
                />
              </div>
              <figcaption className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white text-[#0D0E10] font-mono text-[11px] font-semibold shadow-xl border border-black/10 absolute bottom-4 left-4 max-w-[calc(100%-32px)]">
                <span className="w-6 h-6 rounded-full bg-[#703fed] text-white flex items-center justify-center text-xs font-bold shrink-0">
                  {studioPhotos[0].badge}
                </span>
                <span className="truncate">{studioPhotos[0].caption}</span>
                <span className="w-2 h-2 rounded-full bg-[#ff3e88] shrink-0" />
              </figcaption>
            </figure>

            <figure className={`lg:col-span-4 lg:mt-14 relative m-0 group transition-all duration-700 delay-150 ${heroOn ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
              <div className={`relative w-full ${studioPhotos[1].aspect} ${studioPhotos[1].rounded} overflow-hidden bg-zinc-200 border border-black/10 shadow-xl`}>
                <Image
                  src={studioPhotos[1].src}
                  alt={studioPhotos[1].caption}
                  fill
                  sizes="(max-width: 768px) 100vw, 32vw"
                  className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <figcaption className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white text-[#0D0E10] font-mono text-[11px] font-semibold shadow-xl border border-black/10 absolute bottom-4 left-1/2 -translate-x-1/2 max-w-[calc(100%-24px)]">
                <span className="w-6 h-6 rounded-full bg-[#703fed] text-white flex items-center justify-center text-xs font-bold shrink-0">
                  {studioPhotos[1].badge}
                </span>
                <span className="truncate">{studioPhotos[1].caption}</span>
                <span className="w-2 h-2 rounded-full bg-[#ff3e88] shrink-0" />
              </figcaption>
            </figure>

            <figure className={`sm:col-span-2 lg:col-span-3 lg:mt-28 relative m-0 group transition-all duration-700 delay-300 ${heroOn ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
              <div className={`relative w-full ${studioPhotos[2].aspect} ${studioPhotos[2].rounded} overflow-hidden bg-zinc-200 border border-black/10 shadow-xl`}>
                <Image
                  src={studioPhotos[2].src}
                  alt={studioPhotos[2].caption}
                  fill
                  sizes="(max-width: 768px) 100vw, 26vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <figcaption className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white text-[#0D0E10] font-mono text-[11px] font-semibold shadow-xl border border-black/10 absolute bottom-4 left-4 max-w-[calc(100%-32px)]">
                <span className="w-6 h-6 rounded-full bg-[#703fed] text-white flex items-center justify-center text-xs font-bold shrink-0">
                  {studioPhotos[2].badge}
                </span>
                <span className="truncate">{studioPhotos[2].caption}</span>
                <span className="w-2 h-2 rounded-full bg-[#ff3e88] shrink-0" />
              </figcaption>
            </figure>
          </div>
        </div>
      </div>

      {/* 2. DARK SIGNAL BAND (Rounded Top): Heartbeat Signal Timeline + Founder Leadership Profile + Core Values + Availability Pill */}
      <div className="relative bg-[#07070D] text-white rounded-t-[28px] sm:rounded-t-[36px] pb-20 sm:pb-28">
        {/* (01) Our Story — Interactive Heartbeat Signal Trace */}
        <div ref={pinRef} className="lg:min-h-[190svh] relative">
          <div className="lg:sticky lg:top-0 lg:min-h-screen flex flex-col justify-between py-20 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Header + Live Step Readout */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.08] border border-white/15 text-xs font-mono font-bold tracking-[0.14em] uppercase text-white">
                  <span className="w-2 h-2 rounded-full bg-[#8c5ff8] animate-ping" />
                  <span>(01) Our Story</span>
                </div>
                <h2 className="text-4xl sm:text-6xl font-black font-heading tracking-tight leading-[0.96] text-white">
                  Built for impact,
                  <br />
                  <span className="inline-block bg-gradient-to-r from-[#703fed] to-[#8c5ff8] text-white px-3 py-0.5 rounded-[0.16em] mt-1">
                    frame by frame.
                  </span>
                </h2>
              </div>

              <div className="text-left sm:text-right font-mono">
                <span className="block text-4xl sm:text-5xl font-black font-heading text-[#bfaeff] tracking-tight">
                  {STORY_STEPS[activeStep]?.label}
                </span>
                <span className="text-xs tracking-[0.16em] text-zinc-400">
                  {String(activeStep + 1).padStart(2, "0")} /{" "}
                  {String(STORY_STEPS.length).padStart(2, "0")}
                </span>
              </div>
            </div>

            {/* Desktop Horizontal Heartbeat ECG Track */}
            <div ref={trackRef} className="hidden lg:block relative my-14 overflow-hidden">
              <div className="relative w-full h-[290px]">
                <svg
                  viewBox={`0 0 ${trackWidth} 100`}
                  className="w-full h-[100px] absolute top-1/2 -translate-y-1/2 overflow-visible"
                  preserveAspectRatio="none"
                  aria-hidden
                >
                  <path
                    d={tracePath}
                    fill="none"
                    stroke="rgba(255,255,255,0.22)"
                    strokeWidth="1.5"
                    strokeDasharray="3 6"
                  />
                  <clipPath id="rwab-lit-clip">
                    <rect
                      x="0"
                      y="-40"
                      height="180"
                      width={Math.round(traceProgress * trackWidth)}
                    />
                  </clipPath>
                  <path
                    d={tracePath}
                    fill="none"
                    stroke="#8c5ff8"
                    strokeWidth="2.8"
                    clipPath="url(#rwab-lit-clip)"
                  />
                </svg>

                {/* Active Signal Orb */}
                <div
                  aria-hidden
                  className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-[#8c5ff8] shadow-[0_0_24px_6px_rgba(112,63,237,0.75)] transition-all duration-150 pointer-events-none"
                  style={{ left: `${Math.min(98, Math.max(4, traceProgress * 100))}%` }}
                />

                {/* Milestone Nodes */}
                <div className="grid grid-cols-6 gap-4 h-full relative z-10">
                  {STORY_STEPS.map((st, idx) => {
                    const hit = idx <= activeStep;
                    return (
                      <button
                        key={st.num}
                        type="button"
                        onClick={() => {
                          setActiveStep(idx);
                          setTraceProgress((idx + 0.5) / STORY_STEPS.length);
                        }}
                        className="relative flex flex-col items-center justify-between py-2 text-center cursor-pointer group"
                      >
                        <span
                          className={`font-heading text-4xl xl:text-5xl font-black tracking-tight transition-all duration-500 ${
                            hit
                              ? idx === STORY_STEPS.length - 1
                                ? "text-[#bfaeff] -translate-y-1"
                                : "text-white -translate-y-1"
                              : "text-white/25"
                          }`}
                        >
                          {st.num}
                        </span>

                        <span
                          className={`w-4 h-4 rounded-full border-2 transition-all duration-300 ${
                            hit
                              ? "bg-[#703fed] border-[#bfaeff] shadow-[0_0_14px_rgba(140,95,248,0.85)]"
                              : "bg-[#07070D] border-white/35"
                          }`}
                        />

                        <div className="space-y-1 max-w-[180px]">
                          <p className={`font-mono text-xs font-bold uppercase tracking-wider ${hit ? "text-[#bfaeff]" : "text-zinc-500"}`}>
                            {st.label}
                          </p>
                          <p className={`text-xs leading-snug ${hit ? "text-zinc-200" : "text-zinc-500"}`}>
                            {st.text}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Mobile Vertical Signal Trace */}
            <ol className="lg:hidden relative pl-8 space-y-8 my-10 border-l-2 border-[#703fed]/40 list-none">
              {STORY_STEPS.map((st, idx) => {
                const hit = idx <= activeStep || true;
                return (
                  <li key={st.num} className="relative space-y-1">
                    <span
                      className={`w-3.5 h-3.5 rounded-full absolute -left-[39px] top-1.5 border-2 ${
                        hit ? "bg-[#703fed] border-[#bfaeff]" : "bg-[#07070D] border-white/30"
                      }`}
                    />
                    <p className="font-heading text-3xl font-black text-white">
                      {st.num} · {st.label}
                    </p>
                    <p className="text-sm text-zinc-300">{st.text}</p>
                  </li>
                );
              })}
            </ol>

            <p className="hidden lg:flex items-center justify-center gap-3 font-mono text-xs uppercase tracking-[0.14em] text-zinc-400">
              <span className="w-6 h-0.5 bg-[#8c5ff8] rounded-full" />
              <span>Scroll or select a milestone to trace the studio evolution</span>
            </p>
          </div>
        </div>

        {/* FOUNDER & LEADERSHIP SPOTLIGHT PROFILE SECTION */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-20 sm:pb-24 border-t border-white/10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/5] rounded-[28px] overflow-hidden border border-white/15 bg-[#121122] shadow-[0_24px_60px_rgba(112,63,237,0.22)] group">
                <Image
                  src={founderData.image}
                  alt={founderData.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-top grayscale group-hover:grayscale-0 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#07070d] via-transparent to-transparent opacity-85" />
                <div className="absolute bottom-6 left-6 right-6 z-10 space-y-1">
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#703fed] text-white font-mono text-[10px] font-bold uppercase tracking-widest">
                    Leadership Profile
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-black font-heading text-white">
                    {founderData.name}
                  </h3>
                  <p className="text-xs font-mono text-[#bfaeff]">{founderData.role}</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.06] border border-white/10 text-xs font-mono font-bold tracking-[0.14em] uppercase text-[#bfaeff]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#8c5ff8]" />
                <span>Founder&apos;s Perspective</span>
              </div>

              <h2 className="text-3xl sm:text-5xl font-black font-heading tracking-tight text-white leading-[1.04]">
                {founderData.headline}
              </h2>

              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed font-sans">
                {founderData.bio}
              </p>

              <blockquote className="p-6 rounded-2xl bg-[#121122] border-l-4 border-[#703fed] text-sm sm:text-base text-zinc-200 italic leading-relaxed">
                &ldquo;{founderData.vision}&rdquo;
              </blockquote>

              <div className="pt-4 flex flex-wrap gap-6 text-xs font-mono text-zinc-300 border-t border-white/10">
                <a
                  href={`mailto:${founderData.email}`}
                  className="inline-flex items-center gap-2 hover:text-[#bfaeff] transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-[#8c5ff8]" />
                  <span>{founderData.email}</span>
                </a>
                <a
                  href="tel:+919746304568"
                  className="inline-flex items-center gap-2 hover:text-[#bfaeff] transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-[#8c5ff8]" />
                  <span>{founderData.phone}</span>
                </a>
                <span className="inline-flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-[#8c5ff8]" />
                  <span>{founderData.location}</span>
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* (02) How We Work — 3 Rules / Core Pillars */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 space-y-12 border-t border-white/10">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.08] border border-white/15 text-xs font-mono font-bold tracking-[0.14em] uppercase text-white">
              <span className="w-2 h-2 rounded-full bg-[#8c5ff8]" />
              <span>(02) How We Work</span>
            </div>
            <h2 className="text-4xl sm:text-6xl font-black font-heading tracking-tight leading-[0.98] text-white">
              Three principles we{" "}
              <span className="inline-block bg-gradient-to-r from-[#703fed] to-[#8c5ff8] text-white px-3 py-0.5 rounded-[0.16em]">
                never break.
              </span>
            </h2>
          </div>

          <ul className="grid grid-cols-1 md:grid-cols-3 gap-6 list-none p-0 m-0">
            {CORE_VALUES.map((val) => {
              const Icon = val.Icon;
              return (
                <li
                  key={val.num}
                  className="relative rounded-[24px] bg-[#121122] border border-white/10 hover:border-[#8c5ff8]/50 p-7 sm:p-8 flex flex-col gap-5 transition-all duration-300 hover:-translate-y-1.5 shadow-xl"
                >
                  <div className="flex items-start justify-between">
                    <span className="w-14 h-14 rounded-full bg-[#703fed] text-white flex items-center justify-center shadow-[0_0_24px_rgba(112,63,237,0.45)]">
                      <Icon className="w-6 h-6" />
                    </span>
                    <span className="font-mono text-xs text-zinc-400">{val.num}</span>
                  </div>

                  <div className="space-y-2">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#bfaeff]">
                      {val.tag}
                    </p>
                    <h3 className="text-2xl sm:text-3xl font-black font-heading text-white tracking-tight">
                      {val.title}
                    </h3>
                    <p className="text-sm text-zinc-300 leading-relaxed font-sans">
                      {val.desc}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>

          {/* Bottom Full-Width KODE Violet Studio Strip */}
          <Link
            href="/contact"
            className="grid grid-cols-1 lg:grid-cols-[auto_1fr_auto] items-center gap-4 lg:gap-8 p-5 sm:p-4 sm:pl-8 rounded-[24px] lg:rounded-full bg-gradient-to-r from-[#703fed] to-[#8c5ff8] text-white shadow-[0_20px_50px_-15px_rgba(112,63,237,0.65)] hover:brightness-110 transition-all group"
          >
            <span className="inline-flex items-center gap-2.5 font-mono text-xs font-bold uppercase tracking-[0.12em] flex-wrap">
              <span className="w-2 h-2 rounded-full bg-[#ff3e88] animate-pulse shrink-0" />
              <span>THE HOUSE OF CREATIVES · KERALA</span>
            </span>

            <span className="font-heading text-lg sm:text-xl font-bold tracking-tight">
              Cinema production crew, licensed drone pilots &amp; direct booking ads under one roof
            </span>

            <span className="inline-flex items-center gap-3 pl-5 pr-2 py-2 rounded-full bg-[#0D0E10] text-white font-mono text-xs font-bold uppercase tracking-wider justify-self-start lg:justify-self-end">
              <span>Check availability</span>
              <span className="w-9 h-9 rounded-full bg-[#703fed] text-white flex items-center justify-center transition-transform duration-300 group-hover:rotate-45">
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}

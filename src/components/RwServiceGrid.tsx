"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Calendar, Check, Search, Heart, MessageCircle, Send } from "lucide-react";

export interface ChannelCardData {
  num: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  priceFrom: string;
  metricPill: string;
  deliverables: string[];
  kind: "seo" | "social" | "ads" | "content" | "web" | "brand";
  stageVariant: "fog" | "violet" | "cloud" | "ink";
}

interface RwServiceGridProps {
  eyebrow?: string;
  heading?: string;
  intro?: string;
  channels?: ChannelCardData[];
}

const DEFAULT_CHANNELS: ChannelCardData[] = [
  {
    num: "01",
    slug: "resort-hospitality-production",
    title: "Stay Stories",
    subtitle: "Rank and convert with cinema resort production.",
    description:
      "Full-scale 4K films, architectural villa photography, and licensed drone surveys tailored for luxury resorts in Wayanad, Munnar & Kerala.",
    priceFrom: "₹45,000",
    metricPill: "+340% direct bookings",
    deliverables: ["4K Cinema Film", "Licensed Drone Survey", "40+ Architectural Stills"],
    kind: "seo",
    stageVariant: "fog",
  },
  {
    num: "02",
    slug: "social-media-marketing",
    title: "Social Presence",
    subtitle: "Reels and visual feeds guests stop scrolling for.",
    description:
      "Strategy, vertical reel shooting, sound design, and curated Instagram grid management that build constant luxury guest desire.",
    priceFrom: "₹45,000/mo",
    metricPill: "1.4M organic reel views",
    deliverables: ["8–12 Vertical Reels", "Monthly Shoot", "Content Calendar"],
    kind: "social",
    stageVariant: "violet",
  },
  {
    num: "03",
    slug: "performance-marketing",
    title: "Growth Engine",
    subtitle: "Every ad rupee tracked to direct room revenue.",
    description:
      "Targeted Meta & Google ad funnels paired with WhatsApp reservation workflows to eliminate 22% OTA commissions.",
    priceFrom: "₹95,000/mo",
    metricPill: "6.8× return on ad spend",
    deliverables: ["Meta & Google Ads", "WhatsApp Lead Funnel", "Weekly ROAS Telemetry"],
    kind: "ads",
    stageVariant: "cloud",
  },
  {
    num: "04",
    slug: "cafe-photography-production",
    title: "Culinary & Cafe",
    subtitle: "Sensory food films, reels and editorial menus.",
    description:
      "Macro slow-motion pours, warm ambiance cinematography, and seasonal menu campaigns built to drive daily footfall.",
    priceFrom: "₹28,000",
    metricPill: "+340% weekend footfall",
    deliverables: ["Menu Photography", "Sensory Audio Reels", "Local Geo Ads"],
    kind: "content",
    stageVariant: "ink",
  },
  {
    num: "05",
    slug: "website-development",
    title: "Digital Experiences",
    subtitle: "Fast resort websites engineered to convert.",
    description:
      "Custom Next.js booking platforms and high-speed villa landing pages built with instant inquiry flows and zero OTA distraction.",
    priceFrom: "₹75,000",
    metricPill: "+64% direct conversion",
    deliverables: ["Custom UI Architecture", "Booking Engine Sync", "SEO Foundations"],
    kind: "web",
    stageVariant: "fog",
  },
  {
    num: "06",
    slug: "branding-creative-strategy",
    title: "Visual Identity",
    subtitle: "Hospitality identities guests remember forever.",
    description:
      "Luxury resort naming, custom monograms, typography systems, and packaging collateral that justify premium nightly tariffs.",
    priceFrom: "₹60,000",
    metricPill: "Full brand system",
    deliverables: ["Brand Strategy", "Logo & Monogram", "Print & Digital Kit"],
    kind: "brand",
    stageVariant: "violet",
  },
];

function MiniStage({
  kind,
  active,
  fast,
  runNonce,
}: {
  kind: ChannelCardData["kind"];
  active: boolean;
  fast: boolean;
  runNonce: number;
}) {
  const [step, setStep] = useState(0);
  const [count, setCount] = useState(0);
  const [typedLen, setTypedLen] = useState(0);

  const headline = "How sensory food reels & golden-hour framing multiply tables";

  useEffect(() => {
    if (!active) {
      setStep(0);
      setCount(0);
      setTypedLen(headline.length);
      return;
    }

    setStep(0);
    setCount(0);
    setTypedLen(0);

    const spd = fast ? 1.8 : 1;
    let s = 0;
    const iv = window.setInterval(() => {
      s++;
      setStep(s);
      if (s >= 4) window.clearInterval(iv);
    }, Math.round(520 / spd));

    const start = performance.now();
    const dur = Math.round(1150 / spd);
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      setCount(eased);
      setTypedLen(Math.max(12, Math.round(eased * headline.length)));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      window.clearInterval(iv);
      cancelAnimationFrame(raf);
    };
  }, [active, fast, runNonce]);

  // 1. SEO / Stay Stories
  if (kind === "seo") {
    const pos = Math.max(0, 4 - step);
    const isTop = pos === 0;
    const others = ["ota-listings.com", "tripportal.in", "directory.co", "stayguide.org"];
    return (
      <div className="rounded-2xl bg-white p-3.5 shadow-sm border border-black/[0.06] space-y-2.5">
        <div className="flex items-center gap-2 px-3 py-2 rounded-full bg-[#ececeb] text-xs font-mono text-[#0d0e10]">
          <Search className="w-3.5 h-3.5 opacity-60 shrink-0" />
          <span className="truncate">luxury pool villa wayanad</span>
        </div>
        <div className="flex items-center justify-between px-1">
          <span className="font-mono text-[10px] uppercase tracking-wider text-[#68687a]">
            About 2,140,000 results
          </span>
          {isTop && (
            <span className="font-mono text-[10px] font-bold text-[#703fed]">
              Ranked #1 Direct
            </span>
          )}
        </div>
        <div className="space-y-1.5 relative">
          {[0, 1, 2, 3].map((i) => {
            const me = i === pos;
            return (
              <div
                key={i}
                className={`flex items-center justify-between gap-2 px-3 py-2 rounded-xl transition-all duration-300 ${
                  me
                    ? isTop
                      ? "bg-[#ececeb] border border-[#0d0e10] shadow-xs"
                      : "bg-[#f6f6f5] border border-black/15"
                    : "opacity-55"
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span
                    className={`w-3.5 h-3.5 rounded-full shrink-0 ${
                      me ? "bg-[#703fed]" : "bg-black/15"
                    }`}
                  />
                  <span
                    className={`text-[11px] truncate ${
                      me ? "font-bold text-[#0d0e10]" : "font-mono text-[#68687a]"
                    }`}
                  >
                    {me ? "amberresort.in — Private Pool Villas" : others[i]}
                  </span>
                </div>
                {me && (
                  <span
                    className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full shrink-0 ${
                      isTop ? "bg-[#703fed] text-white" : "bg-black/10 text-[#0d0e10]"
                    }`}
                  >
                    #{pos + 1}
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // 2. Social Presence
  if (kind === "social") {
    const likes = Math.round(1184 + count * 228);
    return (
      <div className="w-full max-w-[242px] mx-auto rounded-2xl bg-white text-[#0d0e10] p-2.5 shadow-xl border border-black/10 space-y-2">
        <div className="flex items-center justify-between px-1">
          <div className="flex items-center gap-1.5">
            <span className="w-4 h-4 rounded-full bg-gradient-to-tr from-[#703fed] to-[#ff3e88]" />
            <span className="font-mono text-[10px] font-bold">@amberwoods.wayanad</span>
          </div>
          <span className="text-[10px] text-[#68687a]">•••</span>
        </div>
        <div className="relative h-28 rounded-xl overflow-hidden bg-[#141126]">
          <Image
            src="/placeholders/resort-photo-1.svg"
            alt="Amber Woods Resort Reel preview"
            fill
            sizes="240px"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          {active && (
            <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded-full bg-white/95 text-[#0d0e10] font-mono text-[10px] font-bold shadow flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#ff3e88]" />
              +228 likes / hr
            </span>
          )}
        </div>
        <div className="flex items-center gap-2.5 px-1">
          <Heart
            className={`w-4 h-4 transition-transform duration-300 ${
              active ? "fill-[#ff3e88] text-[#ff3e88] scale-110" : "text-[#0d0e10]"
            }`}
          />
          <MessageCircle className="w-4 h-4 text-[#0d0e10]" />
          <Send className="w-4 h-4 text-[#0d0e10]" />
        </div>
        <div className="px-1 space-y-0.5">
          <p className="font-heading text-xs font-bold">{likes.toLocaleString("en-US")} likes</p>
          <p className="text-[10px] text-[#4a4a52] truncate">
            <b className="text-[#0d0e10]">amber.wayanad</b> Mist rolling past your plunge pool ✨
          </p>
        </div>
      </div>
    );
  }

  // 3. Paid Performance / Growth Engine (with SVG Semicircle Gauges + 5-Bar Sparkline)
  if (kind === "ads") {
    const ctr = (0.9 + count * 4.1).toFixed(1);
    const roas = (1.4 + count * 5.4).toFixed(1);
    const arcLen = 113;
    const ctrDash = (arcLen * (0.2 + count * 0.65)).toFixed(1);
    const roasDash = (arcLen * (0.25 + count * 0.7)).toFixed(1);
    const bars = [42, 58, 72, 86, 100];

    return (
      <div className="space-y-2.5">
        <div className="p-3.5 rounded-2xl bg-[#0d0e10] text-white flex items-center justify-between gap-3">
          <div className="space-y-1">
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-zinc-400">
              <span className="w-2 h-2 rounded-full bg-[#8c5ff8]" />
              Sponsored Ad
            </span>
            <p className="font-heading text-xs font-bold leading-snug">
              Book Direct · Private Misty Pool Villas
            </p>
            <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#703fed] text-white font-mono text-[10px] font-bold">
              Check Availability
            </span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#703fed]/40 to-[#07070d] border border-[#8c5ff8]/40 shrink-0 flex items-center justify-center">
            <span className="w-4 h-4 rounded-full bg-[#8c5ff8] shadow-[0_0_12px_#8c5ff8]" />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          {/* Gauge 1: CTR */}
          <div className="px-3 pt-2.5 pb-2.5 rounded-xl bg-[#ececeb] text-center border border-black/[0.06] relative flex flex-col items-center">
            <svg viewBox="0 0 100 58" className="w-24 h-12 overflow-visible" aria-hidden>
              <path
                d="M14 50 A36 36 0 0 1 86 50"
                fill="none"
                stroke="rgba(13,14,16,0.12)"
                strokeWidth="7"
                strokeLinecap="round"
              />
              <path
                d="M14 50 A36 36 0 0 1 86 50"
                fill="none"
                stroke="#703fed"
                strokeWidth="7"
                strokeLinecap="round"
                strokeDasharray={`${ctrDash} 140`}
                className="transition-all duration-300"
              />
            </svg>
            <p className="font-heading text-base font-black text-[#0d0e10] -mt-4">{ctr}%</p>
            <p className="font-mono text-[9px] uppercase tracking-wider text-[#68687a]">Ad CTR</p>
          </div>

          {/* Gauge 2: ROAS */}
          <div className="px-3 pt-2.5 pb-2.5 rounded-xl bg-[#ececeb] text-center border border-black/[0.06] relative flex flex-col items-center">
            <svg viewBox="0 0 100 58" className="w-24 h-12 overflow-visible" aria-hidden>
              <path
                d="M14 50 A36 36 0 0 1 86 50"
                fill="none"
                stroke="rgba(13,14,16,0.12)"
                strokeWidth="7"
                strokeLinecap="round"
              />
              <path
                d="M14 50 A36 36 0 0 1 86 50"
                fill="none"
                stroke="#8c5ff8"
                strokeWidth="7"
                strokeLinecap="round"
                strokeDasharray={`${roasDash} 140`}
                className="transition-all duration-300"
              />
            </svg>
            <p className="font-heading text-base font-black text-[#703fed] -mt-4">{roas}×</p>
            <p className="font-mono text-[9px] uppercase tracking-wider text-[#68687a]">Verified ROAS</p>
          </div>
        </div>

        {/* 5-Segment Sparkline Bar */}
        <div className="grid grid-cols-5 gap-1.5 pt-0.5">
          {bars.map((h, idx) => (
            <div key={idx} className="h-2 rounded-full bg-black/[0.06] overflow-hidden flex items-center">
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{
                  width: `${Math.round(h * (0.35 + count * 0.65))}%`,
                  background: idx >= 3 ? "#703fed" : "rgba(13,14,16,0.22)",
                }}
              />
            </div>
          ))}
        </div>
      </div>
    );
  }

  // 4. Culinary / Content (Typewriter Article Bezel)
  if (kind === "content") {
    const reads = Math.round(count * 2410);
    const shownTitle = headline.slice(0, typedLen || headline.length);
    return (
      <div className="p-4 rounded-2xl bg-white text-[#0d0e10] border border-black/10 space-y-3 shadow-inner">
        <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#703fed] text-white font-mono text-[10px] font-bold uppercase tracking-wider">
          Guide · Culinary &amp; Film
        </span>
        <p className="font-heading text-sm font-bold leading-snug min-h-[40px]">
          {shownTitle}
          <span className="inline-block w-[2px] h-3.5 bg-[#703fed] ml-0.5 align-middle animate-pulse" />
        </p>
        <div className="flex items-center gap-2 pt-0.5">
          <span className="w-4 h-4 rounded-full bg-gradient-to-tr from-[#703fed] to-[#ff3e88]" />
          <span className="font-mono text-[10px] text-[#68687a]">KODE Editorial Desk</span>
        </div>
        <div className="space-y-1.5">
          <div className="h-1.5 rounded-full bg-black/[0.08] w-full" />
          <div className="h-1.5 rounded-full bg-black/[0.08] w-4/5" />
        </div>
        <div className="pt-1">
          <div className="h-1.5 w-full rounded-full bg-black/[0.08] overflow-hidden">
            <div
              className="h-full bg-[#703fed] transition-all duration-300"
              style={{ width: `${Math.round(count * 100)}%` }}
            />
          </div>
          <p className="font-mono text-[10px] text-[#68687a] mt-1.5 flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#ff3e88]" />
            <span>{reads.toLocaleString("en-US")} impressions this week</span>
          </p>
        </div>
      </div>
    );
  }

  // 5. Web Platforms (Auto-scrolling landing wireframe + pointer + conversion toast)
  if (kind === "web") {
    return (
      <div className="rounded-2xl bg-white text-[#0d0e10] border border-black/10 overflow-hidden shadow-sm">
        <div className="px-3 py-2 bg-[#ececeb] border-b border-black/[0.08] flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-black/25" />
          <span className="w-2 h-2 rounded-full bg-black/25" />
          <span className="w-2 h-2 rounded-full bg-black/25" />
          <span className="ml-2 px-2.5 py-0.5 rounded-full bg-white text-[10px] font-mono text-[#68687a]">
            yourresort.in/book
          </span>
        </div>
        <div className="p-4 relative h-[156px] overflow-hidden">
          <div className="rwsg-wire-scroll space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="w-4 h-4 rounded-full bg-[#703fed]" />
              <div className="flex gap-1.5">
                <span className="w-6 h-1.5 rounded bg-black/15" />
                <span className="w-6 h-1.5 rounded bg-black/15" />
              </div>
            </div>
            <div className="h-2.5 w-4/5 rounded bg-[#0d0e10]" />
            <div className="h-2 w-3/5 rounded bg-black/20" />
            <div className="inline-block px-3 py-1 rounded-full bg-[#703fed] text-white font-mono text-[10px] font-bold">
              Book Direct
            </div>
            <div className="h-14 rounded-xl bg-gradient-to-r from-[#140e2b] to-[#703fed]/75" />
            <div className="grid grid-cols-3 gap-2">
              <div className="h-7 rounded-lg bg-[#ececeb]" />
              <div className="h-7 rounded-lg bg-[#ececeb]" />
              <div className="h-7 rounded-lg bg-[#ececeb]" />
            </div>
            <div className="h-10 rounded-xl bg-[#0d0e10]/5 border border-black/5" />
          </div>

          {/* Animated Cursor Indicator */}
          <span
            aria-hidden
            className={`w-3 h-3 rounded-full bg-[#0d0e10] ring-2 ring-white shadow-md absolute right-14 top-16 transition-transform duration-700 ${
              active ? "translate-x-[-28px] translate-y-[-6px] scale-90" : ""
            }`}
          />

          <span className="px-2.5 py-1 rounded-full bg-[#0d0e10] text-white font-mono text-[10px] font-bold absolute bottom-3 right-3 shadow-md">
            Conversion +64% ▲
          </span>
        </div>
      </div>
    );
  }

  // 6. Visual Identity / Brand (Dual-Palette Flipping Swatches + Mini Kit)
  const paletteOne = [
    { bg: "#07070d", label: "#07070D", text: "text-white" },
    { bg: "#703fed", label: "#703FED", text: "text-white" },
    { bg: "#ff3e88", label: "#FF3E88", text: "text-white" },
    { bg: "#ececeb", label: "#ECECEB", text: "text-[#0d0e10]" },
  ];
  const paletteTwo = [
    { bg: "#1f3a2e", label: "#1F3A2E", text: "text-white" },
    { bg: "#ff8a3d", label: "#FF8A3D", text: "text-[#0d0e10]" },
    { bg: "#f2e6d3", label: "#F2E6D3", text: "text-[#0d0e10]" },
    { bg: "#2f5bff", label: "#2F5BFF", text: "text-white" },
  ];
  const activePalette = step >= 3 && fast ? paletteTwo : paletteOne;

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2.5">
        <span className="w-8 h-8 rounded-full bg-[#0d0e10] flex items-center justify-center shadow">
          <span className="w-3 h-3 rounded-full bg-[#8c5ff8]" />
        </span>
        <span className="font-heading text-lg font-black text-white">KODE Identity</span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {activePalette.map((s) => (
          <div
            key={s.label}
            className={`h-14 rounded-xl p-1.5 flex items-end border border-white/20 transition-all duration-500 ${s.text}`}
            style={{ background: s.bg }}
          >
            <span className="font-mono text-[9px] font-bold">{s.label}</span>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between bg-white/95 text-[#0d0e10] px-3 py-2 rounded-xl">
        <span className="font-heading text-xl font-black">Aa</span>
        <span className="font-mono text-[10px] uppercase tracking-wider text-[#68687a]">
          Magnetik · Montserrat
        </span>
      </div>

      {/* Bottom Mini Collateral Application Bar */}
      <div className="flex items-center gap-2 pt-0.5">
        <span className="w-7 h-7 rounded-lg bg-[#0d0e10] flex items-center justify-center shrink-0">
          <span className="w-2.5 h-2.5 rounded-full bg-[#8c5ff8]" />
        </span>
        <span className="px-2.5 py-1 rounded-full bg-white text-[#0d0e10] font-heading text-[10px] font-bold shrink-0">
          KODE Studio
        </span>
        <div
          aria-hidden
          className="h-7 flex-1 rounded-lg border border-white/15"
          style={{
            backgroundImage:
              "repeating-linear-gradient(90deg, #0d0e10 0 8px, #ff3e88 8px 16px)",
          }}
        />
      </div>
    </div>
  );
}

function ServiceGridCard({ card, index }: { card: ChannelCardData; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [runNonce, setRunNonce] = useState(0);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
        }
      },
      { threshold: 0.2 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const stageBgClass =
    card.stageVariant === "violet"
      ? "bg-gradient-to-br from-[#703fed] via-[#7c4cf0] to-[#5729cc] text-white"
      : card.stageVariant === "ink"
      ? "bg-[#0d0e10] text-white"
      : card.stageVariant === "cloud"
      ? "bg-white text-[#0d0e10]"
      : "bg-[#f3f3ef] text-[#0d0e10]";

  const isOddRight = index % 2 === 1;

  return (
    <article
      ref={cardRef}
      onMouseEnter={() => {
        setHovered(true);
        setRunNonce((n) => n + 1);
      }}
      onMouseLeave={() => setHovered(false)}
      className={`group relative flex flex-col justify-between rounded-[28px] bg-white border border-black/[0.08] p-5 sm:p-6 shadow-[0_24px_60px_-30px_rgba(0,0,0,0.18)] hover:shadow-[0_32px_70px_-24px_rgba(112,63,237,0.28)] hover:border-[#703fed]/40 hover:-translate-y-1.5 transition-all duration-300 ${
        isOddRight ? "lg:mt-16" : ""
      }`}
    >
      {/* Top Interactive Mini-UI Stage */}
      <div className={`relative rounded-2xl p-4 sm:p-5 overflow-hidden border border-black/[0.06] ${stageBgClass}`}>
        {/* Status Pill & Index Badge */}
        <div className="flex items-center justify-between gap-2 mb-4 relative z-10">
          <span
            className={`inline-flex items-center gap-2 max-w-[calc(100%-38px)] px-3 py-1 rounded-full text-[11px] font-mono font-bold uppercase tracking-wider ${
              card.stageVariant === "violet"
                ? "bg-white text-[#0d0e10]"
                : card.stageVariant === "ink"
                ? "bg-white/15 text-white border border-white/15"
                : "bg-white text-[#0d0e10] border border-black/10"
            }`}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#ff3e88] animate-ping shrink-0" />
            <span className="truncate">
              {inView ? "Live" : "Signal"} · {card.title}
            </span>
          </span>

          <span
            className={`w-7 h-7 rounded-full flex items-center justify-center font-mono text-xs font-bold ${
              card.stageVariant === "ink"
                ? "bg-[#703fed] text-white"
                : "bg-[#0d0e10] text-white"
            }`}
          >
            {card.num}
          </span>
        </div>

        {/* Live Mini UI */}
        <div className="relative z-10">
          <MiniStage kind={card.kind} active={inView || hovered} fast={hovered} runNonce={runNonce} />
        </div>
      </div>

      {/* Bottom Editorial Details */}
      <div className="pt-6 space-y-4 flex-1 flex flex-col justify-between">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-2xl sm:text-3xl font-black font-heading tracking-tight text-[#0d0e10]">
              {card.title}
            </h2>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#703fed] text-white font-mono text-[11px] font-bold shadow-[0_4px_14px_rgba(112,63,237,0.3)]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#ff3e88]" />
              <span>{card.metricPill}</span>
            </span>
          </div>

          <p className="text-sm sm:text-base font-bold text-[#0d0e10] font-sans">
            {card.subtitle}
          </p>

          <p className="text-xs sm:text-sm text-[#4a4a52] leading-relaxed font-sans">
            {card.description}
          </p>

          {/* Deliverable Pills */}
          <ul className="flex flex-wrap gap-1.5 pt-1 list-none p-0 m-0">
            {card.deliverables.map((del, idx) => (
              <li
                key={idx}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#ececeb] text-[#0d0e10] font-mono text-[11px] border border-black/[0.06]"
              >
                <span className="w-3.5 h-3.5 rounded-full bg-[#703fed]/15 text-[#703fed] flex items-center justify-center shrink-0">
                  <Check className="w-2.5 h-2.5" strokeWidth={3} />
                </span>
                <span>{del}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Card Footer: Price & Explore CTA */}
        <div className="pt-5 mt-2 border-t border-black/10 flex items-center justify-between gap-4">
          <div>
            <span className="block font-mono text-[10px] uppercase tracking-widest text-[#68687a]">
              From
            </span>
            <span className="font-heading text-lg font-black text-[#0d0e10]">
              {card.priceFrom}
            </span>
          </div>

          <Link
            href={`/services/${card.slug}`}
            className="inline-flex items-center gap-2.5 pl-5 pr-2 py-2 rounded-full border border-black/20 hover:bg-[#0d0e10] hover:text-white text-[#0d0e10] font-semibold text-xs sm:text-sm transition-all duration-300 group/btn"
          >
            <span>Explore</span>
            <span className="w-7 h-7 rounded-full bg-[#ececeb] group-hover/btn:bg-[#703fed] text-[#0d0e10] group-hover/btn:text-white flex items-center justify-center transition-colors">
              <ArrowUpRight className="w-3.5 h-3.5" />
            </span>
          </Link>
        </div>
      </div>
    </article>
  );
}

export default function RwServiceGrid({
  eyebrow = "(01) All Divisions",
  heading = "Pick one service,|or *all six*.",
  intro = "Every division is led by a dedicated specialist, measured in a transparent weekly report, and engineered to turn visual desire into direct resort & hospitality revenue.",
  channels = DEFAULT_CHANNELS,
}: RwServiceGridProps) {
  const parts = heading.split("|");

  return (
    <section className="rwsg relative bg-[#ececeb] text-[#0d0e10] py-20 sm:py-28 border-t border-black/10 overflow-hidden">
      {/* Subtle Signature Concentric Radar Rings Across Card Grid */}
      <svg
        className="pointer-events-none absolute inset-0 w-full h-full opacity-55"
        viewBox="0 0 1440 1600"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden
      >
        <circle cx="980" cy="420" r="360" fill="none" stroke="rgba(112,63,237,0.16)" strokeWidth="1.5" />
        <circle cx="980" cy="420" r="620" fill="none" stroke="rgba(140,95,248,0.14)" strokeWidth="1.5" />
        <circle cx="980" cy="420" r="900" fill="none" stroke="rgba(112,63,237,0.11)" strokeWidth="1.5" />
        <circle cx="380" cy="1180" r="420" fill="none" stroke="rgba(140,95,248,0.14)" strokeWidth="1.5" />
        <circle cx="380" cy="1180" r="720" fill="none" stroke="rgba(112,63,237,0.10)" strokeWidth="1.5" />
      </svg>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-16 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="space-y-4 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/[0.05] border border-black/10 text-xs font-mono font-bold tracking-[0.14em] uppercase text-[#0d0e10]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#703fed] animate-ping" />
              <span>{eyebrow}</span>
            </div>

            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black font-heading tracking-tight text-[#0d0e10] leading-[1.04]">
              {parts.map((p, i) => {
                if (p.includes("*")) {
                  const segs = p.split(/(\*[^*]+\*)/g);
                  return (
                    <React.Fragment key={i}>
                      {segs.map((seg, si) => {
                        if (seg.startsWith("*") && seg.endsWith("*")) {
                          const word = seg.slice(1, -1);
                          return (
                            <span
                              key={si}
                              className="inline-block bg-gradient-to-r from-[#703fed] to-[#8c5ff8] text-white px-3 py-0.5 rounded-[0.18em] leading-none shadow-[0_0_20px_rgba(112,63,237,0.35)]"
                            >
                              {word}
                            </span>
                          );
                        }
                        return seg;
                      })}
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

          <div className="max-w-md space-y-5">
            <p className="text-sm sm:text-base text-[#4a4a52] leading-relaxed font-sans">
              {intro}
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 pl-5 pr-2 py-2 rounded-full border border-black/20 hover:bg-[#0d0e10] hover:text-white text-[#0d0e10] font-semibold text-xs sm:text-sm transition-all duration-300 group"
            >
              <span>Check availability</span>
              <span className="w-7 h-7 rounded-full bg-black/[0.06] group-hover:bg-[#703fed] text-current group-hover:text-white flex items-center justify-center transition-colors">
                <Calendar className="w-3.5 h-3.5" />
              </span>
            </Link>
          </div>
        </div>

        {/* Staggered 2-Column Interactive Card Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-start">
          {channels.map((card, i) => (
            <ServiceGridCard key={card.slug} card={card} index={i} />
          ))}
        </div>

        {/* Bottom Legend & Specialized Divisions */}
        <div className="pt-4 flex items-center justify-between flex-wrap gap-4 border-t border-black/10">
          <p className="font-mono text-xs uppercase tracking-widest text-[#68687a] flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#ff3e88]" />
            <span>Hover a card to replay its live preview</span>
          </p>

          <div className="flex flex-wrap items-center gap-4 text-xs font-mono">
            <Link
              href="/services/resort-photography-videography"
              className="text-[#4a4a52] hover:text-[#703fed] transition-colors underline underline-offset-4"
            >
              Resort Photography
            </Link>
            <Link
              href="/services/property-photography-videography"
              className="text-[#4a4a52] hover:text-[#703fed] transition-colors underline underline-offset-4"
            >
              Architecture &amp; Property
            </Link>
            <Link
              href="/services/lead-generation-services"
              className="text-[#4a4a52] hover:text-[#703fed] transition-colors underline underline-offset-4"
            >
              Lead Generation
            </Link>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes rwsgWireScroll {
          0%, 10% { transform: translateY(0); }
          50%, 62% { transform: translateY(-48px); }
          100% { transform: translateY(0); }
        }
        .rwsg-wire-scroll {
          animation: rwsgWireScroll 6.5s ease-in-out infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .rwsg-wire-scroll {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}

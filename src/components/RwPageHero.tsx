"use client";

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Calendar, Search } from "lucide-react";

const PH_DOTS: [number, number][] = Array.from({ length: 56 }, (_, i) => {
  const a = i * 2.39996 + ((i * 37) % 11) * 0.05;
  const r = 0.07 + 0.39 * Math.sqrt((i + 3) / 59) + (((i * 53) % 7) - 3) * 0.006;
  return [0.5 + Math.cos(a) * r, 0.5 + Math.sin(a) * r] as [number, number];
}).filter(([x, y]) => Math.hypot(x - 0.5, y - 0.5) > 0.1);

function phCount(txt: string, p: number) {
  const m = String(txt).match(/^([^\d]*)([\d.,]+)(.*)$/);
  if (!m) return txt;
  const n = parseFloat(m[2].replace(/,/g, ""));
  if (!Number.isFinite(n)) return txt;
  const dec = (m[2].split(".")[1] || "").length;
  const v = n * p;
  return `${m[1]}${dec ? v.toFixed(dec) : Math.round(v).toLocaleString("en-US")}${m[3]}`;
}

export interface RwPageHeroProps {
  ground?: "chalk" | "dark";
  object?: "pulse" | "chart" | "search" | "none";
  eyebrow?: string;
  title?: string;
  lead?: string;
  primary?: string;
  primaryLink?: string;
  secondary?: string;
  secondaryLink?: string;
  meta?: string[];
  scrollCue?: string;
  chips?: { icon: string; text: string }[];
  centerLabel?: string;
  chartLabel?: string;
  chartKpi?: string;
  chartSub?: string;
  chartStats?: { k: string; v: string }[];
  chartPop?: string;
  chartPoints?: number[];
  query?: string;
  ourTitle?: string;
  ourDomain?: string;
  others?: string[];
  searchPop?: string;
}

export default function RwPageHero({
  ground = "chalk",
  object = "search",
  eyebrow = "(Services) What we do",
  title = "Six channels.|*One* growth plan.",
  lead = "Cinema resort shoots, aerial drone surveys, social reels, paid performance funnels, luxury websites, and brand systems — planned together and reported in real bookings.",
  primary = "Check availability",
  primaryLink = "/contact",
  secondary = "See pricing",
  secondaryLink = "/pricing",
  meta = [
    "Stay Stories",
    "Cinema & Drone",
    "Paid Funnels",
    "Social Reels",
    "Web Platforms",
    "Visual Identity",
  ],
  scrollCue = "Scroll",
  chips = [
    { icon: "❤", text: "1.4M views on Amber reel" },
    { icon: "★", text: "New 5-star resort review" },
    { icon: "#1", text: "“luxury resort wayanad”" },
  ],
  centerLabel = "Your property",
  chartLabel = "Direct bookings · last 12 months",
  chartKpi = "+340%",
  chartSub = "vs. the year before",
  chartStats = [
    { k: "Direct", v: "64%" },
    { k: "ROAS", v: "6.8×" },
    { k: "Avg Stay", v: "₹48k" },
  ],
  chartPop = "New inquiry · Amber Woods Resort",
  chartPoints = [12, 18, 16, 24, 22, 31, 36, 34, 45, 52, 61, 74],
  query = "luxury resort marketing kerala",
  ourTitle = "KODE Productions · Luxury Resort Production & Growth Agency",
  ourDomain = "kodeproductions.in",
  others = [
    "Generic hospitality ad agencies — ranked list",
    "Resort photography pricing: what to expect",
    "How to cut OTA reliance cleanly",
  ],
  searchPop = "+340% direct inquiries",
}: RwPageHeroProps) {
  const rootRef = useRef<HTMLElement>(null);
  const objRef = useRef<HTMLDivElement>(null);
  const [w, setW] = useState(1440);
  const [tilt, setTilt] = useState({ tx: 0, ty: 0 });
  const [kp, setKp] = useState(1);
  const [pop, setPop] = useState(true);
  const [typed, setTyped] = useState(query.length);
  const [sph, setSph] = useState(2);

  useLayoutEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const measure = () => {
      if (el.offsetWidth > 0) setW(el.offsetWidth);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const phone = w < 640;
  const tab = w >= 640 && w < 1024;
  const dark = ground === "dark";

  // Subtle 3D tilt following pointer on desktop
  useEffect(() => {
    const el = rootRef.current;
    if (!el || !window.matchMedia("(hover:hover) and (pointer:fine)").matches) return;
    const mv = (e: PointerEvent) => {
      const o = objRef.current;
      if (!o) return;
      const r = o.getBoundingClientRect();
      const nx = Math.min(1, Math.max(0, (e.clientX - r.left) / Math.max(1, r.width))) * 2 - 1;
      const ny = Math.min(1, Math.max(0, (e.clientY - r.top) / Math.max(1, r.height))) * 2 - 1;
      setTilt({ tx: nx, ty: ny });
    };
    const lv = () => setTilt({ tx: 0, ty: 0 });
    el.addEventListener("pointermove", mv);
    el.addEventListener("pointerleave", lv);
    return () => {
      el.removeEventListener("pointermove", mv);
      el.removeEventListener("pointerleave", lv);
    };
  }, []);

  // Search animation cycle (plays after initial settled state)
  useEffect(() => {
    if (object !== "search") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let dead = false;
    const timers: number[] = [];

    const runCycle = () => {
      if (dead) return;
      setSph(1);
      setTyped(0);
      let i = 0;
      const stepType = () => {
        if (dead) return;
        i++;
        setTyped(i);
        if (i < query.length) {
          timers.push(window.setTimeout(stepType, 45 + Math.random() * 40));
        } else {
          timers.push(window.setTimeout(() => !dead && setSph(1), 250));
          timers.push(window.setTimeout(() => !dead && setSph(2), 1400));
          timers.push(window.setTimeout(runCycle, 7600));
        }
      };
      timers.push(window.setTimeout(stepType, 400));
    };

    const initTimer = window.setTimeout(runCycle, 3800);
    return () => {
      dead = true;
      window.clearTimeout(initTimer);
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, [object, query]);

  // Chart animation
  useEffect(() => {
    if (object !== "chart") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const t0 = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, Math.max(0, (t - t0) / 1400));
      setKp(1 - Math.pow(1 - p, 3));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    const iv = window.setInterval(() => {
      setPop(false);
      window.setTimeout(() => setPop(true), 600);
    }, 5200);
    return () => {
      cancelAnimationFrame(raf);
      window.clearInterval(iv);
    };
  }, [object]);

  const pts = chartPoints.length > 1 ? chartPoints : [1, 2];
  const mx = Math.max(...pts);
  const mn = Math.min(...pts);
  const X = (i: number) => 8 + (i / (pts.length - 1)) * 384;
  const Y = (v: number) => 150 - ((v - mn) / Math.max(1e-6, mx - mn)) * 124;
  const line = pts
    .map((v, i) => `${i ? "L" : "M"}${X(i).toFixed(1)} ${Y(v).toFixed(1)}`)
    .join(" ");
  const area = `${line} L${X(pts.length - 1).toFixed(1)} 170 L${X(0).toFixed(1)} 170 Z`;

  const ODOM = ["hospitalitylist.in", "pricingguide.co", "agencyindex.org"];
  const slotOf = (i: number) => {
    if (i === 0) return sph >= 2 ? 0 : 2;
    const k = i - 1;
    return sph >= 2 ? k + 1 : k < 2 ? k : k + 1;
  };

  const renderTitle = () => {
    const lines = title.split("|");
    return lines.map((ln, li) => {
      const segs = ln.split(/(\*[^*]+\*)/g);
      return (
        <span key={li} className="block">
          {segs.map((seg, si) => {
            if (seg.startsWith("*") && seg.endsWith("*")) {
              const word = seg.slice(1, -1);
              return (
                <span
                  key={si}
                  className="inline box-decoration-clone bg-gradient-to-r from-[#703fed] to-[#8c5ff8] text-white px-2.5 sm:px-3 py-0.5 rounded-[0.18em] leading-[1.08] shadow-[0_0_24px_rgba(112,63,237,0.38)]"
                >
                  {word}
                </span>
              );
            }
            return <React.Fragment key={si}>{seg}</React.Fragment>;
          })}
        </span>
      );
    });
  };

  return (
    <section
      ref={rootRef}
      className={`relative pt-32 sm:pt-40 pb-0 overflow-hidden isolate ${
        dark ? "bg-[#07070d] text-white" : "bg-[#ececeb] text-[#0d0e10]"
      }`}
    >
      {/* Subtle Radial Dot Field (Framer Signature Backdrop) */}
      <div
        className="absolute inset-0 -z-10 pointer-events-none"
        style={{
          backgroundImage: dark
            ? "radial-gradient(rgba(255,255,255,0.12) 1px, transparent 1.4px)"
            : "radial-gradient(rgba(13,14,16,0.12) 1px, transparent 1.4px)",
          backgroundSize: "22px 22px",
          WebkitMaskImage: "radial-gradient(60% 70% at 78% 52%, #000 0, transparent 78%)",
          maskImage: "radial-gradient(60% 70% at 78% 52%, #000 0, transparent 78%)",
        }}
        aria-hidden
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 sm:pb-16">
        <div
          className={`grid gap-10 lg:gap-16 items-end ${
            object === "none" ? "grid-cols-1" : "grid-cols-1 lg:grid-cols-12"
          }`}
        >
          {/* Left Copy Column */}
          <div className={object === "none" ? "space-y-6" : "lg:col-span-7 space-y-6"}>
            <div
              className={`inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full text-xs font-mono font-bold tracking-[0.14em] uppercase border ${
                dark
                  ? "bg-white/[0.06] border-white/10 text-[#bfaeff]"
                  : "bg-black/[0.05] border-black/10 text-[#0d0e10]"
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-[#703fed] animate-ping" />
              <span>{eyebrow}</span>
            </div>

            <h1
              className={`text-[38px] sm:text-6xl lg:text-7xl xl:text-[84px] font-black font-heading tracking-[-0.045em] leading-[1.02] ${
                dark ? "text-white" : "text-[#0d0e10]"
              }`}
            >
              {renderTitle()}
            </h1>

            {lead && (
              <p
                className={`text-base sm:text-lg leading-relaxed max-w-xl font-sans ${
                  dark ? "text-zinc-300" : "text-[#4a4a52]"
                }`}
              >
                {lead}
              </p>
            )}

            <div className="flex flex-wrap items-center gap-3 pt-2">
              {primary && (
                <Link
                  href={primaryLink}
                  className="inline-flex items-center gap-3 pl-6 pr-2.5 py-2.5 min-h-[54px] rounded-full bg-[#0d0e10] hover:bg-[#703fed] text-white font-semibold text-sm transition-all duration-300 shadow-[0_10px_30px_rgba(0,0,0,0.2)] group"
                >
                  <span>{primary}</span>
                  <span className="w-9 h-9 rounded-full bg-[#703fed] group-hover:bg-white text-white group-hover:text-[#0d0e10] flex items-center justify-center transition-colors">
                    <Calendar className="w-4 h-4" />
                  </span>
                </Link>
              )}

              {secondary && (
                <Link
                  href={secondaryLink}
                  className={`inline-flex items-center gap-3 pl-6 pr-2.5 py-2.5 min-h-[54px] rounded-full font-semibold text-sm border transition-all duration-300 group ${
                    dark
                      ? "border-white/25 text-white hover:bg-white hover:text-[#0d0e10]"
                      : "border-black/20 text-[#0d0e10] hover:bg-[#0d0e10] hover:text-white"
                  }`}
                >
                  <span>{secondary}</span>
                  <span
                    className={`w-9 h-9 rounded-full flex items-center justify-center transition-colors ${
                      dark
                        ? "bg-white/10 group-hover:bg-[#703fed] group-hover:text-white"
                        : "bg-black/[0.06] group-hover:bg-[#703fed] group-hover:text-white"
                    }`}
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </Link>
              )}
            </div>
          </div>

          {/* Right Signature Object Column */}
          {object !== "none" && (
            <div className="lg:col-span-5 flex justify-center lg:justify-end" style={{ perspective: 1200 }}>
              <div
                ref={objRef}
                className="w-full max-w-[490px] transition-transform duration-150 ease-out"
                style={{
                  transform:
                    !phone && !tab
                      ? `rotateX(${(tilt.ty * -6).toFixed(2)}deg) rotateY(${(tilt.tx * 8).toFixed(2)}deg)`
                      : undefined,
                }}
              >
                {object === "search" && (
                  <div
                    className={`relative p-5 rounded-[24px] shadow-[0_40px_80px_-40px_rgba(0,0,0,0.35)] border ${
                      dark
                        ? "bg-[#121122] border-white/10 text-white"
                        : "bg-white border-black/[0.08] text-[#0d0e10]"
                    }`}
                  >
                    {/* Search Input Bar */}
                    <div
                      className={`flex items-center gap-2.5 h-12 px-4 rounded-full font-mono text-xs sm:text-sm border ${
                        dark
                          ? "bg-white/[0.06] border-white/15 text-white"
                          : "bg-[#ececeb] border-black/[0.08] text-[#0d0e10]"
                      }`}
                    >
                      <Search className="w-4 h-4 opacity-60 shrink-0" />
                      <span className="truncate">
                        {query.slice(0, typed)}
                        <span className="inline-block w-[2px] h-4 bg-current ml-0.5 align-middle animate-pulse" />
                      </span>
                    </div>

                    <p className="mt-3 mb-2.5 px-1 font-mono text-[11px] uppercase tracking-wider text-[#68687a]">
                      {sph ? "About 2,140,000 results" : "Searching..."}
                    </p>

                    {/* Animated SERP Climb List */}
                    <ol className="relative h-[348px] list-none p-0 m-0">
                      {[{ d: ourDomain, t: ourTitle, us: true }, ...others.slice(0, 3).map((t, i) => ({ d: ODOM[i] || "directory.in", t, us: false }))].map(
                        (r, i) => {
                          const slot = slotOf(i);
                          const isTop = r.us && sph >= 2;
                          return (
                            <li
                              key={i}
                              className={`absolute left-0 right-0 top-0 h-[80px] flex items-start gap-3 p-3 rounded-2xl transition-all duration-700 ease-in-out ${
                                r.us
                                  ? isTop
                                    ? dark
                                      ? "bg-[#703fed]/20 border-[1.5px] border-[#8c5ff8] z-10 shadow-[0_12px_30px_rgba(112,63,237,0.25)]"
                                      : "bg-[#ececeb] border-[1.5px] border-[#0d0e10] z-10 shadow-[0_12px_28px_rgba(0,0,0,0.08)]"
                                    : dark
                                    ? "bg-[#1a182d] border border-white/15 z-20 shadow-[0_8px_20px_rgba(0,0,0,0.25)]"
                                    : "bg-[#f6f6f5] border border-black/15 z-20 shadow-[0_8px_20px_rgba(0,0,0,0.06)]"
                                  : "opacity-80"
                              }`}
                              style={{
                                transform: `translateY(${slot * 88}px)`,
                              }}
                            >
                              <span className="w-6 h-6 rounded-full shrink-0 mt-0.5 overflow-hidden bg-black/10 flex items-center justify-center">
                                {r.us ? (
                                  <span className="w-6 h-6 rounded-full bg-gradient-to-br from-[#703fed] to-[#8c5ff8] flex items-center justify-center">
                                    <span className="w-2 h-2 rounded-full bg-white" />
                                  </span>
                                ) : null}
                              </span>

                              <div className="min-w-0 flex-1 space-y-1">
                                <span className="block font-mono text-[11px] text-[#68687a] truncate">
                                  {r.d}
                                </span>
                                <span className="block font-heading text-xs sm:text-sm font-bold leading-tight line-clamp-2">
                                  {r.t}
                                </span>
                                {!r.us && (
                                  <span className="block h-1.5 w-3/4 rounded bg-black/[0.08] mt-1" />
                                )}
                              </div>

                              {r.us && (
                                <span
                                  className={`shrink-0 self-center px-2.5 py-1 rounded-full font-mono text-xs font-bold transition-colors ${
                                    isTop
                                      ? "bg-[#703fed] text-white shadow-[0_0_14px_rgba(112,63,237,0.5)]"
                                      : "bg-black/10 text-current"
                                  }`}
                                >
                                  #{isTop ? 1 : 3}
                                </span>
                              )}
                            </li>
                          );
                        }
                      )}
                    </ol>

                    {/* Floating Result Toast */}
                    {searchPop && (
                      <div
                        className={`hidden sm:inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white text-[#0d0e10] font-mono text-xs shadow-[0_14px_30px_rgba(0,0,0,0.2)] border border-black/10 absolute -right-4 top-[82px] z-20 transition-all duration-500 ${
                          sph >= 2 ? "opacity-100 scale-100" : "opacity-0 scale-75"
                        }`}
                      >
                        <span className="w-5 h-5 rounded-full bg-[#703fed] text-white flex items-center justify-center font-bold text-[10px]">
                          ↗
                        </span>
                        <span>{searchPop}</span>
                        <span className="w-2.5 h-2.5 rounded-full bg-[#ff3e88] ring-2 ring-white" />
                      </div>
                    )}
                  </div>
                )}

                {object === "pulse" && (
                  <div className="relative w-full aspect-square max-w-[440px] mx-auto">
                    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 200 200" aria-hidden>
                      {[0.3, 0.55, 0.8, 1].map((f, i) => (
                        <circle
                          key={i}
                          cx="100"
                          cy="100"
                          r={98 * f}
                          fill="none"
                          stroke={dark ? "rgba(255,255,255,0.16)" : "rgba(13,14,16,0.16)"}
                          strokeWidth="0.5"
                          strokeDasharray={i === 3 ? "1 2" : undefined}
                        />
                      ))}
                      <path
                        d="M100 2V198M2 100H198"
                        fill="none"
                        stroke={dark ? "rgba(255,255,255,0.14)" : "rgba(13,14,16,0.14)"}
                        strokeWidth="0.4"
                      />
                    </svg>

                    {PH_DOTS.map(([x, y], i) => (
                      <span
                        key={i}
                        className={`absolute w-1.5 h-1.5 -ml-[3px] -mt-[3px] rounded-full ${
                          i % 7 === 0 ? "bg-[#703fed] scale-125 shadow-[0_0_8px_#8c5ff8]" : dark ? "bg-white/30" : "bg-black/25"
                        }`}
                        style={{ left: `${x * 100}%`, top: `${y * 100}%` }}
                      />
                    ))}

                    <span className="absolute inset-0 rounded-full border-2 border-[#703fed]/40 animate-ping" style={{ animationDuration: "3.2s" }} />
                    <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full bg-[#0d0e10] flex items-center justify-center shadow-2xl border border-white/15">
                      <span className="w-8 h-8 rounded-full bg-gradient-to-br from-[#703fed] to-[#8c5ff8] flex items-center justify-center">
                        <span className="w-2.5 h-2.5 rounded-full bg-white" />
                      </span>
                    </span>

                    {centerLabel && (
                      <span className="absolute left-1/2 top-[calc(50%+44px)] -translate-x-1/2 px-3 py-1 rounded-full bg-[#0d0e10] text-white font-mono text-[11px] uppercase tracking-wider whitespace-nowrap">
                        {centerLabel}
                      </span>
                    )}

                    {chips.slice(0, 3).map((ch, idx) => {
                      const positions = [
                        "top-[14%] left-[12%]",
                        "top-[22%] right-[6%]",
                        "bottom-[14%] left-[18%]",
                      ];
                      return (
                        <div
                          key={idx}
                          className={`absolute ${positions[idx]} inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white text-[#0d0e10] text-xs font-mono shadow-lg border border-black/10`}
                        >
                          <span className="w-5 h-5 rounded-full bg-[#703fed] text-white flex items-center justify-center text-[10px] font-bold">
                            {ch.icon}
                          </span>
                          <span>{ch.text}</span>
                          <span className="w-2 h-2 rounded-full bg-[#ff3e88]" />
                        </div>
                      );
                    })}
                  </div>
                )}

                {object === "chart" && (
                  <div
                    className={`relative p-6 rounded-[24px] shadow-[0_40px_80px_-40px_rgba(0,0,0,0.35)] border ${
                      dark ? "bg-[#121122] border-white/10 text-white" : "bg-white border-black/[0.08] text-[#0d0e10]"
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs font-mono uppercase tracking-wider text-[#68687a]">
                      <span>{chartLabel}</span>
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/[0.06] text-current">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#ff3e88] animate-ping" />
                        Live
                      </span>
                    </div>
                    <div className="flex items-baseline gap-3 mt-4 mb-2">
                      <b className="text-5xl font-black font-heading tracking-tight">
                        {phCount(chartKpi, kp)}
                      </b>
                      <span className="text-xs font-mono text-[#68687a]">{chartSub}</span>
                    </div>
                    <svg className="w-full h-40 overflow-visible" viewBox="0 0 400 176" preserveAspectRatio="none">
                      <defs>
                        <linearGradient id="rwph-violet-grad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0" stopColor="#703fed" stopOpacity="0.4" />
                          <stop offset="1" stopColor="#703fed" stopOpacity="0" />
                        </linearGradient>
                      </defs>
                      <path d={area} fill="url(#rwph-violet-grad)" />
                      <path
                        d={line}
                        fill="none"
                        stroke={dark ? "#8c5ff8" : "#703fed"}
                        strokeWidth="2.8"
                        strokeLinecap="round"
                      />
                    </svg>
                    <div
                      className={`grid grid-cols-3 gap-3 pt-4 mt-2 border-t ${
                        dark ? "border-white/10" : "border-black/10"
                      }`}
                    >
                      {chartStats.map((s, i) => (
                        <div key={i}>
                          <span className="block font-mono text-[10px] uppercase tracking-wider text-[#68687a]">
                            {s.k}
                          </span>
                          <b className="font-heading text-lg font-bold">{s.v}</b>
                        </div>
                      ))}
                    </div>
                    {chartPop && (
                      <div
                        className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white text-[#0d0e10] font-mono text-xs shadow-lg border border-black/10 absolute left-3 sm:-left-4 -top-3 sm:-top-4 max-w-[calc(100%-24px)] transition-all ${
                          pop ? "opacity-100 scale-100" : "opacity-0 scale-90"
                        }`}
                      >
                        <span className="w-4 h-4 rounded-full bg-[#703fed]" />
                        <span>{chartPop}</span>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Numbered Channel Strip */}
      {meta.length > 0 && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className={`pt-4 pb-6 border-t flex items-center justify-between gap-6 ${
              dark ? "border-white/10" : "border-black/10"
            }`}
          >
            <ul className="flex flex-wrap gap-x-6 gap-y-2 list-none p-0 m-0 font-mono text-xs uppercase tracking-wider">
              {meta.map((item, idx) => (
                <li key={idx} className="inline-flex items-center gap-2">
                  <span className={dark ? "text-[#bfaeff]" : "text-[#68687a]"}>
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {scrollCue && !phone && (
              <div className="hidden sm:flex items-center gap-2.5 font-mono text-xs uppercase tracking-widest text-[#68687a] shrink-0">
                <span className="w-[1.5px] h-5 bg-current/30 relative overflow-hidden">
                  <span className="absolute inset-x-0 top-0 h-1/2 bg-[#703fed] animate-bounce" />
                </span>
                <span>{scrollCue}</span>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}

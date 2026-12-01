"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const RINGS = [0.2, 0.4, 0.6, 0.8, 1];
const TICKS = Array.from({ length: 120 }, (_, i) => {
  const angle = (i * 3 * Math.PI) / 180;
  const long = i % 10 === 0;
  const r1 = 96;
  const r2 = long ? 99.5 : 97.6;
  return {
    x1: 100 + Math.sin(angle) * r1,
    y1: 100 - Math.cos(angle) * r1,
    x2: 100 + Math.sin(angle) * r2,
    y2: 100 - Math.cos(angle) * r2,
    long,
  };
});

export interface Rw404Props {
  readout?: string;
  foundLabel?: string;
  scanLabel?: string;
  chip?: string;
  lead?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export default function Rw404({
  readout = "404 · 0 people reached",
  foundLabel = "Route found",
  scanLabel = "Scanning",
  chip = "This page moved or never existed.",
  lead = "The page or creative artifact you are looking for has been moved, renamed, or does not exist. Pick a way back and we'll get you back on track.",
  primaryLabel = "Back home",
  primaryHref = "/",
  secondaryLabel = "Our services",
  secondaryHref = "/services",
}: Rw404Props) {
  const rootRef = useRef<HTMLElement>(null);
  const srcRef = useRef<HTMLDivElement>(null);
  const bearingRef = useRef<HTMLSpanElement>(null);
  const scopeRef = useRef<HTMLDivElement>(null);

  const [mounted, setMounted] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [found, setFound] = useState<"" | "a" | "b">("");

  useEffect(() => {
    setMounted(true);
    const rm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setReducedMotion(rm);
  }, []);

  // Pointer-following signal source + drifting idle trajectory + live 360deg bearing counter + scroll depth
  useEffect(() => {
    if (!mounted || reducedMotion || !rootRef.current) return;
    const rootEl = rootRef.current;

    let visible = true;
    let tx = -1;
    let ty = -1;
    let x = -1;
    let y = -1;
    let lastMove = -1e9;
    let width = rootEl.offsetWidth || 1440;
    let height = rootEl.offsetHeight || 900;
    let lastBearing = -1;
    const startTime = performance.now();
    let raf = 0;

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
      },
      { rootMargin: "10% 0px 10% 0px" }
    );
    io.observe(rootEl);

    const isFinePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;

    const onPointerMove = (e: PointerEvent) => {
      const rect = rootEl.getBoundingClientRect();
      tx = e.clientX - rect.left;
      ty = e.clientY - rect.top;
      lastMove = performance.now();
    };

    const onResize = () => {
      width = rootEl.offsetWidth || 1440;
      height = rootEl.offsetHeight || 900;
    };

    const onScroll = () => {
      if (!scopeRef.current) return;
      const rect = rootEl.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const sp = Math.min(1, Math.max(0, (vh - rect.top) / (vh + rect.height)));
      const scale = 1 + (sp - 0.5) * 0.45;
      const tyScroll = (sp - 0.5) * 16;
      const op = Math.max(0.15, 1 - Math.max(0, sp - 0.5) * 1.4);
      scopeRef.current.style.transform = `translate(-50%, calc(-50% + ${tyScroll.toFixed(2)}%)) scale(${scale.toFixed(3)})`;
      scopeRef.current.style.opacity = op.toFixed(3);
    };

    if (isFinePointer) {
      rootEl.addEventListener("pointermove", onPointerMove, { passive: true });
    }
    window.addEventListener("resize", onResize, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const tick = (t: number) => {
      if (visible) {
        const idle = !isFinePointer || t - lastMove > 2600;
        if (idle) {
          const q = ((t - startTime) / 1000) * 0.21;
          tx = width * (0.5 + 0.28 * Math.sin(q * 1.3));
          ty = height * (0.52 + 0.22 * Math.sin(q * 0.9 + 1.1));
        }
        if (x < 0) {
          x = tx;
          y = ty;
        } else {
          const k = idle ? 0.03 : 0.16;
          x += (tx - x) * k;
          y += (ty - y) * k;
        }
        if (srcRef.current) {
          srcRef.current.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
        }
        const bearing = Math.floor((((t - startTime) / 7200) * 360) % 360);
        if (bearing !== lastBearing && bearingRef.current) {
          lastBearing = bearing;
          bearingRef.current.textContent = `${String(bearing).padStart(3, "0")}°`;
        }
      }
      raf = window.requestAnimationFrame(tick);
    };

    raf = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(raf);
      io.disconnect();
      rootEl.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", onScroll);
    };
  }, [mounted, reducedMotion]);

  return (
    <section
      ref={rootRef}
      className={`rw4-root relative flex items-center min-h-[100svh] pt-32 pb-20 bg-[#07070d] text-white overflow-hidden isolate ${
        found ? "is-found" : ""
      }`}
    >
      {/* Subtle violet ambient depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[540px] h-[540px] rounded-full bg-[#703fed]/15 blur-[150px] -z-10"
      />

      {/* Radar Scope Background Stage */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div
          ref={scopeRef}
          style={{ transform: "translate(-50%, -50%)" }}
          className="rw4-scope absolute left-1/2 top-1/2 w-[142vw] sm:w-[104vw] lg:w-[min(94svh,980px)] aspect-square"
        >
          {/* Dotted radar screen surface */}
          <div
            className="absolute inset-0 rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(255,255,255,0.045), transparent 70%), radial-gradient(rgba(255,255,255,0.12) 1px, transparent 1.4px) 0 0 / 18px 18px",
              WebkitMaskImage:
                "radial-gradient(circle, #000 58%, transparent 71%)",
              maskImage: "radial-gradient(circle, #000 58%, transparent 71%)",
            }}
          />

          {/* SVG Rings, Crosshairs, and 120 Bearing Ticks */}
          <svg
            className="absolute inset-0 w-full h-full overflow-visible"
            viewBox="0 0 200 200"
          >
            {RINGS.map((f, i) => (
              <circle
                key={i}
                cx="100"
                cy="100"
                r={96 * f}
                fill="none"
                stroke={
                  i === 4
                    ? "rgba(255,255,255,0.26)"
                    : "rgba(255,255,255,0.11)"
                }
                strokeWidth={i === 4 ? 0.35 : 0.25}
              />
            ))}
            <path
              d="M100 2V198M2 100H198"
              fill="none"
              stroke="rgba(255,255,255,0.1)"
              strokeWidth="0.2"
              strokeDasharray="1 1.6"
            />
            {TICKS.map((t, i) => (
              <line
                key={i}
                x1={t.x1}
                y1={t.y1}
                x2={t.x2}
                y2={t.y2}
                stroke={
                  t.long
                    ? "rgba(255,255,255,0.52)"
                    : "rgba(255,255,255,0.22)"
                }
                strokeWidth={t.long ? 0.35 : 0.22}
              />
            ))}
          </svg>

          {/* Rotating Conic KODE Violet Sweep */}
          <div
            className={`rw4-sweep absolute inset-[2%] rounded-full ${
              !reducedMotion ? "rw4-sweep-spin" : ""
            }`}
            style={{
              background:
                "conic-gradient(from 270deg, transparent 0deg, rgba(112,63,237,0.03) 40deg, rgba(140,95,248,0.16) 84deg, rgba(191,174,255,0.28) 90deg, transparent 90.3deg)",
            }}
          >
            <span
              className="absolute left-1/2 top-0 w-px h-1/2 -translate-x-1/2"
              style={{
                background:
                  "linear-gradient(0deg, transparent, #8c5ff8, #bfaeff)",
              }}
            />
          </div>

          {/* Faint static scanlines */}
          <div
            className={`absolute inset-[6%] rounded-full opacity-30 ${
              !reducedMotion ? "rw4-flick" : ""
            }`}
            style={{
              background:
                "repeating-linear-gradient(0deg, rgba(255,255,255,0.05) 0 1px, transparent 1px 4px)",
            }}
          />

          {/* Interactive Blip A (Back home) */}
          <div
            className={`absolute left-[26%] sm:left-[17%] top-[78%] sm:top-[73%] w-0 h-0 transition-opacity duration-300 ${
              found === "a" ? "opacity-100" : "opacity-0"
            }`}
          >
            <span className="absolute -left-1.5 -top-1.5 w-3 h-3 rounded-full bg-[#8c5ff8] shadow-[0_0_20px_5px_rgba(140,95,248,0.75)]">
              <span className="absolute -inset-1 rounded-full border-2 border-[#bfaeff] animate-ping" />
            </span>
            <span className="absolute left-3.5 sm:left-auto sm:right-3.5 top-0 -translate-y-1/2 px-2.5 py-1 rounded-full bg-[#703fed] text-white font-mono text-[11px] font-semibold uppercase tracking-[0.1em] whitespace-nowrap shadow-lg">
              {primaryLabel}
            </span>
          </div>

          {/* Interactive Blip B (Our services) */}
          <div
            className={`absolute left-[72%] sm:left-[83%] top-[22%] sm:top-[27%] w-0 h-0 transition-opacity duration-300 ${
              found === "b" ? "opacity-100" : "opacity-0"
            }`}
          >
            <span className="absolute -left-1.5 -top-1.5 w-3 h-3 rounded-full bg-[#8c5ff8] shadow-[0_0_20px_5px_rgba(140,95,248,0.75)]">
              <span className="absolute -inset-1 rounded-full border-2 border-[#bfaeff] animate-ping" />
            </span>
            <span className="absolute left-3.5 top-0 -translate-y-1/2 px-2.5 py-1 rounded-full bg-[#703fed] text-white font-mono text-[11px] font-semibold uppercase tracking-[0.1em] whitespace-nowrap shadow-lg">
              {secondaryLabel}
            </span>
          </div>

          {/* Central Radar Hub Core */}
          <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-white/30">
            <span className="absolute -inset-1 rounded-full border border-white/30 animate-ping [animation-duration:2.8s]" />
          </span>
        </div>
      </div>

      {/* Pointer Signal Ring Source */}
      {mounted && !reducedMotion && (
        <div
          ref={srcRef}
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-0 w-0 h-0 -z-10 will-change-transform"
        >
          <span className="rw4-src-ring rw4-src-1" />
          <span className="rw4-src-ring rw4-src-2" />
          <span className="rw4-src-ring rw4-src-3" />
          <span className="absolute -left-1 -top-1 w-2 h-2 rounded-full bg-[#8c5ff8] shadow-[0_0_16px_4px_rgba(140,95,248,0.65)]" />
        </div>
      )}

      {/* Centered Editorial Copy + Navigation Rescue */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col items-center text-center gap-5 sm:gap-6">
        {/* Status Readout Pill */}
        <div className="inline-flex items-center gap-2.5 pl-3 pr-3.5 py-2 rounded-full bg-[#07070d]/70 backdrop-blur-md border border-white/[0.16] font-mono text-[11px] sm:text-xs uppercase tracking-[0.1em]">
          <span
            className={`w-2 h-2 rounded-full transition-colors ${
              found
                ? "bg-[#8c5ff8] shadow-[0_0_10px_#8c5ff8]"
                : "bg-[#ff3e88] animate-pulse"
            }`}
          />
          <span className="text-white">{found ? foundLabel : readout}</span>
          <span
            aria-hidden="true"
            className="pl-2.5 border-l border-white/[0.18] text-zinc-300 tabular-nums inline-flex items-center gap-1.5"
          >
            <span className="hidden sm:inline">{scanLabel}</span>
            <span ref={bearingRef}>{reducedMotion ? "040°" : "000°"}</span>
          </span>
        </div>

        {/* Display Headline */}
        <h1 className="text-6xl sm:text-8xl lg:text-[9.5rem] font-black font-heading tracking-[-0.06em] leading-[0.88] text-white drop-shadow-[0_8px_40px_rgba(7,7,13,0.9)]">
          Signal{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#bfaeff] via-[#8c5ff8] to-[#703fed]">
            lost.
          </span>
        </h1>

        {/* White Notification Chip */}
        <div className="relative inline-flex items-center gap-2.5 pl-2 pr-4 py-1.5 mt-1 rounded-full bg-white text-[#0D0E10] text-xs font-mono shadow-[0_20px_44px_-16px_rgba(0,0,0,0.8)] max-w-full">
          <span className="w-6 h-6 rounded-full bg-[#703fed] text-white font-heading font-bold text-sm flex items-center justify-center shrink-0">
            ?
          </span>
          <span className="text-left leading-snug">{chip}</span>
          <span
            aria-hidden="true"
            className="absolute -right-1 -top-1 w-2.5 h-2.5 rounded-full bg-[#ff3e88] ring-2 ring-white"
          />
        </div>

        {/* Lead Paragraph */}
        <p className="max-w-md text-base sm:text-[17px] text-zinc-300 leading-relaxed font-sans">
          {lead}
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 w-full sm:w-auto pt-2">
          <Link
            href={primaryHref}
            onPointerEnter={() => setFound("a")}
            onPointerLeave={() => setFound("")}
            onFocus={() => setFound("a")}
            onBlur={() => setFound("")}
            className="group relative inline-flex items-center justify-between gap-3 pl-6 pr-2.5 py-2.5 min-h-[54px] rounded-full bg-[#703fed] hover:bg-white text-white hover:text-[#0D0E10] font-semibold text-sm transition-all duration-300 shadow-[0_14px_34px_-10px_rgba(112,63,237,0.75)]"
          >
            <span>{primaryLabel}</span>
            <span className="w-9 h-9 rounded-full bg-[#0D0E10] text-[#bfaeff] group-hover:bg-[#703fed] group-hover:text-white flex items-center justify-center transition-colors">
              <ArrowUpRight className="w-4 h-4" />
            </span>
          </Link>

          <Link
            href={secondaryHref}
            onPointerEnter={() => setFound("b")}
            onPointerLeave={() => setFound("")}
            onFocus={() => setFound("b")}
            onBlur={() => setFound("")}
            className="group relative inline-flex items-center justify-between gap-3 pl-6 pr-2.5 py-2.5 min-h-[54px] rounded-full bg-white/[0.08] hover:bg-white text-white hover:text-[#0D0E10] border border-white/[0.22] hover:border-white font-semibold text-sm backdrop-blur-md transition-all duration-300"
          >
            <span>{secondaryLabel}</span>
            <span className="w-9 h-9 rounded-full bg-white/[0.14] group-hover:bg-[#0D0E10] text-white flex items-center justify-center transition-colors">
              <ArrowUpRight className="w-4 h-4" />
            </span>
          </Link>
        </div>
      </div>

      <style jsx>{`
        .rw4-sweep-spin {
          animation: rw4-spin 7.2s linear infinite;
        }
        .rw4-flick {
          animation: rw4-flick 3.4s steps(1) infinite;
        }
        .rw4-src-ring {
          position: absolute;
          left: -135px;
          top: -135px;
          width: 270px;
          height: 270px;
          border-radius: 50%;
          box-shadow: inset 0 0 0 1.5px rgba(140, 95, 248, 0.72);
          transform: scale(0);
          opacity: 0;
          animation: rw4-src 3.6s cubic-bezier(0.2, 0.6, 0.3, 1) infinite;
        }
        .rw4-src-2 {
          animation-delay: 1.2s;
        }
        .rw4-src-3 {
          animation-delay: 2.4s;
        }
        @keyframes rw4-spin {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
        @keyframes rw4-flick {
          0%,
          100% {
            opacity: 0.25;
            transform: translateY(0);
          }
          7% {
            opacity: 0.45;
            transform: translateY(2px);
          }
          9% {
            opacity: 0.2;
            transform: translateY(-1px);
          }
          53% {
            opacity: 0.38;
          }
          55% {
            opacity: 0.25;
          }
        }
        @keyframes rw4-src {
          0% {
            transform: scale(0.05);
            opacity: 0.9;
          }
          100% {
            transform: scale(1);
            opacity: 0;
          }
        }
      `}</style>
    </section>
  );
}

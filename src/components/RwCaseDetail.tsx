"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Expand,
  Film,
  MapPin,
  MessageCircle,
  Play,
  Sparkles,
  Star,
  X,
} from "lucide-react";
import type { ProjectItem, ProjectVideoItem } from "@/data/projectsData";
import type { TestimonialItem } from "@/data/testimonialsData";
import VideoModal from "@/components/VideoModal";

export interface CaseMetricSpec {
  metricLabel: string;
  beforeValue: string;
  afterValue: string;
  unit: string;
  growthValue: string;
  chartLabel: string;
}

export interface RwCaseDetailProps {
  project: ProjectItem;
  projectIndex: number;
  totalProjects: number;
  nextProject: ProjectItem | null;
  metric: CaseMetricSpec;
  testimonial: TestimonialItem | null;
}

const DV0 = 0.85;
const DV1 = 0.15;

function clamp01(v: number) {
  return Math.min(1, Math.max(0, v));
}

function csParse(s: string) {
  const m = String(s || "")
    .trim()
    .match(/^([^\d.-]*)(-?[\d,]*\.?\d+)(.*)$/);
  if (!m) return null;
  const raw = m[2];
  return {
    pre: m[1],
    n: parseFloat(raw.replace(/,/g, "")),
    dec: (raw.split(".")[1] || "").length,
    grp: raw.includes(","),
    suf: m[3],
  };
}

function csFmt(n: number, dec: number, grp: boolean) {
  return n.toLocaleString("en-US", {
    minimumFractionDigits: dec,
    maximumFractionDigits: dec,
    useGrouping: grp || Math.abs(n) >= 10000,
  });
}

function csHash(s: string) {
  let h = 7;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h;
}

function csRise(slug: string) {
  const h = csHash(slug);
  const N = 13;
  const pts: [number, number][] = [];
  for (let i = 0; i < N; i++) {
    const t = i / (N - 1);
    const base = 276 - Math.pow(t, 1.7) * 236;
    const wig =
      i === 0 || i === N - 1 ? 0 : (((h >> ((i % 10) * 3)) & 7) - 3.5) * 7;
    pts.push([t * 1000, Math.max(22, Math.min(290, base + wig))]);
  }
  let d = `M${pts[0][0]},${pts[0][1]}`;
  for (let i = 1; i < N; i++) {
    const [x0, y0] = pts[i - 1];
    const [x1, y1] = pts[i];
    const cx = (x0 + x1) / 2;
    d += ` C${cx},${y0} ${cx},${y1} ${x1},${y1}`;
  }
  return d;
}

function csFlat(slug: string) {
  const h = csHash(`${slug}b`);
  let d = "M0,262";
  for (let i = 1; i <= 12; i++) {
    const y = 262 + (((h >> ((i % 10) * 3)) & 7) - 3.5) * 2.2;
    d += ` L${(i / 12) * 1000},${y.toFixed(1)}`;
  }
  return d;
}

export default function RwCaseDetail({
  project,
  projectIndex,
  totalProjects,
  nextProject,
  metric,
  testimonial,
}: RwCaseDetailProps) {
  const rootRef = useRef<HTMLElement>(null);
  const viewRef = useRef<HTMLDivElement>(null);
  const handleRef = useRef<HTMLDivElement>(null);
  const numElRef = useRef<HTMLSpanElement>(null);
  const chipRef = useRef<HTMLDivElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);
  const stripNumRef = useRef<HTMLElement>(null);
  const artRef = useRef<HTMLDivElement>(null);

  const [entered, setEntered] = useState(false);
  const [stripDrawn, setStripDrawn] = useState(false);
  const [activeBlock, setActiveBlock] = useState(0);
  const [lightboxImg, setLightboxImg] = useState<string | null>(null);
  const [activeVideo, setActiveVideo] = useState<ProjectVideoItem | null>(null);

  const engineRef = useRef({
    mode: "scroll" as "scroll" | "manual",
    dv: DV0,
    man: 0.5,
  });

  const bef = csParse(metric.beforeValue);
  const aft = csParse(metric.afterValue);

  const txtAt = (t: number) => {
    if (!aft) return `${metric.afterValue}${metric.unit}`;
    const from = bef ? bef.n : 0;
    return `${aft.pre}${csFmt(from + (aft.n - from) * t, aft.dec, aft.grp)}${aft.suf}${metric.unit}`;
  };

  useEffect(() => {
    const id = window.requestAnimationFrame(() => setEntered(true));
    return () => window.cancelAnimationFrame(id);
  }, [project.slug]);

  // Esc closes gallery lightbox
  useEffect(() => {
    if (!lightboxImg) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxImg(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxImg]);

  // Interactive Compare Viewer Engine: scroll scrub (85% -> 15%) + drag pointer
  useEffect(() => {
    const V = viewRef.current;
    if (!V) return;

    const e = engineRef.current;
    e.mode = "scroll";
    e.dv = DV0;

    let lastDv = -1;
    let lastTxt = "";
    let lastAria = -1;
    let raf = 0;

    const step = () => {
      const r = V.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const span = Math.max(80, Math.min(vh * 0.76, vh * 0.88 - (vh * 0.7 - r.height)));
      const st = clamp01((vh * 0.88 - r.top) / span);
      const want = e.mode === "manual" ? e.man : DV0 + (DV1 - DV0) * st;

      e.dv =
        e.mode === "manual" || lastDv < 0
          ? want
          : e.dv + (want - e.dv) * 0.22;
      if (Math.abs(e.dv - want) < 0.0006) e.dv = want;

      if (Math.abs(e.dv - lastDv) > 0.0004 || e.dv !== lastDv) {
        lastDv = e.dv;
        V.style.setProperty("--dv", e.dv.toFixed(4));
        const t = clamp01((DV0 - e.dv) / (DV0 - DV1));
        V.style.setProperty("--dt", t.toFixed(4));

        const tx = txtAt(t);
        if (tx !== lastTxt && numElRef.current) {
          lastTxt = tx;
          numElRef.current.textContent = tx;
        }
        const a = Math.round(e.dv * 100);
        if (a !== lastAria && handleRef.current) {
          lastAria = a;
          handleRef.current.setAttribute("aria-valuenow", String(a));
          handleRef.current.setAttribute("aria-valuetext", `${100 - a}% after`);
        }
      }

      if (e.mode === "scroll" && Math.abs(e.dv - want) > 0.0008) {
        raf = window.requestAnimationFrame(step);
      } else {
        raf = 0;
      }
    };

    const kick = () => {
      if (!raf) raf = window.requestAnimationFrame(step);
    };

    step();
    window.addEventListener("scroll", kick, { passive: true });
    window.addEventListener("resize", kick);

    let pointerId = -1;
    let x0 = 0;
    let y0 = 0;
    let drag = false;
    let cx = 0;
    let cy = 0;
    let tx = 0;
    let ty = 0;
    let inside = false;
    let chipRaf = 0;

    const setFrom = (clientX: number) => {
      const r = V.getBoundingClientRect();
      e.mode = "manual";
      e.man = Math.min(0.97, Math.max(0.03, (clientX - r.left) / Math.max(1, r.width)));
      step();
    };

    const tickChip = () => {
      const ch = chipRef.current;
      if (!ch || !inside) {
        chipRaf = 0;
        return;
      }
      cx += (tx - cx) * 0.24;
      cy += (ty - cy) * 0.24;
      ch.style.transform = `translate3d(${cx.toFixed(1)}px, ${cy.toFixed(1)}px, 0)`;
      if (Math.abs(tx - cx) > 0.4 || Math.abs(ty - cy) > 0.4) {
        chipRaf = window.requestAnimationFrame(tickChip);
      } else {
        chipRaf = 0;
      }
    };

    const onDown = (ev: PointerEvent) => {
      if ((ev.target as HTMLElement)?.closest?.("a")) return;
      pointerId = ev.pointerId;
      x0 = ev.clientX;
      y0 = ev.clientY;
      drag =
        ev.pointerType === "mouse" ||
        (ev.target as HTMLElement)?.closest?.(".rwcs-handle") !== null;
      if (drag) {
        try {
          V.setPointerCapture(pointerId);
        } catch {}
        setFrom(ev.clientX);
        V.classList.add("is-drag");
      }
    };

    const onMove = (ev: PointerEvent) => {
      const r = V.getBoundingClientRect();
      tx = ev.clientX - r.left;
      ty = ev.clientY - r.top;
      if (!inside) {
        cx = tx;
        cy = ty;
      }
      inside = true;
      if (!chipRaf) chipRaf = window.requestAnimationFrame(tickChip);

      if (ev.pointerId !== pointerId) return;
      if (
        !drag &&
        Math.abs(ev.clientX - x0) > 8 &&
        Math.abs(ev.clientX - x0) > Math.abs(ev.clientY - y0)
      ) {
        drag = true;
        try {
          V.setPointerCapture(pointerId);
        } catch {}
        V.classList.add("is-drag");
      }
      if (drag) setFrom(ev.clientX);
    };

    const onUp = () => {
      pointerId = -1;
      drag = false;
      V.classList.remove("is-drag");
    };

    const onLeave = () => {
      inside = false;
    };

    V.addEventListener("pointerdown", onDown);
    V.addEventListener("pointermove", onMove);
    V.addEventListener("pointerup", onUp);
    V.addEventListener("pointercancel", onUp);
    V.addEventListener("pointerleave", onLeave);

    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      if (chipRaf) window.cancelAnimationFrame(chipRaf);
      window.removeEventListener("scroll", kick);
      window.removeEventListener("resize", kick);
      V.removeEventListener("pointerdown", onDown);
      V.removeEventListener("pointermove", onMove);
      V.removeEventListener("pointerup", onUp);
      V.removeEventListener("pointercancel", onUp);
      V.removeEventListener("pointerleave", onLeave);
    };
  }, [project.slug, metric.beforeValue, metric.afterValue, metric.unit]);

  // Result strip count-up + SVG draw-in
  useEffect(() => {
    const el = stripRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (es) => {
        if (es[0]?.isIntersecting) {
          io.disconnect();
          setStripDrawn(true);
        }
      },
      { threshold: 0.25 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [project.slug]);

  useEffect(() => {
    if (!stripDrawn) return;
    const t0 = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const t = clamp01((now - t0 - 150) / 1400);
      const e = 1 - Math.pow(1 - t, 3);
      if (stripNumRef.current) {
        const tx = txtAt(e);
        if (stripNumRef.current.textContent !== tx) {
          stripNumRef.current.textContent = tx;
        }
      }
      if (t < 1) raf = window.requestAnimationFrame(tick);
    };
    raf = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(raf);
  }, [stripDrawn, project.slug, metric.beforeValue, metric.afterValue, metric.unit]);

  // Article reading rail (--rp + active block highlight)
  useEffect(() => {
    const A = artRef.current;
    if (!A) return;
    let raf = 0;

    const measure = () => {
      const r = A.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const p = clamp01((vh * 0.55 - r.top) / Math.max(1, r.height - vh * 0.3));
      A.style.setProperty("--rp", p.toFixed(4));

      const blocks = Array.from(A.querySelectorAll<HTMLElement>(".rwcs-blk"));
      let current = 0;
      blocks.forEach((b, i) => {
        if (b.getBoundingClientRect().top < vh * 0.55) current = i;
      });
      setActiveBlock((prev) => (prev !== current ? current : prev));
    };

    const onScroll = () => {
      window.cancelAnimationFrame(raf);
      raf = window.requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [project.slug]);

  const handleKeyDown = (ev: React.KeyboardEvent) => {
    const V = viewRef.current;
    if (!V) return;
    const e = engineRef.current;
    let v = e.mode === "manual" ? e.man : e.dv;
    if (ev.key === "ArrowLeft" || ev.key === "ArrowDown") v -= 0.05;
    else if (ev.key === "ArrowRight" || ev.key === "ArrowUp") v += 0.05;
    else if (ev.key === "Home") v = 0.03;
    else if (ev.key === "End") v = 0.97;
    else if (ev.key === "PageDown") v -= 0.2;
    else if (ev.key === "PageUp") v += 0.2;
    else return;
    ev.preventDefault();
    e.mode = "manual";
    e.man = Math.min(0.97, Math.max(0.03, v));
    e.dv = e.man;
    V.style.setProperty("--dv", e.dv.toFixed(4));
    const t = clamp01((DV0 - e.dv) / (DV0 - DV1));
    V.style.setProperty("--dt", t.toFixed(4));
    if (numElRef.current) numElRef.current.textContent = txtAt(t);
    const a = Math.round(e.dv * 100);
    handleRef.current?.setAttribute("aria-valuenow", String(a));
    handleRef.current?.setAttribute("aria-valuetext", `${100 - a}% after`);
  };

  const titleWords = project.title.trim().split(/\s+/);
  const titleLast = titleWords.length > 1 ? titleWords.pop()! : project.title;
  const titleStart = titleWords.join(" ");

  const risePath = csRise(project.slug);
  const flatPath = csFlat(project.slug);

  const railChapters = [
    "The Challenge",
    "Execution & Direction",
    "Property Photos",
    "Property Videos",
    "Impact & Outcomes",
  ];

  const executionSteps = [
    {
      title: "01 · Creative & Pre-Production",
      detail: project.creativeDirection,
    },
    {
      title: "02 · On-Location Execution",
      detail: project.solution,
    },
    ...project.servicesProvided.map((srv, idx) => ({
      title: `${String(idx + 3).padStart(2, "0")} · ${srv}`,
      detail: `Delivered under ${project.category} scope for ${project.client} in ${project.location}.`,
    })),
  ];

  const whatsAppText = encodeURIComponent(
    `Hello KODE Productions! I'd like to discuss a ${project.category} project similar to ${project.title}.`
  );

  return (
    <section
      ref={rootRef}
      className={`rw rw-sec rwcs bg-[#ECECEB] text-[#0D0E10] overflow-x-clip ${
        entered ? "is-on" : ""
      } ${stripDrawn ? "is-drawn" : ""}`}
    >
      {/* ---------------- DARK CASE HERO + INTERACTIVE COMPARE VIEWER ---------------- */}
      <div className="bg-[#07070d] text-white pt-32 sm:pt-40 pb-16 sm:pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-14">
          {/* Breadcrumb + Case Index */}
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center justify-between gap-4 font-mono text-xs tracking-[0.12em] uppercase text-zinc-400"
          >
            <Link
              href="/projects"
              className="group inline-flex items-center gap-2.5 text-white hover:text-[#bfaeff] transition-colors"
            >
              <span className="w-8 h-8 rounded-full border border-white/25 group-hover:bg-[#703fed] group-hover:border-[#703fed] flex items-center justify-center transition-all group-hover:-translate-x-0.5">
                <ArrowLeft className="w-3.5 h-3.5" />
              </span>
              <span>All Case Studies</span>
            </Link>

            <span>
              CASE STUDY {String(projectIndex + 1).padStart(2, "0")} /{" "}
              {String(totalProjects).padStart(2, "0")}
            </span>
          </nav>

          {/* Split Title + Metadata */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/[0.06] border border-white/15 font-mono text-xs uppercase tracking-[0.1em] text-[#bfaeff]">
                <span className="w-2 h-2 rounded-full bg-[#703fed] animate-pulse" />
                <span>
                  {project.client} · {project.location}
                </span>
              </div>

              <h1 className="text-4xl sm:text-6xl xl:text-7xl font-black font-heading tracking-tight leading-[0.96] text-white">
                {titleStart && <span>{titleStart} </span>}
                <span className="inline-block bg-gradient-to-r from-[#703fed] to-[#8c5ff8] text-white px-3 py-0.5 rounded-[0.18em]">
                  {titleLast}
                </span>
              </h1>

              <p className="text-base sm:text-lg text-zinc-300 leading-relaxed max-w-2xl font-sans">
                {project.shortDescription}
              </p>
            </div>

            {/* 4-cell Meta Grid */}
            <dl className="lg:col-span-5 grid grid-cols-2 gap-x-6 gap-y-5 m-0">
              <div className="pt-3.5 border-t border-white/15">
                <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-400 mb-1">
                  Client
                </dt>
                <dd className="text-sm sm:text-base font-medium text-white m-0">
                  {project.client}
                </dd>
              </div>
              <div className="pt-3.5 border-t border-white/15">
                <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-400 mb-1">
                  Category · Year
                </dt>
                <dd className="text-sm sm:text-base font-medium text-white m-0">
                  {project.category} · {project.year}
                </dd>
              </div>
              <div className="col-span-2 pt-3.5 border-t border-white/15">
                <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-400 mb-2.5">
                  Scope Delivered
                </dt>
                <dd className="flex flex-wrap gap-1.5 m-0">
                  {project.servicesProvided.map((srv) => (
                    <span
                      key={srv}
                      className="px-3 py-1 rounded-full bg-[#703fed] text-white font-mono text-[11px] tracking-[0.04em]"
                    >
                      {srv}
                    </span>
                  ))}
                </dd>
              </div>
            </dl>
          </div>

          {/* Interactive Full-Width Before / After Compare Viewer */}
          <div
            ref={viewRef}
            className="rwcs-view"
            style={
              {
                "--dv": DV0,
                "--dt": 0,
              } as React.CSSProperties
            }
          >
            {/* AFTER LAYER */}
            <div className="rwcs-lay rwcs-after">
              {project.videoSrc ? (
                <video
                  autoPlay
                  loop
                  muted
                  playsInline
                  poster={project.coverImage}
                  className="rwcs-media"
                >
                  <source src={project.videoSrc} type="video/mp4" />
                </video>
              ) : (
                <img
                  src={project.coverImage}
                  alt={`${project.title} showcase`}
                  draggable={false}
                  className="rwcs-media"
                />
              )}
              <i className="rwcs-scrim" />
              <svg
                className="rwcs-ch rwcs-ch-a"
                viewBox="0 0 1000 300"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id={`rwcs-g-${project.slug}`} x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0" stopColor="#8C5FF8" stopOpacity="0.45" />
                    <stop offset="1" stopColor="#8C5FF8" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path
                  d={`${risePath} L1000,300 L0,300 Z`}
                  fill={`url(#rwcs-g-${project.slug})`}
                />
                <path
                  d={risePath}
                  className="rwcs-ln"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
              <div className="rwcs-num rwcs-num-a">
                <span className="rwcs-pill is-a font-mono">
                  <i />
                  After KODE
                </span>
                <span className="rwcs-big font-heading">
                  <span ref={numElRef}>{txtAt(0)}</span>
                </span>
              </div>
            </div>

            {/* BEFORE LAYER (clipped) */}
            <div className="rwcs-lay rwcs-before">
              <img
                src={project.coverImage}
                alt=""
                draggable={false}
                className="rwcs-media"
              />
              <i className="rwcs-scrim" />
              <svg
                className="rwcs-ch"
                viewBox="0 0 1000 300"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d={flatPath}
                  className="rwcs-fl"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
              <div className="rwcs-num rwcs-num-b">
                <span className="rwcs-pill font-mono">Before</span>
                <span className="rwcs-ghost font-heading">
                  {metric.beforeValue}
                  {metric.unit}
                </span>
              </div>
            </div>

            {/* Viewer Top Bar */}
            <div className="rwcs-vt font-mono">
              <span className="rwcs-cl">
                <i className="w-2 h-2 rounded-full bg-[#FF3E88] animate-pulse" />
                {project.client} · {project.year}
              </span>
              <span className="rwcs-ml">{metric.metricLabel}</span>
            </div>

            {/* Divider line */}
            <div className="rwcs-div" aria-hidden="true">
              <i />
            </div>

            {/* Draggable Handle */}
            <div
              ref={handleRef}
              className="rwcs-handle"
              role="slider"
              tabIndex={0}
              aria-label="Compare before and after visual impact"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(DV0 * 100)}
              onKeyDown={handleKeyDown}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d="M9 7l-5 5 5 5M15 7l5 5-5 5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            {/* Hover Drag Cursor Chip */}
            <div ref={chipRef} className="rwcs-cur" aria-hidden="true">
              <b className="font-mono">Drag</b>
            </div>
          </div>

          {/* 3-Cell Result Strip */}
          <div ref={stripRef} className="rwcs-strip">
            <div className="rwcs-sc">
              <p className="rwcs-lab font-mono">
                <i />
                {metric.metricLabel}
              </p>
              <p className="rwcs-ba font-heading">
                <s>
                  {metric.beforeValue}
                  {metric.unit}
                </s>
                <span aria-hidden="true">→</span>
                <b ref={stripNumRef}>
                  {metric.afterValue}
                  {metric.unit}
                </b>
              </p>
            </div>

            <div className="rwcs-sc rwcs-chart">
              <svg viewBox="0 0 1000 300" preserveAspectRatio="none" aria-hidden="true">
                <path
                  d="M0,299 H1000"
                  className="rwcs-base"
                  vectorEffect="non-scaling-stroke"
                />
                <path
                  d={risePath}
                  pathLength={1}
                  className="rwcs-draw"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
              <p className="rwcs-lab font-mono">{metric.chartLabel}</p>
            </div>

            <div className="rwcs-sc rwcs-gr">
              <p className="rwcs-lab font-mono">Library Scale</p>
              <p className="rwcs-grn font-heading text-white">{metric.growthValue}</p>
            </div>
          </div>
        </div>
      </div>

      {/* ---------------- CHALK ARTICLE + STICKY READING RAIL ---------------- */}
      <div className="bg-[#ECECEB] text-[#0D0E10] py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20 sm:space-y-28">
          <div
            ref={artRef}
            className="rwcs-grid"
            style={{ "--rp": 0 } as React.CSSProperties}
          >
            {/* Sticky Left Reading Rail */}
            <aside className="hidden lg:block rwcs-rail" aria-label="Case study sections">
              <div className="rwcs-rail-in">
                <i className="rwcs-rail-l" aria-hidden="true">
                  <b />
                </i>
                <ol className="font-mono">
                  {railChapters.map((title, i) => (
                    <li key={title} className={i <= activeBlock ? "is-on" : ""}>
                      <span>{String(i + 1).padStart(2, "0")}</span>
                      <span>{title}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </aside>

            {/* Right Narrative Columns */}
            <div className="space-y-16 sm:space-y-24">
              {/* 01 The Challenge */}
              <article className="rwcs-blk space-y-5">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#68687A]">
                  (01) THE CHALLENGE
                </p>
                <h2 className="text-3xl sm:text-5xl font-black font-heading tracking-tight text-[#0D0E10]">
                  Brand Story &amp;{" "}
                  <span className="inline-block bg-[#703fed] text-white px-2.5 py-0.5 rounded-[0.18em]">
                    Visual Gap.
                  </span>
                </h2>
                <p className="text-xl sm:text-2xl font-medium leading-snug text-[#0D0E10] font-heading">
                  {project.overview}
                </p>
                <p className="text-base sm:text-lg text-[#3A3B45] leading-relaxed max-w-3xl font-sans">
                  {project.challenge}
                </p>
              </article>

              {/* 02 What We Did */}
              <article className="rwcs-blk space-y-6">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#68687A]">
                  (02) WHAT WE DID
                </p>
                <h2 className="text-3xl sm:text-5xl font-black font-heading tracking-tight text-[#0D0E10]">
                  Creative Direction &amp;{" "}
                  <span className="inline-block bg-[#703fed] text-white px-2.5 py-0.5 rounded-[0.18em]">
                    Execution.
                  </span>
                </h2>

                <ol className="list-none p-0 m-0 divide-y divide-black/10 border-y border-black/10">
                  {executionSteps.map((step, i) => (
                    <li
                      key={i}
                      className="grid grid-cols-[40px_1fr] gap-4 py-5 items-start"
                    >
                      <span className="w-9 h-9 rounded-full bg-[#703fed] text-white flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-4 h-4 stroke-[2.6]" />
                      </span>
                      <div className="space-y-1">
                        <h3 className="text-lg sm:text-xl font-bold font-heading text-[#0D0E10]">
                          {step.title}
                        </h3>
                        <p className="text-sm sm:text-base text-[#454652] leading-relaxed font-sans">
                          {step.detail}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </article>

              {/* 03 Property Photos Gallery */}
              <article className="rwcs-blk space-y-6">
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div className="space-y-2">
                    <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#68687A]">
                      (03) PROPERTY PHOTOS
                    </p>
                    <h2 className="text-3xl sm:text-5xl font-black font-heading tracking-tight text-[#0D0E10]">
                      Property{" "}
                      <span className="inline-block bg-[#703fed] text-white px-2.5 py-0.5 rounded-[0.18em]">
                        Photos.
                      </span>
                    </h2>
                  </div>
                  <span className="font-mono text-xs uppercase tracking-[0.1em] text-[#68687A]">
                    {project.gallery.length} Sanity-Ready Slots · Click to inspect
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                  {project.gallery.map((img, idx) => (
                    <button
                      key={`${img}-${idx}`}
                      type="button"
                      onClick={() => setLightboxImg(img)}
                      className="group relative aspect-[4/3] rounded-2xl overflow-hidden bg-[#dcdcd5] border border-black/10 text-left focus:outline-none focus:ring-2 focus:ring-[#703fed]"
                    >
                      <img
                        src={img}
                        alt={`${project.title} photo ${idx + 1}`}
                        loading={idx < 3 ? "eager" : "lazy"}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-between p-3.5 text-white">
                        <span className="font-mono text-[11px] uppercase tracking-wider">
                          Photo {String(idx + 1).padStart(2, "0")}
                        </span>
                        <span className="w-7 h-7 rounded-full bg-[#703fed] flex items-center justify-center">
                          <Expand className="w-3.5 h-3.5" />
                        </span>
                      </span>
                    </button>
                  ))}
                </div>
              </article>

              {/* 04 Property Videos */}
              <article className="rwcs-blk space-y-6">
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div className="space-y-2">
                    <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#68687A]">
                      (04) PROPERTY VIDEOS
                    </p>
                    <h2 className="text-3xl sm:text-5xl font-black font-heading tracking-tight text-[#0D0E10]">
                      Property{" "}
                      <span className="inline-block bg-[#703fed] text-white px-2.5 py-0.5 rounded-[0.18em]">
                        Videos.
                      </span>
                    </h2>
                  </div>
                  <span className="font-mono text-xs uppercase tracking-[0.1em] text-[#68687A] inline-flex items-center gap-1.5">
                    <Film className="w-3.5 h-3.5 text-[#703fed]" />
                    <span>{project.videos.length} Cinema Cuts · Click to play</span>
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                  {project.videos.map((vid, idx) => (
                    <button
                      key={vid.id || idx}
                      type="button"
                      onClick={() => setActiveVideo(vid)}
                      className="group relative flex flex-col rounded-2xl overflow-hidden bg-[#0D0E10] text-white border border-black/15 text-left focus:outline-none focus:ring-2 focus:ring-[#703fed] shadow-[0_18px_40px_-24px_rgba(0,0,0,0.45)] transition-transform duration-300 hover:-translate-y-1"
                    >
                      <div className="relative w-full aspect-[16/10] overflow-hidden bg-[#141126]">
                        <img
                          src={vid.posterImage}
                          alt={vid.title}
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 opacity-90 group-hover:opacity-100"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0D0E10]/90 via-black/15 to-transparent" />

                        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/75 border border-white/15 font-mono text-[10px] uppercase tracking-wider text-zinc-200">
                          {vid.aspect === "vertical" ? "9:16 Reel" : "16:9 Film"}
                        </span>

                        <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-black/75 border border-white/15 font-mono text-[10px] text-[#bfaeff]">
                          {vid.duration}
                        </span>

                        <span className="absolute inset-0 flex items-center justify-center">
                          <span className="w-12 h-12 rounded-full bg-[#703fed] text-white flex items-center justify-center shadow-[0_10px_28px_rgba(112,63,237,0.65)] transition-transform duration-300 group-hover:scale-110">
                            <Play className="w-5 h-5 fill-current ml-0.5" />
                          </span>
                        </span>
                      </div>

                      <div className="p-4 space-y-1.5 w-full">
                        <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#8c5ff8]">
                          {vid.format}
                        </p>
                        <h3 className="text-base font-bold font-heading leading-snug text-white group-hover:text-[#d8cbff] transition-colors">
                          {vid.title}
                        </h3>
                      </div>
                    </button>
                  ))}
                </div>
              </article>

              {/* 05 Impact & Client Review */}
              <article className="rwcs-blk space-y-8">
                <div className="space-y-4">
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#68687A]">
                    (05) IMPACT &amp; OUTCOMES
                  </p>
                  <h2 className="text-3xl sm:text-5xl font-black font-heading tracking-tight text-[#0D0E10]">
                    The{" "}
                    <span className="inline-block bg-[#703fed] text-white px-2.5 py-0.5 rounded-[0.18em]">
                      Result.
                    </span>
                  </h2>
                  <p className="text-lg sm:text-xl text-[#0D0E10] leading-relaxed font-sans max-w-3xl">
                    {project.resultsPlaceholder ||
                      `${project.client} received a cohesive, conversion-ready visual production suite engineered for direct reservations and elevated brand authority.`}
                  </p>
                </div>

                {testimonial && (
                  <figure className="rounded-[24px] p-7 sm:p-10 bg-[#0D0E10] text-white space-y-6 shadow-[0_24px_60px_-28px_rgba(0,0,0,0.6)]">
                    <div className="flex items-center gap-1 text-[#8c5ff8]">
                      {Array.from({ length: testimonial.rating }).map((_, s) => (
                        <Star key={s} className="w-4 h-4 fill-current" />
                      ))}
                    </div>

                    <blockquote className="text-xl sm:text-3xl font-bold font-heading leading-snug tracking-tight text-white m-0">
                      “{testimonial.quote}”
                    </blockquote>

                    <figcaption className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-white/10">
                      <div>
                        <p className="text-base font-bold text-white">
                          {testimonial.name}
                        </p>
                        <p className="font-mono text-xs text-zinc-400">
                          {testimonial.role} · {testimonial.location}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#703fed] text-white font-mono text-xs font-medium">
                        <span className="w-2 h-2 rounded-full bg-[#FF3E88]" />
                        <span>Verified Client Review</span>
                      </span>
                    </figcaption>
                  </figure>
                )}
              </article>
            </div>
          </div>

          {/* ---------------- END ROW: KODE VIOLET COMMISSION CARD + NEXT PROJECT ---------------- */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Left Commission Card */}
            <div className="lg:col-span-5 rounded-[26px] p-8 sm:p-10 bg-gradient-to-br from-[#703fed] to-[#5a2cd6] text-white flex flex-col justify-between gap-6 shadow-[0_24px_60px_-24px_rgba(112,63,237,0.65)]">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 font-mono text-[11px] uppercase tracking-[0.12em]">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{project.category}</span>
                </div>
                <h2 className="text-2xl sm:text-4xl font-black font-heading leading-tight">
                  Want a visual &amp; growth result like this?
                </h2>
                <p className="text-sm sm:text-base text-white/90 leading-relaxed font-sans">
                  Share your property or brand timeline — we&apos;ll map shoot dates,
                  visual deliverables, and direct-booking creative flow.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  href={`/contact?service=${encodeURIComponent(project.category)}`}
                  className="inline-flex items-center gap-2.5 pl-5 pr-2 py-2.5 rounded-full bg-[#0D0E10] hover:bg-white text-white hover:text-[#0D0E10] font-semibold text-xs sm:text-sm transition-all shadow-md"
                >
                  <span>Start a Project</span>
                  <span className="w-7 h-7 rounded-full bg-[#703fed] text-white flex items-center justify-center">
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </Link>

                <a
                  href={`https://wa.me/919746304568?text=${whatsAppText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-3 rounded-full bg-white/15 hover:bg-white/25 text-white font-semibold text-xs sm:text-sm transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Right Next Case Card */}
            {nextProject && (
              <Link
                href={`/projects/${nextProject.slug}`}
                className="lg:col-span-7 group grid grid-cols-1 sm:grid-cols-12 rounded-[26px] overflow-hidden bg-[#07070d] text-white border border-black/15 shadow-[0_24px_60px_-28px_rgba(0,0,0,0.45)]"
              >
                <div className="sm:col-span-7 p-8 sm:p-10 flex flex-col justify-between gap-6">
                  <div className="space-y-3">
                    <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[#bfaeff]">
                      <span>Next Case Study</span>
                      <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-black font-heading leading-tight text-white">
                      {nextProject.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-zinc-400 line-clamp-2 font-sans">
                      {nextProject.shortDescription}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-white/10 font-mono text-xs text-zinc-300">
                    <span>{nextProject.client}</span>
                    <span className="text-white/30">·</span>
                    <span className="inline-flex items-center gap-1 text-[#bfaeff]">
                      <MapPin className="w-3 h-3" />
                      {nextProject.location}
                    </span>
                  </div>
                </div>

                <div className="sm:col-span-5 relative h-56 sm:h-auto min-h-[220px] overflow-hidden bg-[#11101d]">
                  <img
                    src={nextProject.coverImage}
                    alt={nextProject.title}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                  />
                </div>
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* ---------------- LIGHTBOX MODAL FOR PRODUCTION STILLS ---------------- */}
      {lightboxImg && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} full resolution frame`}
          onClick={() => setLightboxImg(null)}
          className="fixed inset-0 z-[120] bg-[#07070d]/95 flex items-center justify-center p-4 sm:p-8"
        >
          <button
            type="button"
            onClick={() => setLightboxImg(null)}
            aria-label="Close lightbox"
            className="absolute top-5 right-5 w-11 h-11 rounded-full bg-white/15 hover:bg-[#703fed] text-white flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          <img
            src={lightboxImg}
            alt={project.title}
            onClick={(e) => e.stopPropagation()}
            className="max-w-full max-h-[88vh] rounded-2xl object-contain shadow-2xl border border-white/15"
          />
        </div>
      )}

      {/* ---------------- VIDEO MODAL FOR PROPERTY VIDEOS ---------------- */}
      <VideoModal
        isOpen={Boolean(activeVideo)}
        onClose={() => setActiveVideo(null)}
        videoSrc={activeVideo?.videoUrl || ""}
        title={
          activeVideo ? `${project.title} — ${activeVideo.title}` : project.title
        }
      />

      <style jsx>{`
        .rwcs-view {
          position: relative;
          aspect-ratio: 16 / 8;
          max-height: 76svh;
          width: 100%;
          border-radius: 24px;
          overflow: hidden;
          background: #141226;
          touch-action: pan-y;
          user-select: none;
          -webkit-user-select: none;
          cursor: ew-resize;
          isolation: isolate;
          box-shadow: 0 32px 80px -32px rgba(0, 0, 0, 0.75);
        }
        .rwcs-lay {
          position: absolute;
          inset: 0;
          overflow: hidden;
        }
        .rwcs-media {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          pointer-events: none;
        }
        .rwcs-after .rwcs-media {
          transform: scale(calc(1.08 - var(--dt) * 0.08));
        }
        .rwcs-before {
          clip-path: inset(0 calc((1 - var(--dv)) * 100%) 0 0);
        }
        .rwcs-before .rwcs-media {
          filter: grayscale(1) brightness(0.45) contrast(1.08);
        }
        .rwcs-scrim {
          position: absolute;
          inset: 0;
          pointer-events: none;
          background: linear-gradient(
            180deg,
            rgba(7, 7, 13, 0.48),
            transparent 28%,
            transparent 48%,
            rgba(7, 7, 13, 0.78)
          );
        }
        .rwcs-ch {
          position: absolute;
          left: 0;
          right: 0;
          bottom: 0;
          width: 100%;
          height: 58%;
          overflow: visible;
          pointer-events: none;
        }
        .rwcs-ch-a {
          transform-origin: 50% 100%;
          transform: scaleY(calc(0.14 + var(--dt) * 0.86));
        }
        .rwcs-ln {
          fill: none;
          stroke: #bfaeff;
          stroke-width: 3;
          filter: drop-shadow(0 0 10px rgba(140, 95, 248, 0.8));
        }
        .rwcs-fl {
          fill: none;
          stroke: rgba(255, 255, 255, 0.52);
          stroke-width: 2;
          stroke-dasharray: 6 7;
        }
        .rwcs-num {
          position: absolute;
          bottom: clamp(20px, 3vw, 38px);
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .rwcs-num-a {
          right: clamp(20px, 3vw, 42px);
          align-items: flex-end;
        }
        .rwcs-num-b {
          left: clamp(20px, 3vw, 42px);
          bottom: clamp(72px, 8vw, 114px);
          align-items: flex-start;
        }
        .rwcs-pill {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 6px 12px;
          border-radius: 999px;
          font-size: 11px;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: rgba(255, 255, 255, 0.85);
          box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.34);
          background: rgba(7, 7, 13, 0.45);
          backdrop-filter: blur(8px);
        }
        .rwcs-pill.is-a {
          background: #703fed;
          color: #ffffff;
          box-shadow: 0 8px 24px -6px rgba(112, 63, 237, 0.65);
        }
        .rwcs-pill.is-a i {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #ff3e88;
        }
        .rwcs-big {
          font-size: clamp(64px, 9.6vw, 152px);
          line-height: 0.84;
          letter-spacing: -0.055em;
          font-weight: 800;
          color: #ffffff;
          font-variant-numeric: tabular-nums;
          white-space: nowrap;
          text-shadow: 0 8px 42px rgba(7, 7, 13, 0.6);
        }
        .rwcs-ghost {
          font-size: clamp(40px, 4.6vw, 76px);
          line-height: 0.9;
          letter-spacing: -0.05em;
          font-weight: 800;
          color: transparent;
          -webkit-text-stroke: 1.4px rgba(255, 255, 255, 0.72);
          white-space: nowrap;
        }
        .rwcs-vt {
          position: absolute;
          z-index: 4;
          left: clamp(14px, 2vw, 24px);
          right: clamp(14px, 2vw, 24px);
          top: clamp(14px, 2vw, 22px);
          display: flex;
          justify-content: space-between;
          gap: 12px;
          pointer-events: none;
          font-size: 11px;
          letter-spacing: 0.06em;
        }
        .rwcs-cl {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          max-width: 58%;
          overflow: hidden;
          text-overflow: ellipsis;
          padding: 7px 14px;
          border-radius: 999px;
          background: #ffffff;
          color: #0d0e10;
          font-weight: 600;
          white-space: nowrap;
        }
        .rwcs-ml {
          display: inline-flex;
          align-items: center;
          max-width: 40%;
          overflow: hidden;
          text-overflow: ellipsis;
          padding: 7px 14px;
          border-radius: 999px;
          text-transform: uppercase;
          letter-spacing: 0.12em;
          font-size: 11px;
          color: #ffffff;
          background: rgba(7, 7, 13, 0.55);
          backdrop-filter: blur(10px);
          box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.22);
          white-space: nowrap;
        }
        .rwcs-div {
          position: absolute;
          z-index: 3;
          top: 0;
          bottom: 0;
          left: calc(var(--dv) * 100%);
          width: 0;
          pointer-events: none;
        }
        .rwcs-div i {
          position: absolute;
          top: 0;
          bottom: 0;
          left: -1px;
          width: 2px;
          background: #ffffff;
          box-shadow: 0 0 22px 2px rgba(140, 95, 248, 0.75);
        }
        .rwcs-handle {
          position: absolute;
          z-index: 5;
          top: 50%;
          left: calc(var(--dv) * 100%);
          width: 58px;
          height: 58px;
          transform: translate(-50%, -50%);
          display: grid;
          place-items: center;
          border-radius: 50%;
          color: #ffffff;
          background: rgba(7, 7, 13, 0.65);
          backdrop-filter: blur(10px);
          box-shadow: inset 0 0 0 2px #8c5ff8, 0 12px 30px -8px rgba(0, 0, 0, 0.65);
          cursor: ew-resize;
          transition: transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1), background 0.3s;
        }
        .rwcs-handle svg {
          width: 22px;
          height: 22px;
        }
        .rwcs-view:hover .rwcs-handle,
        .rwcs-view.is-drag .rwcs-handle,
        .rwcs-handle:focus-visible {
          transform: translate(-50%, -50%) scale(1.16);
          background: #703fed;
          color: #ffffff;
        }
        .rwcs-cur {
          position: absolute;
          z-index: 6;
          left: 0;
          top: 0;
          pointer-events: none;
          opacity: 0;
          transition: opacity 0.25s;
        }
        .rwcs-cur b {
          display: block;
          transform: translate(18px, 18px);
          padding: 6px 12px;
          border-radius: 999px;
          background: #ffffff;
          color: #0d0e10;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.14em;
          text-transform: uppercase;
        }
        @media (hover: hover) and (pointer: fine) {
          .rwcs-view:hover .rwcs-cur {
            opacity: 1;
          }
        }
        /* Result strip */
        .rwcs-strip {
          display: grid;
          grid-template-columns: minmax(0, 1.1fr) minmax(0, 1.3fr) minmax(0, 0.8fr);
          border-radius: 24px;
          background: #11101d;
          border: 1px solid rgba(255, 255, 255, 0.1);
        }
        .rwcs-sc {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 16px;
          padding: clamp(20px, 2.4vw, 32px);
        }
        .rwcs-sc + .rwcs-sc {
          border-left: 1px solid rgba(255, 255, 255, 0.1);
        }
        .rwcs-lab {
          display: flex;
          align-items: center;
          gap: 9px;
          margin: 0;
          font-size: 11px;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #a1a1aa;
        }
        .rwcs-lab i {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #8c5ff8;
        }
        .rwcs-ba {
          display: flex;
          align-items: baseline;
          flex-wrap: wrap;
          gap: 6px 14px;
          margin: 0;
          font-variant-numeric: tabular-nums;
        }
        .rwcs-ba s {
          text-decoration: none;
          font-size: 26px;
          letter-spacing: -0.04em;
          color: rgba(255, 255, 255, 0.68);
        }
        .rwcs-ba span {
          color: rgba(255, 255, 255, 0.55);
          font-size: 22px;
        }
        .rwcs-ba b {
          font-size: clamp(44px, 4.4vw, 68px);
          line-height: 0.9;
          letter-spacing: -0.055em;
          color: #bfaeff;
          font-weight: 800;
        }
        .rwcs-chart svg {
          display: block;
          width: 100%;
          height: 86px;
          overflow: visible;
        }
        .rwcs-base {
          stroke: rgba(255, 255, 255, 0.18);
          stroke-width: 1;
        }
        .rwcs-draw {
          fill: none;
          stroke: #8c5ff8;
          stroke-width: 3;
          stroke-linecap: round;
          stroke-dasharray: 1;
          stroke-dashoffset: 1;
          transition: stroke-dashoffset 1.8s cubic-bezier(0.6, 0, 0.2, 1) 0.15s;
        }
        .rwcs.is-drawn .rwcs-draw {
          stroke-dashoffset: 0;
        }
        .rwcs-grn {
          margin: 0;
          font-size: clamp(44px, 4.4vw, 68px);
          line-height: 0.9;
          letter-spacing: -0.055em;
          font-weight: 800;
        }
        /* Article rail */
        .rwcs-grid {
          display: grid;
          grid-template-columns: minmax(0, 240px) minmax(0, 1fr);
          gap: clamp(32px, 5vw, 80px);
          --rp: 0;
        }
        .rwcs-rail {
          position: relative;
        }
        .rwcs-rail-in {
          position: sticky;
          top: 120px;
          display: flex;
          gap: 20px;
        }
        .rwcs-rail-l {
          position: relative;
          flex: none;
          width: 2px;
          height: 196px;
          border-radius: 2px;
          background: rgba(13, 14, 16, 0.16);
        }
        .rwcs-rail-l b {
          position: absolute;
          left: 0;
          top: 0;
          width: 100%;
          height: calc(var(--rp) * 100%);
          border-radius: 2px;
          background: #703fed;
        }
        .rwcs-rail-l b::after {
          content: "";
          position: absolute;
          left: 50%;
          bottom: -6px;
          width: 12px;
          height: 12px;
          transform: translateX(-50%);
          border-radius: 50%;
          background: #703fed;
          box-shadow: 0 0 0 2px #0d0e10;
        }
        .rwcs-rail ol {
          list-style: none;
          margin: 0;
          padding: 0;
          display: flex;
          flex-direction: column;
          gap: 18px;
          font-size: 11px;
          letter-spacing: 0.08em;
          text-transform: uppercase;
        }
        .rwcs-rail li {
          display: flex;
          gap: 10px;
          color: rgba(13, 14, 16, 0.45);
          transition: color 0.35s;
        }
        .rwcs-rail li.is-on {
          color: #0d0e10;
          font-weight: 700;
        }
        @media (max-width: 1023px) {
          .rwcs-grid {
            grid-template-columns: 1fr;
          }
          .rwcs-view {
            aspect-ratio: 4 / 3;
          }
          .rwcs-strip {
            grid-template-columns: 1fr 1fr;
          }
          .rwcs-chart {
            grid-column: 1 / -1;
            border-left: 0;
            border-top: 1px solid rgba(255, 255, 255, 0.1);
          }
        }
        @media (max-width: 639px) {
          .rwcs-view {
            aspect-ratio: 4 / 5;
            max-height: none;
            border-radius: 20px;
          }
          .rwcs-ml {
            display: none;
          }
          .rwcs-big {
            font-size: clamp(48px, 16vw, 72px);
          }
          .rwcs-ghost {
            font-size: 32px;
          }
          .rwcs-num-b {
            bottom: auto;
            top: 64px;
            left: 16px;
          }
          .rwcs-num-a {
            right: 16px;
            bottom: 16px;
          }
          .rwcs-handle {
            width: 50px;
            height: 50px;
          }
          .rwcs-strip {
            grid-template-columns: 1fr;
          }
          .rwcs-sc + .rwcs-sc {
            border-left: 0;
            border-top: 1px solid rgba(255, 255, 255, 0.1);
          }
        }
      `}</style>
    </section>
  );
}

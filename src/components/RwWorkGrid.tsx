"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projectsData, ProjectItem } from "@/data/projectsData";

interface RwWorkGridProps {
  filterLabel?: string;
  allLabel?: string;
  countLabel?: string;
  viewLabel?: string;
  projects?: ProjectItem[];
}

const SCOPE_HIGHLIGHTS: Record<string, { label: string; before: string; after: string }> = {
  "amber-woods-resort": {
    label: "PROPERTY MEDIA SUITE",
    before: "6 Photos",
    after: "3 Films",
  },
  "silent-slopes-resort": {
    label: "AERIAL & ARCHITECTURAL",
    before: "6 Photos",
    after: "3 Films",
  },
  "allison-resort": {
    label: "HOSPITALITY LIBRARY",
    before: "5 Photos",
    after: "2 Films",
  },
  "sukoon-cafe-bistro": {
    label: "CULINARY CAMPAIGN",
    before: "5 Photos",
    after: "3 Reels",
  },
  "kora-roastery-cafe": {
    label: "ROASTERY & BAR VISUALS",
    before: "5 Photos",
    after: "2 Films",
  },
  "vythiri-botanical-cafe": {
    label: "BOTANICAL BRUNCH SUITE",
    before: "5 Photos",
    after: "2 Films",
  },
  "terrawoods-estate": {
    label: "ESTATE VISUAL SUITE",
    before: "5 Photos",
    after: "2 Films",
  },
  "m-tree-equipments": {
    label: "INDUSTRIAL PRODUCTION",
    before: "4 Photos",
    after: "2 Films",
  },
};

function WorkCaseCard({
  project,
  index,
  columnIndex,
  viewLabel,
}: {
  project: ProjectItem;
  index: number;
  columnIndex: number;
  viewLabel: string;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const coverRef = useRef<HTMLDivElement>(null);
  const [scanK, setScanK] = useState(index < 2 ? 0.92 : 0.15);
  const [ptr, setPtr] = useState<{ active: boolean; x: number; y: number }>({
    active: false,
    x: 0,
    y: 0,
  });

  useEffect(() => {
    const el = coverRef.current;
    if (!el) return;
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setScanK(1);
      return;
    }

    let raf = 0;
    const update = () => {
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const raw =
        (vh * 0.92 - r.top) / Math.max(120, Math.min(r.height * 1.05, vh * 0.62));
      const clamped = Math.min(1, Math.max(0, raw));
      setScanK((prev) => (Math.abs(prev - clamped) > 0.005 ? clamped : prev));
    };

    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const aspectClass =
    columnIndex === 0
      ? index % 4 === 0
        ? "aspect-[16/10]"
        : "aspect-[4/3]"
      : index % 4 === 1
      ? "aspect-[4/5]"
      : "aspect-[16/10]";

  const highlight = SCOPE_HIGHLIGHTS[project.slug] || {
    label: "SCOPE DELIVERED",
    before: project.year,
    after: `${project.gallery.length} Assets`,
  };

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const cov = coverRef.current;
    if (!cov) return;
    const rect = cov.getBoundingClientRect();
    setPtr({
      active: true,
      x: Math.round(e.clientX - rect.left),
      y: Math.round(e.clientY - rect.top),
    });
  };

  return (
    <article ref={cardRef} className="group space-y-5">
      <Link href={`/projects/${project.slug}`} className="block space-y-5">
        {/* Interactive Before/After Scan-Line Cover */}
        <div
          ref={coverRef}
          onPointerMove={handleMove}
          onPointerLeave={() => setPtr((p) => ({ ...p, active: false }))}
          className={`relative w-full ${aspectClass} rounded-[24px] overflow-hidden bg-[#121122] border border-white/10 shadow-[0_30px_70px_-35px_rgba(0,0,0,0.8)]`}
        >
          {/* Base Full-Color Master Photo */}
          <img
            src={project.coverImage}
            alt={project.title}
            loading={index < 2 ? "eager" : "lazy"}
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />

          {/* Greyscale Unprocessed Overlay Clipped by Scan Progress */}
          <div
            aria-hidden
            className="absolute inset-0 pointer-events-none transition-[clip-path] duration-150 ease-out"
            style={{
              clipPath: `inset(${(scanK * 100).toFixed(2)}% 0 0 0)`,
              WebkitClipPath: `inset(${(scanK * 100).toFixed(2)}% 0 0 0)`,
            }}
          >
            <img
              src={project.coverImage}
              alt=""
              className="w-full h-full object-cover grayscale brightness-[0.65] contrast-[1.08] transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />
          </div>

          {/* KODE Violet Scan Line */}
          {scanK > 0.02 && scanK < 0.99 && (
            <div
              aria-hidden
              className="absolute left-0 right-0 h-[2px] bg-[#8c5ff8] shadow-[0_0_18px_2px_rgba(112,63,237,0.85)] pointer-events-none z-20"
              style={{ top: `${(scanK * 100).toFixed(2)}%` }}
            />
          )}

          {/* Top Overlay Badges Row (No Overlap on Mobile) */}
          <div className="absolute top-3.5 left-3.5 right-3.5 z-20 flex items-center justify-between gap-2 pointer-events-none">
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white text-[#0d0e10] font-mono text-[10px] sm:text-[11px] font-bold shadow-lg min-w-0 max-w-[66%]">
              <span className="w-2 h-2 rounded-full bg-[#ff3e88] shrink-0" />
              <span className="truncate">
                {project.client} · {project.year}
              </span>
            </span>

            <span className="inline-flex items-center px-2.5 sm:px-3 py-1 rounded-full bg-[#703fed] text-white font-mono text-[10px] font-bold uppercase tracking-wider shadow-[0_0_20px_rgba(112,63,237,0.55)] shrink-0">
              {scanK > 0.45 ? "Cinema Master" : "Raw Capture"}
            </span>
          </div>

          {/* Pointer-Following View Pill (Desktop Hover) */}
          <span
            aria-hidden
            className={`hidden md:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#703fed] text-white font-mono text-xs font-bold shadow-2xl pointer-events-none absolute z-30 -translate-x-1/2 -translate-y-1/2 transition-opacity duration-200 ${
              ptr.active ? "opacity-100 scale-100" : "opacity-0 scale-90"
            }`}
            style={{ left: ptr.x, top: ptr.y }}
          >
            <span>{viewLabel}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </span>
        </div>

        {/* Project Editorial Metadata */}
        <div className="space-y-4 px-1">
          <div className="space-y-1.5">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-400">
              {project.category} · {project.location}
            </p>
            <h2 className="text-2xl sm:text-3xl font-black font-heading tracking-tight text-white group-hover:text-[#d3c2ff] transition-colors">
              {project.title}
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed font-sans line-clamp-2">
            {project.shortDescription}
          </p>

          {/* Bottom Metric / Scope Row */}
          <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-zinc-400">
              {highlight.label}
            </span>

            <div className="flex items-baseline gap-2.5">
              <span className="font-mono text-xs text-zinc-400">{highlight.before}</span>
              <span className="text-[#8c5ff8] text-xs font-mono">→</span>
              <span className="font-heading text-xl sm:text-2xl font-black text-[#bfaeff]">
                {highlight.after}
              </span>
            </div>
          </div>

          {/* Service Tags & Mobile View Link */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <div className="flex flex-wrap gap-1.5">
              {project.servicesProvided.slice(0, 3).map((srv) => (
                <span
                  key={srv}
                  className="px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/10 font-mono text-[10px] text-zinc-300"
                >
                  {srv}
                </span>
              ))}
            </div>
            <span className="md:hidden inline-flex items-center gap-1 font-mono text-xs text-[#bfaeff]">
              <span>{viewLabel}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}

export default function RwWorkGrid({
  filterLabel = "Filter by category",
  allLabel = "All",
  countLabel = "projects",
  viewLabel = "View project",
  projects = projectsData,
}: RwWorkGridProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("");

  const categories = Array.from(new Set(projects.map((p) => p.category)));
  const shown = selectedCategory
    ? projects.filter((p) => p.category === selectedCategory)
    : projects;

  const leftCol = shown
    .map((project, idx) => ({ project, idx }))
    .filter(({ idx }) => idx % 2 === 0);
  const rightCol = shown
    .map((project, idx) => ({ project, idx }))
    .filter(({ idx }) => idx % 2 === 1);

  return (
    <section
      id="projects-grid"
      className="relative bg-[#07070d] text-white py-16 sm:py-24 border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-16">
        {/* Top Interactive Filter Bar */}
        <div className="pb-6 border-b border-white/10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-zinc-400 mr-2">
              <span className="w-2 h-2 rounded-full bg-[#8c5ff8] animate-ping" />
              <span>{filterLabel}</span>
            </span>

            <div className="flex flex-wrap items-center gap-2" role="group" aria-label={filterLabel}>
              <button
                type="button"
                aria-pressed={selectedCategory === ""}
                onClick={() => setSelectedCategory("")}
                className={`inline-flex items-center gap-2 min-h-[42px] px-4 py-2.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  selectedCategory === ""
                    ? "bg-white text-[#0d0e10] shadow-md"
                    : "bg-white/[0.04] border border-white/12 text-zinc-300 hover:bg-white/[0.08] hover:text-white"
                }`}
              >
                <span>{allLabel}</span>
                <span
                  className={`px-1.5 py-0.5 rounded-full font-mono text-[10px] font-bold ${
                    selectedCategory === ""
                      ? "bg-[#703fed] text-white"
                      : "bg-white/10 text-zinc-300"
                  }`}
                >
                  {projects.length}
                </span>
              </button>

              {categories.map((cat) => {
                const count = projects.filter((p) => p.category === cat).length;
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedCategory(cat)}
                    className={`inline-flex items-center gap-2 min-h-[42px] px-4 py-2.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                      active
                        ? "bg-white text-[#0d0e10] shadow-md"
                        : "bg-white/[0.04] border border-white/12 text-zinc-300 hover:bg-white/[0.08] hover:text-white"
                    }`}
                  >
                    <span>{cat}</span>
                    <span
                      className={`px-1.5 py-0.5 rounded-full font-mono text-[10px] font-bold ${
                        active ? "bg-[#703fed] text-white" : "bg-white/10 text-zinc-300"
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <p className="font-mono text-xs uppercase tracking-[0.14em] text-zinc-400 flex items-baseline gap-2.5 shrink-0">
            <span className="font-heading text-3xl sm:text-4xl font-black text-white">
              {String(shown.length).padStart(2, "0")}
            </span>
            <span>{countLabel}</span>
          </p>
        </div>

        {/* Chronological Grid on Mobile/Tablet + Staggered Asymmetric Two-Column Case Grid on Desktop */}
        {shown.length === 0 ? (
          <p className="text-center font-mono text-sm text-zinc-400 py-16">
            No projects found in this category.
          </p>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:hidden gap-10">
              {shown.map((project, idx) => (
                <WorkCaseCard
                  key={project.id}
                  project={project}
                  index={idx}
                  columnIndex={0}
                  viewLabel={viewLabel}
                />
              ))}
            </div>
            <div className="hidden lg:grid grid-cols-2 gap-14 items-start">
              {/* Left Column */}
              <div className="space-y-24">
                {leftCol.map(({ project, idx }) => (
                  <WorkCaseCard
                    key={project.id}
                    project={project}
                    index={idx}
                    columnIndex={0}
                    viewLabel={viewLabel}
                  />
                ))}
              </div>

              {/* Right Column (Staggered Lower Offset) */}
              <div className="space-y-24 pt-24">
                {rightCol.map(({ project, idx }) => (
                  <WorkCaseCard
                    key={project.id}
                    project={project}
                    index={idx}
                    columnIndex={1}
                    viewLabel={viewLabel}
                  />
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
}

"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Check, Sparkles, X } from "lucide-react";
import { teamMembers, TeamMember } from "@/data/teamData";

interface RwTeamProps {
  eyebrow?: string;
  heading?: string;
  sub?: string;
  showProfileModal?: boolean;
}

export default function RwTeam({
  eyebrow = "(03) THE CREATIVE CREW",
  heading = "Specialists,|not *generalists*.",
  sub = "Every project is led by dedicated directors across cinema production, DGCA aerial filming, color & sound, brand identity, and direct booking growth. Select any profile to inspect deliverables.",
}: RwTeamProps) {
  const rootRef = useRef<HTMLElement>(null);
  const [litCount, setLitCount] = useState(teamMembers.length);
  const [ringPos, setRingPos] = useState({ x: 50, y: 44 });
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setLitCount(teamMembers.length);
      return;
    }

    let raf = 0;
    const update = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const sp = Math.min(1, Math.max(0, (vh - rect.top) / (vh + rect.height)));
      const rp = Math.min(1, Math.max(0, (sp - 0.18) / 0.45));

      const x = 6 + rp * 88;
      setRingPos({ x, y: 44 });

      const count = Math.max(
        2,
        Math.min(teamMembers.length, Math.round(rp * teamMembers.length + 1.5))
      );
      setLitCount(count);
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

  const parts = heading.split("|");

  return (
    <section
      ref={rootRef}
      id="team-profiles"
      className="rwtm relative bg-[#ECECEB] text-[#0D0E10] py-20 sm:py-28 border-t border-black/10 overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-16">
        {/* Header Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/[0.05] border border-black/10 text-xs font-mono font-bold tracking-[0.14em] uppercase text-[#0D0E10]">
              <span className="w-2 h-2 rounded-full bg-[#703fed] animate-ping" />
              <span>{eyebrow}</span>
            </div>

            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black font-heading tracking-tight leading-[0.98] text-[#0D0E10]">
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
                              className="inline-block bg-gradient-to-r from-[#703fed] to-[#8c5ff8] text-white px-3 py-0.5 rounded-[0.16em] leading-none shadow-[0_0_24px_rgba(112,63,237,0.35)]"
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

          <div className="lg:col-span-5 space-y-5">
            <p className="text-sm sm:text-base text-[#4a4a52] leading-relaxed font-sans">
              {sub}
            </p>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <Link
                href="/about"
                className="inline-flex items-center gap-2.5 pl-5 pr-2 py-2 rounded-full border border-black/20 hover:bg-[#0D0E10] hover:text-white text-[#0D0E10] font-semibold text-xs sm:text-sm transition-all group"
              >
                <span>About the House</span>
                <span className="w-7 h-7 rounded-full bg-black/[0.06] group-hover:bg-[#703fed] text-current group-hover:text-white flex items-center justify-center transition-colors">
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </Link>

              <p className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-widest text-[#68687a]">
                <span className="w-3 h-3 rounded-full bg-[#703fed] ring-2 ring-[#703fed]/30" />
                <span>Specialists reached</span>
                <b className="font-heading text-2xl font-black text-[#0D0E10]">
                  {String(litCount).padStart(2, "0")}
                  <span className="text-sm font-normal text-[#68687a]">
                    /{String(teamMembers.length).padStart(2, "0")}
                  </span>
                </b>
              </p>
            </div>
          </div>
        </div>

        {/* 6-Card Staggered Signal Ring Strip */}
        <div className="relative">
          {/* Traveling KODE Violet Signal Ring (Desktop XL) */}
          <div
            aria-hidden
            className="hidden xl:block absolute z-20 w-[300px] aspect-square rounded-full pointer-events-none -translate-x-1/2 -translate-y-1/2 transition-all duration-500 ease-out"
            style={{
              left: `${hoveredIdx !== null ? ((hoveredIdx + 0.5) / teamMembers.length) * 100 : ringPos.x}%`,
              top: `${ringPos.y}%`,
              boxShadow:
                "0 0 0 2px #703fed, 0 0 42px 2px rgba(112,63,237,0.35), inset 0 0 36px 0 rgba(140,95,248,0.18)",
            }}
          />

          <ul className="flex md:grid md:grid-cols-3 xl:grid-cols-6 gap-4 overflow-x-auto md:overflow-visible snap-x snap-mandatory pb-8 lg:pb-14 -mx-4 px-4 md:mx-0 md:px-0 list-none m-0 no-scrollbar">
            {teamMembers.map((member, idx) => {
              const isLit = idx < litCount || hoveredIdx === idx;
              const isEven = idx % 2 === 1;
              return (
                <li
                  key={member.id}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  className={`group relative shrink-0 w-[72vw] sm:w-[44vw] md:w-auto snap-start flex flex-col gap-3.5 ${
                    isEven ? "xl:mt-12" : ""
                  }`}
                >
                  {/* Portrait Frame */}
                  <div className="relative aspect-[3/4] rounded-[22px] overflow-hidden bg-zinc-200 border border-black/10 transition-all duration-500 group-hover:-translate-y-2 group-hover:shadow-[0_24px_50px_-20px_rgba(112,63,237,0.35)]">
                    <Image
                      src={member.image}
                      alt={`${member.name} — ${member.title}`}
                      fill
                      sizes="(max-width: 768px) 70vw, (max-width: 1024px) 32vw, 16vw"
                      className={`object-cover object-top transition-all duration-700 group-hover:scale-105 ${
                        isLit ? "grayscale-0 contrast-100" : "grayscale contrast-110 brightness-95"
                      }`}
                    />

                    {/* Focus Pill (Top Left) + Pink Notification Dot */}
                    <span
                      className={`absolute top-3 left-3 z-10 inline-flex items-center gap-1.5 pl-1.5 pr-2.5 py-1 rounded-full bg-white text-[#0D0E10] font-mono text-[10px] font-bold uppercase tracking-wider shadow-md transition-transform ${
                        isLit ? "scale-100 opacity-100" : "scale-90 opacity-75"
                      }`}
                    >
                      <span
                        className={`w-4 h-4 rounded-full flex items-center justify-center ${
                          isLit ? "bg-[#703fed] text-white" : "bg-black/10 text-transparent"
                        }`}
                      >
                        <Check className="w-2.5 h-2.5" strokeWidth={3} />
                      </span>
                      <span>{member.focus}</span>
                      {isLit && <span className="w-2 h-2 rounded-full bg-[#ff3e88]" />}
                    </span>

                    {/* Corner Index (Top Right) */}
                    <span className="absolute top-3 right-3 z-10 font-mono text-[11px] font-bold text-white drop-shadow">
                      {member.num}
                    </span>

                    {/* Hover View Profile Pill */}
                    <button
                      type="button"
                      onClick={() => setSelectedMember(member)}
                      className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 inline-flex items-center gap-1.5 min-h-[38px] px-4 py-2 rounded-full bg-[#0D0E10] hover:bg-[#703fed] text-white font-mono text-[10px] font-bold uppercase tracking-wider whitespace-nowrap opacity-100 lg:opacity-0 lg:translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 shadow-lg cursor-pointer"
                    >
                      <span>View profile</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </button>
                  </div>

                  {/* Caption & Direct Route Link */}
                  <div className="px-1 space-y-0.5">
                    <h3 className="font-heading text-lg sm:text-xl font-bold text-[#0D0E10] leading-tight">
                      <Link
                        href={`/team/${member.slug}`}
                        className="hover:text-[#703fed] transition-colors"
                      >
                        {member.name}
                      </Link>
                    </h3>
                    <p className="text-xs sm:text-sm text-[#4a4a52] leading-snug">
                      {member.title}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      {/* Interactive Team Profile Inspector Drawer/Modal */}
      {selectedMember && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setSelectedMember(null)}
        >
          <div
            className="relative w-full max-w-2xl max-h-[90svh] overflow-y-auto rounded-[28px] bg-[#0D0E10] text-white border border-white/15 p-6 sm:p-8 shadow-2xl grid grid-cols-1 sm:grid-cols-12 gap-6 items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedMember(null)}
              aria-label="Close profile preview"
              className="absolute top-4 right-4 z-10 w-11 h-11 rounded-full bg-white/15 hover:bg-[#703fed] text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="sm:col-span-5 relative aspect-[4/3] sm:aspect-[3/4] max-h-56 sm:max-h-none rounded-2xl overflow-hidden border border-white/10">
              <Image
                src={selectedMember.image}
                alt={selectedMember.name}
                fill
                sizes="260px"
                className="object-cover object-top"
              />
            </div>

            <div className="sm:col-span-7 space-y-4">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#703fed]/25 border border-[#8c5ff8]/40 font-mono text-[10px] font-bold uppercase tracking-widest text-[#bfaeff]">
                <Sparkles className="w-3 h-3" />
                <span>{selectedMember.badge}</span>
              </span>

              <div>
                <h3 className="text-2xl sm:text-3xl font-black font-heading text-white">
                  {selectedMember.name}
                </h3>
                <p className="font-mono text-xs text-zinc-400 mt-0.5">
                  {selectedMember.title}
                </p>
              </div>

              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                {selectedMember.bio}
              </p>

              <ul className="space-y-1.5 pt-2 border-t border-white/10 list-none p-0 m-0">
                {selectedMember.deliverables.map((d) => (
                  <li key={d} className="flex items-start gap-2 text-xs text-zinc-200">
                    <Check className="w-3.5 h-3.5 text-[#8c5ff8] shrink-0 mt-0.5" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  href={`/team/${selectedMember.slug}`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#703fed] hover:bg-[#8352ff] text-white font-semibold text-xs transition-all"
                >
                  <span>Full Profile Page</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white font-semibold text-xs transition-all"
                >
                  <span>Check availability</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, Sparkles } from "lucide-react";
import type { ServiceItem } from "@/data/servicesData";
import type { ProjectItem } from "@/data/projectsData";
import type { PricingCategory } from "@/data/pricingData";

export type MiniUiKind = "seo" | "social" | "ads" | "content" | "web" | "brand";

export interface RwServiceDetailProps {
  service: ServiceItem;
  serviceIndex: number;
  totalServices: number;
  allServices: ServiceItem[];
  pricingCategory: PricingCategory;
  proofProjects: ProjectItem[];
  miniUiKind: MiniUiKind;
  seoQuery: string;
  socialHandle: string;
  socialPhoto: string;
  adsHeadline: string;
  webUrl: string;
  brandName: string;
  statBadge: string;
}

function clamp01(v: number) {
  return Math.min(1, Math.max(0, v));
}

function useStepCounter(steps: number, intervalMs: number, runKey: string, delayMs = 360) {
  const [step, setStep] = useState(0);
  useEffect(() => {
    setStep(0);
    let k = 0;
    let iv: number | undefined;
    const t = window.setTimeout(() => {
      iv = window.setInterval(() => {
        k++;
        setStep(k);
        if (k >= steps && iv) window.clearInterval(iv);
      }, intervalMs);
    }, delayMs);
    return () => {
      window.clearTimeout(t);
      if (iv) window.clearInterval(iv);
    };
  }, [steps, intervalMs, runKey, delayMs]);
  return step;
}

function useSmoothCount(
  from: number,
  to: number,
  durationMs: number,
  runKey: string,
  delayMs = 280
) {
  const [val, setVal] = useState(from);
  useEffect(() => {
    setVal(from);
    let raf = 0;
    const t0 = performance.now() + delayMs;
    const loop = (t: number) => {
      const p = clamp01((t - t0) / durationMs);
      setVal(from + (to - from) * (1 - Math.pow(1 - p, 3)));
      if (p < 1) raf = window.requestAnimationFrame(loop);
    };
    raf = window.requestAnimationFrame(loop);
    return () => window.cancelAnimationFrame(raf);
  }, [from, to, durationMs, runKey, delayMs]);
  return val;
}

/* ---------------- LIVE MINI-UIs FOR THE STICKY STAGE ---------------- */

function MiniSeo({
  query,
  brandName,
  runKey,
}: {
  query: string;
  brandName: string;
  runKey: string;
}) {
  const step = useStepCounter(4, 520, runKey, 340);
  const ours = 4 - step;
  const others = [
    "ota-commission-site.com",
    "genericlistings.in",
    "traveldirectory.co",
    "tripaggregator.com",
  ];

  return (
    <div className="rwsd-ui rwsd-seo">
      <div className="rwsd-q font-mono">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="10.5" cy="10.5" r="6" fill="none" stroke="currentColor" strokeWidth="2.4" />
          <path d="M15 15l5 5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
        <span>{query}</span>
        <i />
      </div>
      <p className="rwsd-meta font-mono">About 2,140,000 results · 0.42 s</p>
      <div className="rwsd-res">
        {[0, 1, 2, 3, 4].map((i) => {
          const isMe = i === 4;
          const slot = isMe ? ours : i < ours ? i : i + 1;
          return (
            <div
              key={i}
              className={`rwsd-r${isMe ? " is-me" : ""}${isMe && ours === 0 ? " is-top" : ""}`}
              style={{ top: `${Math.min(4, slot) * 20}%` }}
            >
              <i className="rwsd-fav" />
              <span className="rwsd-rt">
                <b className="font-mono">{isMe ? "kodeproductions.in" : others[i]}</b>
                {isMe ? (
                  <strong className="font-heading">{brandName} · {query}</strong>
                ) : (
                  <em />
                )}
                <em className="rwsd-rt2" />
              </span>
              {isMe && (
                <span className="rwsd-rank font-mono">#{ours + 1}</span>
              )}
            </div>
          );
        })}
      </div>
      <p className={`rwsd-toast font-mono${ours === 0 ? " is-on" : ""}`}>
        <i />
        Position 1 · Direct clicks +212%
      </p>
    </div>
  );
}

function MiniSocial({
  handle,
  photo,
  runKey,
}: {
  handle: string;
  photo: string;
  runKey: string;
}) {
  const likes = useSmoothCount(1184, 1342, 2000, runKey, 400);
  const pop = useStepCounter(1, 350, runKey, 550);

  return (
    <div className="rwsd-ui rwsd-soc">
      <div className="rwsd-phone">
        <div className="rwsd-ph-h">
          <i className="rwsd-av" />
          <span className="font-mono font-semibold text-[#0D0E10]">{handle}</span>
          <b className="font-mono">···</b>
        </div>
        <div className="rwsd-ph">
          <img src={photo} alt="" draggable={false} />
          <span className={`rwsd-float${pop ? " is-on" : ""}`} aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span className={`rwsd-toast rwsd-toast-s font-mono${pop ? " is-on" : ""}`}>
            <i />
            +158 saves in 1h
          </span>
        </div>
        <div className="rwsd-pb">
          <span className={`rwsd-hrt${pop ? " is-pop" : ""}`}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="currentColor"
                d="M12 20.5S3.5 15.4 3.5 9.4A4.4 4.4 0 0 1 12 7.3a4.4 4.4 0 0 1 8.5 2.1c0 6-8.5 11.1-8.5 11.1z"
              />
            </svg>
            <i />
          </span>
          <svg className="rwsd-ic" viewBox="0 0 24 24" aria-hidden="true">
            <path
              d="M4 12a8 8 0 1 1 3.3 6.5L4 20l1.2-3.6A8 8 0 0 1 4 12z"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinejoin="round"
            />
          </svg>
          <svg className="rwsd-ic" viewBox="0 0 24 24" aria-hidden="true">
            <path
              d="M21 4L10 14M21 4l-7 17-4-7-7-4z"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <p className="rwsd-likes font-heading">{Math.round(likes).toLocaleString("en-US")} likes</p>
        <p className="rwsd-cap">
          <b>{handle.replace(/^@/, "")}</b> Golden hour over the misty canopy
        </p>
      </div>
    </div>
  );
}

function MiniAds({
  headline,
  runKey,
}: {
  headline: string;
  runKey: string;
}) {
  const ctr = useSmoothCount(0.9, 4.8, 1700, runKey, 200);
  const roas = useSmoothCount(1.4, 6.2, 1900, runKey, 350);
  const bars = [0.28, 0.36, 0.34, 0.5, 0.58, 0.74, 0.96];

  const gauge = (v: number, max: number, label: string, text: string) => {
    const f = clamp01(v / max);
    return (
      <span className="rwsd-g">
        <svg viewBox="0 0 120 70" aria-hidden="true">
          <path d="M10 62a50 50 0 0 1 100 0" className="rwsd-g0" pathLength={1} />
          <path
            d="M10 62a50 50 0 0 1 100 0"
            className="rwsd-g1"
            pathLength={1}
            style={{ strokeDashoffset: 1 - f }}
          />
        </svg>
        <b className="font-heading">{text}</b>
        <small className="font-mono">{label}</small>
      </span>
    );
  };

  return (
    <div className="rwsd-ui rwsd-ads">
      <div className="rwsd-ad">
        <span className="rwsd-spon font-mono">
          <i className="rwsd-av" />
          Sponsored
        </span>
        <b className="font-heading">{headline}</b>
        <span className="rwsd-adimg" aria-hidden="true">
          <i />
        </span>
        <span className="rwsd-adbtn font-mono">Book direct</span>
      </div>
      <div className="rwsd-gs">
        {gauge(ctr, 6, "CTR", `${ctr.toFixed(1)}%`)}
        {gauge(roas, 8, "ROAS", `${roas.toFixed(1)}×`)}
      </div>
      <span key={runKey} className="rwsd-bars is-run" aria-hidden="true">
        {bars.map((h, i) => (
          <i key={i} style={{ height: `${h * 100}%`, animationDelay: `${0.18 + i * 0.08}s` }} />
        ))}
      </span>
    </div>
  );
}

function MiniWeb({ webUrl }: { webUrl: string }) {
  return (
    <div className="rwsd-ui rwsd-web">
      <div className="rwsd-br">
        <div className="rwsd-chrome">
          <i />
          <i />
          <i />
          <span className="font-mono">{webUrl}</span>
        </div>
        <div className="rwsd-vp">
          <div className="rwsd-page">
            <span className="rwsd-pg-nav">
              <i />
              <i />
              <i />
              <i />
            </span>
            <span className="rwsd-pg-h">
              <i />
              <i />
              <i />
            </span>
            <span className="rwsd-pg-b" />
            <span className="rwsd-pg-img" />
            <span className="rwsd-pg-row">
              <i />
              <i />
              <i />
            </span>
            <span className="rwsd-pg-h">
              <i />
              <i />
            </span>
            <span className="rwsd-pg-q" />
          </div>
          <i className="rwsd-cur" aria-hidden="true" />
        </div>
        <span className="rwsd-conv font-mono">Direct booking 4.8% ▲</span>
      </div>
    </div>
  );
}

function MiniBrand({ brandName }: { brandName: string }) {
  return (
    <div className="rwsd-ui rwsd-brd">
      <div className="rwsd-logo">
        <span className="w-11 h-11 rounded-2xl bg-[#703fed] text-white flex items-center justify-center shadow-md">
          <span className="w-3.5 h-3.5 rounded-full bg-white" />
        </span>
        <b className="font-heading">{brandName}</b>
      </div>
      <div className="rwsd-sw">
        {[
          { a: "#07070D", b: "#1E1E35", darkA: true, darkB: true },
          { a: "#703FED", b: "#8C5FF8", darkA: true, darkB: true },
          { a: "#FF3E88", b: "#BFAEFF", darkA: true, darkB: false },
          { a: "#FFFFFF", b: "#ECECEB", darkA: false, darkB: false },
        ].map((sw, i) => (
          <span key={i} className="rwsd-s" style={{ animationDelay: `${i * 0.16}s` }}>
            <i style={{ background: sw.a, color: sw.darkA ? "#FFFFFF" : "#0D0E10" }}>
              <small className="font-mono">{sw.a}</small>
            </i>
            <i style={{ background: sw.b, color: sw.darkB ? "#FFFFFF" : "#0D0E10" }}>
              <small className="font-mono">{sw.b}</small>
            </i>
          </span>
        ))}
      </div>
      <div className="rwsd-spec">
        <span className="font-heading">Aa</span>
        <span className="font-mono">
          Magnetik · Montserrat · Mono
          <br />
          Brand System v1.0
        </span>
      </div>
      <div className="rwsd-apps" aria-hidden="true">
        <i className="rwsd-app1">
          <span className="w-3 h-3 rounded-full bg-[#703fed]" />
        </i>
        <i className="rwsd-app2 font-heading">{brandName}</i>
        <i className="rwsd-app3" />
      </div>
    </div>
  );
}

/* ---------------- MAIN SERVICE DETAIL COMPONENT ---------------- */

export default function RwServiceDetail({
  service,
  serviceIndex,
  totalServices,
  allServices,
  pricingCategory,
  proofProjects,
  miniUiKind,
  seoQuery,
  socialHandle,
  socialPhoto,
  adsHeadline,
  webUrl,
  brandName,
  statBadge,
}: RwServiceDetailProps) {
  const rootRef = useRef<HTMLElement>(null);
  const stepsListRef = useRef<HTMLOListElement>(null);

  const [entered, setEntered] = useState(false);
  const [doneCount, setDoneCount] = useState(1);

  const deliverables = service.deliverables || [];
  const startingPlan = pricingCategory.plans?.[0];
  const otherServices = allServices.filter((s) => s.slug !== service.slug);

  useEffect(() => {
    setEntered(true);
    const listEl = stepsListRef.current;
    if (!listEl) return;

    const rm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (rm) {
      listEl.style.setProperty("--lp", "1");
      setDoneCount(deliverables.length);
      return;
    }

    let raf = 0;
    const measure = () => {
      const rect = listEl.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const line = vh * 0.62;
      const p = clamp01((line - rect.top) / Math.max(1, rect.height));
      listEl.style.setProperty("--lp", p.toFixed(4));

      const stepEls = Array.from(listEl.querySelectorAll<HTMLElement>(".rwsd-step"));
      const crossed = stepEls.filter((el) => el.getBoundingClientRect().top + 30 < line).length;
      const active = Math.max(1, crossed);
      setDoneCount((prev) => (prev !== active ? active : prev));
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
  }, [deliverables.length, service.slug]);

  const activeIdx = Math.min(deliverables.length - 1, Math.max(0, doneCount - 1));
  const numStr = String(serviceIndex + 1).padStart(2, "0");
  const totalStr = String(totalServices).padStart(2, "0");
  const uiRunKey = `${service.slug}-${doneCount}`;

  // Split last word into KODE violet accent marker
  const titleWords = service.title.trim().split(/\s+/);
  const titleLast = titleWords.length > 1 ? titleWords.pop()! : service.title;
  const titleStart = titleWords.join(" ");

  const renderLiveStage = () => (
    <div className="rwsd-obj" aria-hidden="true">
      <div className="rwsd-stage">
        {miniUiKind === "seo" && (
          <MiniSeo query={seoQuery} brandName={brandName} runKey={uiRunKey} />
        )}
        {miniUiKind === "social" && (
          <MiniSocial handle={socialHandle} photo={socialPhoto} runKey={uiRunKey} />
        )}
        {miniUiKind === "ads" && (
          <MiniAds headline={adsHeadline} runKey={uiRunKey} />
        )}
        {miniUiKind === "web" && <MiniWeb webUrl={webUrl} />}
        {miniUiKind === "brand" && <MiniBrand brandName={brandName} />}

        <span className="rwsd-live font-mono">
          <i />
          Live preview <em>{service.title}</em>
        </span>

        <span className="rwsd-no font-mono">
          {numStr} / {totalStr}
        </span>

        {deliverables[activeIdx] && (
          <span key={`toast-${doneCount}`} className="rwsd-ptoast is-on font-mono">
            <b>✓</b>
            <span className="truncate">{deliverables[activeIdx]} · included</span>
          </span>
        )}
      </div>

      {deliverables.length > 0 && (
        <div className="rwsd-pcap font-mono">
          <span>
            DELIVERABLE {String(doneCount).padStart(2, "0")} /{" "}
            {String(deliverables.length).padStart(2, "0")}
          </span>
          <span className="rwsd-seg">
            {deliverables.map((_, idx) => (
              <i key={idx} className={idx < doneCount ? "is-on" : ""} />
            ))}
          </span>
        </div>
      )}
    </div>
  );

  return (
    <section
      ref={rootRef}
      className={`rw rw-sec rwsd bg-[#ECECEB] text-[#0D0E10] pt-32 sm:pt-40 overflow-x-clip ${
        entered ? "is-on" : ""
      }`}
    >
      {/* HERO & SCROLL-DRIVEN DELIVERABLES ON CHALK */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 sm:pb-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* LEFT COLUMN: Editorial Hero + Buy Row + Scroll-Tracked Deliverables */}
          <div className="lg:col-span-6 flex flex-col items-start gap-6 min-w-0">
            {/* Breadcrumb */}
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2.5 text-xs font-mono uppercase tracking-[0.12em] text-[#68687a]"
            >
              <Link
                href="/services"
                className="text-[#0D0E10] hover:text-[#703fed] transition-colors underline-offset-4 hover:underline"
              >
                Services
              </Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page" className="truncate max-w-[240px] sm:max-w-none">
                {service.title}
              </span>
            </nav>

            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-black/[0.05] border border-black/[0.1] text-[#0D0E10]">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#703fed] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#703fed]" />
              </span>
              <span className="text-[11px] font-mono font-semibold uppercase tracking-[0.14em]">
                DIVISION {service.code} · {service.subtitle}
              </span>
            </div>

            {/* H1 Headline with KODE Violet Block */}
            <h1 className="text-4xl sm:text-6xl xl:text-[4.25rem] font-black font-heading tracking-[-0.048em] leading-[0.96] text-[#0D0E10]">
              {titleWords.length > 0 ? (
                <>
                  {titleStart}{" "}
                  <span className="inline-block bg-[#703fed] text-white px-3.5 pt-1 pb-2 leading-[0.95] rounded-[0.18em] shadow-[0_12px_28px_-10px_rgba(112,63,237,0.65)]">
                    {titleLast}
                  </span>
                </>
              ) : (
                <span className="inline-block bg-[#703fed] text-white px-3.5 pt-1 pb-2 leading-[0.95] rounded-[0.18em]">
                  {service.title}
                </span>
              )}
            </h1>

            {/* Lead Tagline */}
            <p className="text-xl sm:text-2xl font-bold font-heading tracking-[-0.025em] leading-[1.18] text-[#0D0E10] max-w-lg">
              {service.tagline}
            </p>

            {/* Full Description */}
            <p className="text-sm sm:text-base text-[#454652] leading-relaxed max-w-xl font-sans">
              {service.fullDescription}
            </p>

            {/* Pricing From + Live Stat Pill */}
            <div className="w-full pt-5 border-t border-black/[0.12] flex flex-wrap items-center gap-x-6 gap-y-3">
              {startingPlan && (
                <p className="flex flex-col gap-0.5 m-0">
                  <span className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#68687a]">
                    From ({startingPlan.name})
                  </span>
                  <span className="text-2xl font-black font-heading text-[#0D0E10] tracking-tight">
                    {startingPlan.price}
                  </span>
                </p>
              )}

              <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#703fed] text-white text-xs font-mono font-semibold shadow-[0_8px_22px_-8px_rgba(112,63,237,0.7)]">
                <span className="w-2 h-2 rounded-full bg-[#ff3e88]" />
                <span>{statBadge}</span>
              </span>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
              <Link
                href={`/contact?service=${encodeURIComponent(service.title)}`}
                className="group relative inline-flex items-center justify-between gap-3 pl-6 pr-2.5 py-2.5 min-h-[52px] rounded-full bg-[#0D0E10] hover:bg-[#703fed] text-white font-semibold text-sm transition-all duration-300 shadow-[0_14px_30px_-14px_rgba(13,14,16,0.6)]"
              >
                <span>Check availability</span>
                <span className="w-8 h-8 rounded-full bg-[#703fed] group-hover:bg-white text-white group-hover:text-[#0D0E10] flex items-center justify-center transition-colors">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </Link>

              <a
                href="#packages"
                className="inline-flex items-center justify-between gap-2.5 px-5 py-2.5 min-h-[52px] rounded-full border border-black/25 hover:bg-[#0D0E10] hover:text-white text-[#0D0E10] font-semibold text-sm transition-colors"
              >
                <span>Explore tiers</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>

            {/* Mobile/Tablet Stage Inline */}
            <div className="w-full lg:hidden pt-4">{renderLiveStage()}</div>

            {/* Scroll-Driven Included Deliverables Checklist */}
            <div className="w-full pt-10 sm:pt-14 space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.12em] text-[#0D0E10]">
                <span className="w-2 h-2 rounded-full bg-[#703fed] ring-2 ring-[#0D0E10]/20" />
                <span>What&apos;s included · {deliverables.length} Deliverables</span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-black font-heading tracking-[-0.04em] leading-[0.98] text-[#0D0E10]">
                Everything you get{" "}
                <span className="inline-block bg-[#703fed] text-white px-2.5 pt-0.5 pb-1 rounded-[0.16em]">
                  in scope.
                </span>
              </h2>

              <ol ref={stepsListRef} className="rwsd-steps">
                {deliverables.map((item, idx) => {
                  const isDone = idx < doneCount;
                  return (
                    <li key={idx} className={`rwsd-step${isDone ? " is-on" : ""}`}>
                      <span className="rwsd-sn font-mono">
                        Deliverable {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className="rwsd-st font-heading">{item}</span>
                      <svg className="rwsd-tk" viewBox="0 0 40 40" aria-hidden="true">
                        <circle cx="20" cy="20" r="18" pathLength={1} />
                        <path d="M12.5 20.5l5 5 10-11" pathLength={1} />
                      </svg>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>

          {/* RIGHT COLUMN (DESKTOP STICKY STAGE) */}
          <div className="hidden lg:block lg:col-span-6 lg:sticky lg:top-28 self-start">
            {renderLiveStage()}
          </div>
        </div>
      </div>

      {/* EXECUTION WORKFLOW (4 STAGES ON CHALK) */}
      <div className="border-t border-black/[0.08] bg-[#ECECEB] py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/[0.05] border border-black/10 text-xs font-mono font-bold tracking-[0.14em] uppercase text-[#0D0E10]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#703fed]" />
                <span>(02) Execution Workflow</span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-black font-heading tracking-tight text-[#0D0E10]">
                How {service.title} runs.
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#454652] max-w-md font-sans">
              A structured four-stage delivery sequence from on-site direction to verified direct bookings.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {service.process.map((step) => (
              <div
                key={step.step}
                className="rounded-[24px] bg-white border border-black/[0.08] p-6 space-y-3 shadow-[0_18px_40px_-28px_rgba(0,0,0,0.2)]"
              >
                <span className="inline-block px-2.5 py-1 rounded-full bg-[#703fed] text-white font-mono text-xs font-bold">
                  {step.step}
                </span>
                <h3 className="text-lg font-bold font-heading text-[#0D0E10] leading-snug">
                  {step.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#454652] leading-relaxed font-sans">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* DARK BAND: PROOF CASE STUDIES + INR INVESTMENT TIERS + OTHER SERVICES */}
      <div
        id="results"
        className="relative bg-[#07070d] text-white rounded-t-[32px] sm:rounded-t-[40px] py-20 sm:py-28 border-t border-white/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          {/* Proof Case Studies */}
          {proofProjects.length > 0 && (
            <div className="space-y-10">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
                <div className="space-y-4">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.06] border border-white/10 text-xs font-mono font-bold tracking-[0.14em] uppercase text-[#bfaeff]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#8c5ff8]" />
                    <span>(03) Selected Proof</span>
                  </div>
                  <h2 className="text-3xl sm:text-5xl font-black font-heading tracking-tight text-white">
                    Production work from{" "}
                    <span className="inline-block bg-[#703fed] text-white px-3 py-0.5 rounded-[0.16em]">
                      this channel.
                    </span>
                  </h2>
                </div>
                <p className="text-sm text-zinc-400 max-w-sm">
                  Real resorts, culinary brands, and developments produced by KODE across Kerala &amp; South India.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {proofProjects.slice(0, 3).map((proj) => (
                  <Link
                    key={proj.slug}
                    href={`/projects/${proj.slug}`}
                    className="group flex flex-col rounded-[26px] overflow-hidden bg-[#11101d] border border-white/10 hover:border-[#8c5ff8]/60 transition-all duration-300 hover:-translate-y-1.5 shadow-[0_24px_60px_-30px_rgba(0,0,0,0.8)]"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden bg-[#0D0E10]">
                      <img
                        src={proj.coverImage}
                        alt={proj.title}
                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                      />
                      <span className="absolute left-3.5 top-3.5 px-3 py-1 rounded-full bg-white text-[#0D0E10] font-mono text-[11px] font-semibold uppercase tracking-[0.08em]">
                        {proj.client} · {proj.year}
                      </span>
                    </div>

                    <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                      <div className="space-y-2">
                        <h3 className="text-xl font-bold font-heading text-white leading-snug">
                          {proj.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-zinc-400 line-clamp-2 leading-relaxed">
                          {proj.shortDescription}
                        </p>
                      </div>

                      <div className="pt-2 flex items-center justify-between text-xs font-mono uppercase tracking-[0.1em] text-[#bfaeff]">
                        <span>Explore case study</span>
                        <span className="w-8 h-8 rounded-full bg-white/10 group-hover:bg-[#703fed] text-white flex items-center justify-center transition-all group-hover:rotate-45">
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Investment Tiers (#packages) */}
          <div id="packages" className="space-y-10 pt-4 border-t border-white/10">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.06] border border-white/10 text-xs font-mono font-bold tracking-[0.14em] uppercase text-[#bfaeff]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#8c5ff8]" />
                  <span>(04) {pricingCategory.title} Packages</span>
                </div>
                <h2 className="text-3xl sm:text-5xl font-black font-heading tracking-tight text-white">
                  Transparent{" "}
                  <span className="inline-block bg-gradient-to-r from-[#703fed] to-[#8c5ff8] text-white px-2.5 py-0.5 rounded-[0.18em]">
                    INR Tiers.
                  </span>
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-zinc-400 max-w-md font-sans">
                {pricingCategory.description}
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {pricingCategory.plans.map((plan) => (
                <div
                  key={plan.id}
                  className={`rounded-[24px] p-6 sm:p-8 flex flex-col justify-between space-y-6 border transition-all ${
                    plan.popular
                      ? "bg-[#141126] border-[#8c5ff8]/60 shadow-[0_0_40px_-10px_rgba(112,63,237,0.45)]"
                      : "bg-white/[0.03] border-white/10"
                  }`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#bfaeff]">
                        {plan.name}
                      </span>
                      {plan.popular && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#703fed] text-white font-mono text-[10px] font-bold uppercase tracking-wider">
                          <Sparkles className="w-3 h-3" />
                          <span>Most Popular</span>
                        </span>
                      )}
                    </div>

                    <div>
                      <p className="text-3xl sm:text-4xl font-black font-heading text-white">
                        {plan.price}
                      </p>
                      {plan.period && (
                        <p className="font-mono text-[11px] text-zinc-400 mt-1">
                          {plan.period}
                        </p>
                      )}
                    </div>

                    {plan.highlightNote && (
                      <p className="text-xs text-zinc-300 font-sans">
                        {plan.highlightNote}
                      </p>
                    )}

                    <ul className="space-y-2.5 pt-3 border-t border-white/10 list-none p-0 m-0">
                      {plan.deliverables.map((del, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-200"
                        >
                          <Check className="w-4 h-4 text-[#8c5ff8] shrink-0 mt-0.5" />
                          <span>{del}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    href={`/contact?package=${encodeURIComponent(
                      `${pricingCategory.title} — ${plan.name} (${plan.price})`
                    )}&service=${encodeURIComponent(service.title)}`}
                    className={`w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full font-semibold text-xs sm:text-sm transition-all ${
                      plan.popular
                        ? "bg-[#703fed] hover:bg-white text-white hover:text-[#0D0E10] shadow-[0_0_20px_rgba(112,63,237,0.45)]"
                        : "bg-white/[0.08] hover:bg-[#703fed] text-white"
                    }`}
                  >
                    <span>Select {plan.name}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              ))}
            </div>

            <div className="text-center">
              <Link
                href="/pricing"
                className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-zinc-400 hover:text-white transition-colors underline underline-offset-4"
              >
                <span>Compare all KODE retainer &amp; production packages</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Other Services Pill Switcher */}
          <nav aria-label="Other services" className="pt-10 border-t border-white/10 space-y-5">
            <p className="text-xs font-mono uppercase tracking-[0.12em] text-zinc-400">
              Explore other divisions
            </p>
            <ul className="flex flex-wrap gap-2.5">
              {otherServices.map((other) => (
                <li key={other.slug} className="max-w-full">
                  <Link
                    href={`/services/${other.slug}`}
                    className="group inline-flex items-center gap-2.5 sm:gap-3.5 max-w-full pl-3.5 sm:pl-4 pr-2 sm:pr-2.5 py-2 sm:py-2.5 rounded-full bg-white/[0.06] hover:bg-[#703fed] border border-white/[0.14] hover:border-[#703fed] text-white transition-all duration-300"
                  >
                    <span className="font-mono text-xs text-[#bfaeff] group-hover:text-white shrink-0">
                      {other.code}
                    </span>
                    <b className="font-heading text-sm sm:text-lg tracking-tight font-bold truncate">
                      {other.title}
                    </b>
                    <span className="w-8 h-8 rounded-full bg-white/10 group-hover:bg-[#0D0E10] text-white flex items-center justify-center shrink-0 transition-all group-hover:-rotate-45">
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>

      {/* SCOPED KINETIC & MINI-UI STYLES ADAPTED TO KODE VIOLET */}
      <style jsx global>{`
        .rwsd-obj {
          width: 100%;
          display: flex;
          flex-direction: column;
          gap: 14px;
        }
        .rwsd-stage {
          position: relative;
          height: min(560px, calc(100vh - 180px));
          min-height: 440px;
          border-radius: 32px;
          overflow: hidden;
          background: radial-gradient(
            120% 90% at 0% 0%,
            rgba(112, 63, 237, 0.22),
            rgba(191, 174, 255, 0.14) 70%
          );
          box-shadow: inset 0 0 0 1px rgba(13, 14, 16, 0.08);
        }
        .rwsd-stage::before {
          content: "";
          position: absolute;
          inset: 0;
          background-image: radial-gradient(rgba(13, 14, 16, 0.14) 1px, transparent 1.4px);
          background-size: 18px 18px;
          -webkit-mask-image: linear-gradient(180deg, #000, transparent 80%);
          mask-image: linear-gradient(180deg, #000, transparent 80%);
          pointer-events: none;
        }
        .rwsd-stage > .rwsd-ui {
          padding: 72px 32px 84px;
        }
        .rwsd-stage > .rwsd-soc {
          padding: 64px 24px 78px;
        }
        .rwsd-live {
          position: absolute;
          z-index: 4;
          left: 16px;
          top: 16px;
          max-width: calc(100% - 114px);
          overflow: hidden;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 6px 12px 6px 9px;
          border-radius: 999px;
          background: #ffffff;
          color: #0d0e10;
          font-size: 11px;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          box-shadow: 0 8px 20px -12px rgba(0, 0, 0, 0.35);
        }
        .rwsd-live i {
          position: relative;
          flex: none;
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #ff3e88;
        }
        .rwsd-live em {
          font-style: normal;
          color: #454652;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
        .rwsd-live em::before {
          content: "· ";
        }
        .rwsd-no {
          position: absolute;
          z-index: 4;
          right: 16px;
          top: 16px;
          padding: 6px 12px;
          border-radius: 999px;
          background: #0d0e10;
          color: #bfaeff;
          font-size: 11px;
          letter-spacing: 0.06em;
        }
        .rwsd-ptoast {
          position: absolute;
          z-index: 5;
          left: 16px;
          bottom: 16px;
          display: inline-flex;
          align-items: center;
          gap: 10px;
          max-width: calc(100% - 32px);
          padding: 7px 14px 7px 7px;
          border-radius: 999px;
          background: #0d0e10;
          color: #ffffff;
          font-size: 11px;
          box-shadow: 0 18px 36px -16px rgba(0, 0, 0, 0.55);
          animation: rwsd-toastpop 0.45s cubic-bezier(0.34, 1.56, 0.64, 1) both;
        }
        .rwsd-ptoast b {
          display: grid;
          place-items: center;
          width: 24px;
          height: 24px;
          flex: none;
          border-radius: 50%;
          background: #703fed;
          color: #ffffff;
          font-size: 12px;
        }
        @keyframes rwsd-toastpop {
          from {
            opacity: 0;
            transform: translateY(10px) scale(0.85);
          }
          to {
            opacity: 1;
            transform: none;
          }
        }
        .rwsd-pcap {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 10px 12px;
          padding: 0 6px;
          font-size: 11px;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #68687a;
        }
        .rwsd-seg {
          display: flex;
          gap: 4px;
        }
        .rwsd-seg i {
          display: block;
          width: 16px;
          height: 4px;
          border-radius: 4px;
          background: rgba(13, 14, 16, 0.14);
          transition: background 0.4s, width 0.5s;
        }
        .rwsd-seg i.is-on {
          background: #703fed;
          width: 28px;
        }
        /* Scroll-driven steps rail */
        .rwsd-steps {
          --lp: 0;
          position: relative;
          list-style: none;
          margin: 12px 0 0;
          padding: 0 0 0 32px;
          width: 100%;
        }
        .rwsd-steps::before,
        .rwsd-steps::after {
          content: "";
          position: absolute;
          left: 5px;
          top: 8px;
          bottom: 8px;
          width: 2px;
          border-radius: 2px;
          background: rgba(13, 14, 16, 0.12);
        }
        .rwsd-steps::after {
          background: #703fed;
          transform-origin: top;
          transform: scaleY(var(--lp));
        }
        .rwsd-step {
          position: relative;
          z-index: 1;
          display: grid;
          grid-template-columns: minmax(0, 1fr) auto;
          grid-template-rows: auto auto;
          column-gap: 18px;
          row-gap: 5px;
          align-items: center;
          padding: 24px 0;
          border-bottom: 1px solid rgba(13, 14, 16, 0.12);
        }
        .rwsd-step::before {
          content: "";
          position: absolute;
          left: -32px;
          top: 30px;
          width: 12px;
          height: 12px;
          border-radius: 50%;
          background: #ececeb;
          box-shadow: inset 0 0 0 2px rgba(13, 14, 16, 0.3);
          transition: background 0.35s, box-shadow 0.35s;
        }
        .rwsd-step.is-on::before {
          background: #703fed;
          box-shadow: inset 0 0 0 2px #0d0e10;
        }
        .rwsd-sn {
          grid-column: 1;
          font-size: 11px;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: #68687a;
        }
        .rwsd-st {
          grid-column: 1;
          font-size: clamp(19px, 1.8vw, 24px);
          line-height: 1.15;
          letter-spacing: -0.025em;
          font-weight: 700;
          color: rgba(13, 14, 16, 0.72);
          transition: color 0.35s, transform 0.4s;
        }
        .rwsd-step.is-on .rwsd-st {
          color: #0d0e10;
        }
        .rwsd-step:hover .rwsd-st {
          transform: translateX(6px);
        }
        .rwsd-tk {
          grid-column: 2;
          grid-row: 1 / 3;
          width: 38px;
          height: 38px;
          overflow: visible;
        }
        .rwsd-tk circle {
          fill: transparent;
          stroke: rgba(13, 14, 16, 0.18);
          stroke-width: 1.5;
          transition: fill 0.4s, stroke 0.35s;
        }
        .rwsd-tk path {
          fill: none;
          stroke: #ffffff;
          stroke-width: 3;
          stroke-linecap: round;
          stroke-linejoin: round;
          stroke-dasharray: 1;
          stroke-dashoffset: 1;
          transition: stroke-dashoffset 0.5s cubic-bezier(0.6, 0, 0.3, 1) 0.15s;
        }
        .rwsd-step.is-on .rwsd-tk circle {
          fill: #703fed;
          stroke: #703fed;
        }
        .rwsd-step.is-on .rwsd-tk path {
          stroke-dashoffset: 0;
        }
        /* Mini UI styles */
        .rwsd-ui {
          position: absolute;
          inset: 0;
          display: flex;
          flex-direction: column;
          gap: 10px;
          color: #0d0e10;
          font-size: 12px;
        }
        .rwsd-av {
          display: inline-block;
          flex: none;
          width: 22px;
          height: 22px;
          border-radius: 50%;
          background: conic-gradient(from 200deg, #703fed, #ff3e88, #703fed);
        }
        .rwsd-toast {
          position: absolute;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          margin: 0;
          padding: 7px 12px 7px 8px;
          border-radius: 999px;
          background: #ffffff;
          color: #0d0e10;
          font-size: 11px;
          white-space: nowrap;
          box-shadow: 0 14px 30px -12px rgba(0, 0, 0, 0.35),
            0 0 0 1px rgba(13, 14, 16, 0.08);
          opacity: 0;
          transform: translateY(10px) scale(0.75);
          transition: opacity 0.35s, transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
        .rwsd-toast i {
          width: 16px;
          height: 16px;
          border-radius: 50%;
          background: #703fed;
        }
        .rwsd-toast.is-on {
          opacity: 1;
          transform: none;
        }
        .rwsd-q {
          display: flex;
          align-items: center;
          gap: 10px;
          height: 42px;
          padding: 0 16px;
          border-radius: 999px;
          background: #ffffff;
          box-shadow: 0 10px 24px -16px rgba(0, 0, 0, 0.35);
          font-size: 13px;
        }
        .rwsd-q svg {
          width: 15px;
          height: 15px;
          flex: none;
          color: #68687a;
        }
        .rwsd-q span {
          flex: 1;
          white-space: nowrap;
          overflow: hidden;
        }
        .rwsd-q > i {
          width: 2.5px;
          height: 15px;
          border-radius: 2px;
          background: #703fed;
        }
        .rwsd-meta {
          margin: 0 4px;
          font-size: 11px;
          color: #68687a;
        }
        .rwsd-res {
          position: relative;
          flex: 1;
          min-height: 0;
        }
        .rwsd-r {
          position: absolute;
          left: 0;
          right: 0;
          height: calc(20% - 6px);
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 0 12px;
          border-radius: 12px;
          background: rgba(255, 255, 255, 0.58);
          transition: top 0.55s cubic-bezier(0.34, 1.25, 0.64, 1), background 0.35s, box-shadow 0.35s;
        }
        .rwsd-fav {
          width: 20px;
          height: 20px;
          flex: none;
          border-radius: 50%;
          background: rgba(13, 14, 16, 0.12);
        }
        .rwsd-rt {
          display: flex;
          flex-direction: column;
          justify-content: center;
          gap: 3px;
          flex: 1;
          min-width: 0;
        }
        .rwsd-rt b {
          font-size: 10.5px;
          line-height: 1.15;
          font-weight: 500;
          color: #454652;
        }
        .rwsd-rt em {
          display: block;
          height: 5px;
          width: 82%;
          border-radius: 4px;
          background: rgba(13, 14, 16, 0.14);
        }
        .rwsd-rt em.rwsd-rt2 {
          width: 55%;
        }
        .rwsd-r.is-me .rwsd-rt em.rwsd-rt2 {
          display: none;
        }
        .rwsd-rt strong {
          font-size: 12.5px;
          line-height: 1.2;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .rwsd-r.is-me {
          z-index: 2;
          background: #ffffff;
          box-shadow: 0 0 0 1.5px #0d0e10, 0 12px 26px -14px rgba(0, 0, 0, 0.45);
        }
        .rwsd-r.is-me .rwsd-fav {
          background: #703fed;
        }
        .rwsd-r.is-top {
          box-shadow: 0 0 0 1.5px #703fed, 0 0 0 5px rgba(112, 63, 237, 0.25),
            0 12px 26px -14px rgba(0, 0, 0, 0.45);
        }
        .rwsd-rank {
          flex: none;
          padding: 4px 9px;
          border-radius: 999px;
          background: #0d0e10;
          color: #bfaeff;
          font-size: 11px;
        }
        .rwsd-seo .rwsd-toast {
          right: 16px;
          bottom: 72px;
        }
        /* Social UI */
        .rwsd-soc {
          align-items: center;
          justify-content: center;
        }
        .rwsd-phone {
          position: relative;
          display: flex;
          flex-direction: column;
          width: min(100%, 260px);
          height: 100%;
          max-height: 410px;
          border-radius: 28px;
          padding: 10px;
          background: #ffffff;
          box-shadow: 0 30px 60px -30px rgba(0, 0, 0, 0.5);
        }
        .rwsd-ph-h {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 4px 4px 8px;
          font-size: 11px;
        }
        .rwsd-ph-h b {
          margin-left: auto;
          color: #68687a;
        }
        .rwsd-ph {
          position: relative;
          flex: 1;
          min-height: 0;
          border-radius: 16px;
          overflow: hidden;
          background: #0d0e10;
        }
        .rwsd-ph img {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .rwsd-float {
          position: absolute;
          right: 16px;
          bottom: 10px;
          width: 24px;
          height: 70px;
          pointer-events: none;
        }
        .rwsd-float i {
          position: absolute;
          left: 0;
          bottom: 0;
          width: 16px;
          height: 16px;
          opacity: 0;
          background: #ff3e88;
          clip-path: path("M8 14.5S1 10.4 1 5.6A3.4 3.4 0 0 1 8 4.1 3.4 3.4 0 0 1 15 5.6c0 4.8-7 8.9-7 8.9z");
        }
        .rwsd-float.is-on i {
          animation: rwsd-fl 2.2s cubic-bezier(0.2, 0.7, 0.3, 1) infinite;
        }
        .rwsd-float.is-on i:nth-child(2) {
          animation-delay: 0.5s;
          left: 6px;
        }
        .rwsd-float.is-on i:nth-child(3) {
          animation-delay: 1s;
          left: -6px;
        }
        @keyframes rwsd-fl {
          0% {
            opacity: 0;
            transform: translateY(0) scale(0.5);
          }
          18% {
            opacity: 1;
          }
          100% {
            opacity: 0;
            transform: translateY(-68px) scale(1.1);
          }
        }
        .rwsd-toast-s {
          left: 10px;
          top: 10px;
        }
        .rwsd-pb {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 8px 4px 2px;
        }
        .rwsd-ic {
          width: 19px;
          height: 19px;
        }
        .rwsd-hrt {
          position: relative;
          display: grid;
          place-items: center;
          width: 21px;
          height: 21px;
          color: #ff3e88;
        }
        .rwsd-hrt svg {
          width: 21px;
          height: 21px;
        }
        .rwsd-likes {
          margin: 2px 4px 0;
          font-size: 14px;
          font-weight: 700;
        }
        .rwsd-cap {
          margin: 2px 4px 2px;
          font-size: 11px;
          color: #454652;
        }
        /* Ads UI */
        .rwsd-ad {
          position: relative;
          display: grid;
          grid-template-columns: minmax(0, 1fr) 80px;
          grid-template-rows: auto 1fr auto;
          gap: 8px 12px;
          padding: 14px;
          border-radius: 16px;
          background: #0d0e10;
          color: #ffffff;
        }
        .rwsd-spon {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 11px;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: rgba(255, 255, 255, 0.72);
        }
        .rwsd-ad b {
          grid-column: 1;
          font-size: 17px;
          line-height: 1.1;
        }
        .rwsd-adimg {
          grid-column: 2;
          grid-row: 1 / 4;
          border-radius: 12px;
          background: radial-gradient(circle at 35% 30%, #8c5ff8, #1e1e35 75%);
          position: relative;
          overflow: hidden;
        }
        .rwsd-adimg i {
          position: absolute;
          left: 50%;
          top: 56%;
          width: 40px;
          height: 40px;
          border-radius: 50%;
          transform: translate(-50%, -50%);
          background: #ffffff;
          box-shadow: 0 0 0 8px rgba(255, 255, 255, 0.2);
        }
        .rwsd-adbtn {
          grid-column: 1;
          justify-self: start;
          padding: 6px 12px;
          border-radius: 999px;
          background: #703fed;
          color: #ffffff;
          font-size: 11px;
        }
        .rwsd-gs {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 10px;
        }
        .rwsd-g {
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 10px;
          border-radius: 14px;
          background: #ffffff;
        }
        .rwsd-g svg {
          width: 100%;
          max-width: 120px;
        }
        .rwsd-g0,
        .rwsd-g1 {
          fill: none;
          stroke-width: 11;
          stroke-linecap: round;
        }
        .rwsd-g0 {
          stroke: rgba(13, 14, 16, 0.08);
        }
        .rwsd-g1 {
          stroke: #703fed;
          stroke-dasharray: 1 1;
        }
        .rwsd-g b {
          margin-top: -26px;
          font-size: 22px;
          line-height: 1;
        }
        .rwsd-g small {
          margin-top: 4px;
          font-size: 11px;
          letter-spacing: 0.12em;
          color: #68687a;
        }
        .rwsd-bars {
          flex: 1;
          min-height: 30px;
          max-height: 120px;
          display: flex;
          align-items: flex-end;
          gap: 6px;
          padding: 0 4px;
        }
        .rwsd-bars i {
          flex: 1;
          border-radius: 5px 5px 2px 2px;
          background: rgba(13, 14, 16, 0.12);
          transform-origin: bottom;
        }
        .rwsd-bars i:last-child {
          background: #703fed;
        }
        .rwsd-bars.is-run i {
          animation: rwsd-bar 0.85s cubic-bezier(0.2, 0.8, 0.2, 1) backwards;
        }
        @keyframes rwsd-bar {
          from {
            transform: scaleY(0);
          }
        }
        /* Web UI */
        .rwsd-br {
          position: relative;
          flex: 1;
          min-height: 0;
          display: flex;
          flex-direction: column;
          border-radius: 14px;
          overflow: hidden;
          background: #ffffff;
          box-shadow: 0 24px 44px -26px rgba(0, 0, 0, 0.45);
        }
        .rwsd-chrome {
          display: flex;
          align-items: center;
          gap: 6px;
          height: 32px;
          flex: none;
          padding: 0 12px;
          border-bottom: 1px solid rgba(13, 14, 16, 0.08);
        }
        .rwsd-chrome > i {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: rgba(13, 14, 16, 0.15);
        }
        .rwsd-chrome > i:first-child {
          background: #ff3e88;
        }
        .rwsd-chrome span {
          margin-left: 8px;
          flex: 1;
          min-width: 0;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
          padding: 3px 10px;
          border-radius: 999px;
          background: #ececeb;
          font-size: 11px;
          color: #68687a;
        }
        .rwsd-vp {
          position: relative;
          flex: 1;
          min-height: 0;
          overflow: hidden;
        }
        .rwsd-page {
          display: flex;
          flex-direction: column;
          gap: 12px;
          padding: 14px;
          animation: rwsd-scroll 8s cubic-bezier(0.65, 0, 0.35, 1) infinite;
        }
        @keyframes rwsd-scroll {
          0%,
          14% {
            transform: translateY(0);
          }
          46%,
          62% {
            transform: translateY(-42%);
          }
          90%,
          100% {
            transform: translateY(0);
          }
        }
        .rwsd-pg-nav {
          display: flex;
          gap: 8px;
          align-items: center;
        }
        .rwsd-pg-nav i {
          height: 6px;
          width: 24px;
          border-radius: 4px;
          background: rgba(13, 14, 16, 0.14);
        }
        .rwsd-pg-nav i:first-child {
          width: 16px;
          height: 16px;
          border-radius: 50%;
          background: #703fed;
          margin-right: auto;
        }
        .rwsd-pg-h {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }
        .rwsd-pg-h i {
          height: 14px;
          width: 85%;
          border-radius: 5px;
          background: #0d0e10;
        }
        .rwsd-pg-h i + i {
          width: 60%;
        }
        .rwsd-pg-b {
          width: 96px;
          height: 26px;
          border-radius: 999px;
          background: #703fed;
        }
        .rwsd-pg-img {
          height: 100px;
          border-radius: 12px;
          background: linear-gradient(135deg, #0d0e10, #703fed);
        }
        .rwsd-pg-row {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 8px;
        }
        .rwsd-pg-row i {
          height: 54px;
          border-radius: 10px;
          background: #ececeb;
        }
        .rwsd-pg-q {
          height: 60px;
          border-radius: 12px;
          background: rgba(112, 63, 237, 0.22);
        }
        .rwsd-cur {
          position: absolute;
          left: 62%;
          top: 58%;
          width: 16px;
          height: 16px;
          border-radius: 50%;
          background: #703fed;
          box-shadow: 0 0 0 3px #ffffff;
          animation: rwsd-cur 8s cubic-bezier(0.65, 0, 0.35, 1) infinite;
        }
        @keyframes rwsd-cur {
          0%,
          10% {
            transform: translate(0, 0);
          }
          22% {
            transform: translate(-80px, -50px) scale(0.8);
          }
          40%,
          100% {
            transform: translate(0, 0);
          }
        }
        .rwsd-conv {
          position: absolute;
          right: 12px;
          bottom: 12px;
          padding: 6px 10px;
          border-radius: 999px;
          background: #0d0e10;
          color: #bfaeff;
          font-size: 11px;
        }
        /* Brand UI */
        .rwsd-brd {
          justify-content: space-between;
        }
        .rwsd-logo {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .rwsd-logo b {
          font-size: 32px;
          letter-spacing: -0.04em;
        }
        .rwsd-sw {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 8px;
          perspective: 500px;
        }
        .rwsd-s {
          position: relative;
          height: 76px;
          transform-style: preserve-3d;
          animation: rwsd-flip 4.4s cubic-bezier(0.7, 0, 0.2, 1) infinite;
        }
        .rwsd-s i {
          position: absolute;
          inset: 0;
          display: flex;
          align-items: flex-end;
          padding: 7px;
          border-radius: 12px;
          backface-visibility: hidden;
          box-shadow: inset 0 0 0 1px rgba(13, 14, 16, 0.1);
        }
        .rwsd-s i + i {
          transform: rotateY(180deg);
        }
        .rwsd-s small {
          font-size: 10px;
        }
        @keyframes rwsd-flip {
          0%,
          35% {
            transform: rotateY(0);
          }
          50%,
          85% {
            transform: rotateY(180deg);
          }
          100% {
            transform: rotateY(360deg);
          }
        }
        .rwsd-spec {
          display: flex;
          align-items: center;
          gap: 14px;
          font-size: 11px;
          color: #454652;
        }
        .rwsd-spec span:first-child {
          font-size: 54px;
          line-height: 1;
          color: #0d0e10;
        }
        .rwsd-apps {
          display: flex;
          gap: 8px;
          align-items: center;
        }
        .rwsd-apps i {
          display: grid;
          place-items: center;
          height: 40px;
          border-radius: 12px;
          font-style: normal;
        }
        .rwsd-app1 {
          width: 40px;
          background: #0d0e10;
        }
        .rwsd-app2 {
          padding: 0 14px;
          background: #703fed;
          color: #ffffff;
          font-size: 13px;
          font-weight: 700;
          border-radius: 999px !important;
        }
        .rwsd-app3 {
          flex: 1;
          background: repeating-linear-gradient(90deg, #ff3e88 0 10px, #0d0e10 10px 20px);
          opacity: 0.85;
        }
        @media (max-width: 809px) {
          .rwsd-stage {
            height: 410px;
            min-height: 0;
            border-radius: 24px;
          }
          .rwsd-stage > .rwsd-ui {
            padding: 60px 14px 68px;
          }
          .rwsd-stage > .rwsd-soc {
            padding: 56px 14px 66px;
          }
        }
      `}</style>
    </section>
  );
}

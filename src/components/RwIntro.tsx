"use client";

import React, { useRef, useState, useEffect, useLayoutEffect } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface RwIntroProps {
  eyebrow?: string;
  heading?: string;
  subtext?: string;
  facts?: string[];
  buyersShare?: number;
}

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

const rwinRand = (seed: number) => {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

const CLUSTERS = [
  { t: "SEARCH", n: 312, l: 'searching "pool villa wayanad"' },
  { t: "FEEDS & REELS", n: 1204, l: "following #keralaresorts" },
  { t: "AUDIENCES", n: 88, l: "verified luxury travelers" },
];

export default function RwIntro({
  eyebrow = "(01) Why KODE Productions",
  heading = "Everyone is a crowd.|We find *your guests*.",
  subtext = "Most resorts and boutique hospitality brands aren't invisible. They're simply talking to the wrong audience. We find the luxury travelers, weekend escapists, and high-margin booking decision-makers where they already are — and put you there.",
  facts = ["RESORT & HOSPITALITY", "4K CINEMA PRODUCTION", "KERALA & SOUTH INDIA"],
  buyersShare = 12,
}: RwIntroProps) {
  const rootRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const ratioRef = useRef<HTMLSpanElement>(null);
  const cntRefs = useRef<(HTMLSpanElement | null)[]>([]);

  const [width, setWidth] = useState(1440);
  useLayoutEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const measure = () => {
      const x = Math.round(el.offsetWidth);
      if (x > 0) setWidth(x);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const phone = width < 640;
  const tab = width >= 640 && width < 1024;
  const N = phone ? 600 : tab ? 900 : 1200;
  const share = Math.max(2, Math.round(buyersShare || 12));

  // Cluster anchors matching Framer reference layout for desktop vs tablet vs mobile
  const anchors: [number, number][] = phone
    ? [
        [0.22, 0.2],
        [0.22, 0.5],
        [0.22, 0.8],
      ]
    : tab
    ? [
        [0.46, 0.5],
        [0.64, 0.34],
        [0.76, 0.64],
      ]
    : [
        [0.42, 0.52],
        [0.63, 0.38],
        [0.84, 0.58],
      ];

  useEffect(() => {
    const canvas = canvasRef.current;
    const pn = panelRef.current;
    if (!canvas || !pn) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const rm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ink = "255,255,255";
    const violet = "140,95,248"; // KODE Electric Violet (#8c5ff8)

    const R = rwinRand(1207 + N);
    const hx = new Float32Array(N);
    const hy = new Float32Array(N);
    const sz = new Float32Array(N);
    const ph = new Float32Array(N);
    const buyer = new Int8Array(N).fill(-1);
    const dl = new Float32Array(N);
    const ord = new Float32Array(N);
    const bend = new Float32Array(N);
    const ox = new Float32Array(N);
    const oy = new Float32Array(N);
    const gl = new Float32Array(N);

    let k = 0;
    while (k < N) {
      const gx = R();
      const gy = R();
      const g = R() < 0.3 ? 2 + Math.floor(R() * 3) : 1;
      for (let j = 0; j < g && k < N; j++, k++) {
        hx[k] = Math.min(0.99, Math.max(0.01, gx + (R() - 0.5) * 0.018 * (j ? 1 : 0)));
        hy[k] = Math.min(0.98, Math.max(0.02, gy + (R() - 0.5) * 0.03 * (j ? 1 : 0)));
        sz[k] = 1.25 + R() * 0.6;
        ph[k] = R() * 6.283;
      }
    }

    const wts = [0.34, 0.4, 0.26];
    const bi: number[][] = [[], [], []];
    for (let i = 0; i < N; i++) {
      if (R() < 1 / share) {
        const r = R();
        const cl = r < wts[0] ? 0 : r < wts[0] + wts[1] ? 1 : 2;
        if (CLUSTERS[cl]) {
          buyer[i] = cl;
          bi[cl].push(i);
          dl[i] = R() * 0.42;
          bend[i] = (R() - 0.5) * 0.5;
        }
      }
    }
    bi.forEach((arr) =>
      arr.forEach((i, j) => {
        ord[i] = j;
      })
    );

    let W = 1;
    let H = 1;
    let dpr = 1;
    let dirty = true;

    const size = () => {
      dpr = Math.min(2, window.devicePixelRatio || 1);
      const r = canvas.getBoundingClientRect();
      W = Math.max(1, r.width);
      H = Math.max(1, r.height);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      dirty = true;
    };
    size();
    const ro = new ResizeObserver(size);
    ro.observe(canvas);

    const fine = window.matchMedia("(hover:hover) and (pointer:fine)").matches;
    let mx = -9999;
    let my = -9999;
    let mon = 0;
    const mv = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      mx = e.clientX - r.left;
      my = e.clientY - r.top;
      mon = 1;
    };
    const lv = () => {
      mon = 0;
      mx = my = -9999;
    };
    if (fine && !rm) {
      canvas.addEventListener("pointermove", mv);
      canvas.addEventListener("pointerleave", lv);
    }

    let vis = true;
    const io = new IntersectionObserver(
      (es) => {
        vis = es[0].isIntersecting;
        dirty = true;
      },
      { rootMargin: "10% 0px 10% 0px" }
    );
    io.observe(canvas);

    const ease = (t: number) => {
      const x = clamp01(t);
      return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
    };

    // Start partially sorted and sort cleanly when in viewport
    let p = rm ? 1 : 0.65;
    let pt = rm ? 1 : 1;
    let lastRatio = "";
    const lastCnt = ["", "", ""];
    let animId = 0;

    const draw = (tm: number) => {
      const t = tm / 1000;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      const sp = Math.min(W, H) * (phone ? 0.021 : 0.019) + 2.2;
      const cx = anchors.map((a) => a[0] * W);
      const cy = anchors.map((a) => a[1] * H);
      const idle = rm ? 0 : 1;

      const crowdA = 0.62 - 0.4 * ease(p);
      ctx.fillStyle = `rgba(${ink},${crowdA.toFixed(3)})`;
      ctx.beginPath();
      const glowList: number[] = [];

      for (let i = 0; i < N; i++) {
        if (buyer[i] >= 0) continue;
        let x = hx[i] * W + Math.sin(t * 0.6 + ph[i]) * 1.4 * idle;
        let y = hy[i] * H + Math.cos(t * 0.5 + ph[i] * 1.3) * 1.2 * idle;

        let best = 0;
        let bd = 1e9;
        for (let q = 0; q < 3; q++) {
          const d = (x - cx[q]) ** 2 + (y - cy[q]) ** 2;
          if (d < bd) {
            bd = d;
            best = q;
          }
        }
        const d = Math.sqrt(bd) || 1;
        const push =
          ease(p) *
          Math.max(0, 1 - d / (Math.min(W, H) * 0.55)) *
          Math.min(W, H) *
          0.12;
        x += ((x - cx[best]) / d) * push + ox[i];
        y += ((y - cy[best]) / d) * push + oy[i];
        const r = sz[i];
        if (gl[i] > 0.05) {
          glowList.push(i, x, y);
          continue;
        }
        ctx.moveTo(x + r, y);
        ctx.arc(x, y, r, 0, 6.2832);
      }
      ctx.fill();

      for (let j = 0; j < glowList.length; j += 3) {
        const i = glowList[j];
        ctx.fillStyle = `rgba(${ink},${Math.min(1, crowdA + gl[i] * 0.7).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(glowList[j + 1], glowList[j + 2], sz[i] * (1 + gl[i] * 0.6), 0, 6.2832);
        ctx.fill();
      }

      // Cluster Halos in KODE Electric Violet
      for (let q = 0; q < 3; q++) {
        if (!bi[q].length) continue;
        const e = ease((p - 0.55) / 0.45);
        if (e <= 0) continue;
        const rr = sp * Math.sqrt(bi[q].length) * 0.5 + 14;
        ctx.strokeStyle = `rgba(${violet},${(0.65 * e).toFixed(3)})`;
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.arc(cx[q], cy[q], rr + (1 - e) * 30, 0, 6.2832);
        ctx.stroke();
        ctx.fillStyle = `rgba(${violet},${(0.1 * e).toFixed(3)})`;
        ctx.fill();
      }

      // Buyers migrate into sunflower pack
      for (let i = 0; i < N; i++) {
        const b = buyer[i];
        if (b < 0) continue;
        const lp = ease((p - dl[i]) / 0.58);
        const hxp = hx[i] * W + Math.sin(t * 0.6 + ph[i]) * 1.4 * idle * (1 - lp);
        const hyp = hy[i] * H + Math.cos(t * 0.5 + ph[i] * 1.3) * 1.2 * idle * (1 - lp);
        const j = ord[i];
        const ang = j * 2.39996;
        const rad = sp * 0.5 * Math.sqrt(j + 0.5);
        const tx = cx[b] + Math.cos(ang) * rad + Math.sin(t * 1.3 + ph[i]) * 0.6 * idle;
        const ty = cy[b] + Math.sin(ang) * rad + Math.cos(t * 1.1 + ph[i]) * 0.6 * idle;
        const dx = tx - hxp;
        const dy = ty - hyp;
        const cb = Math.sin(lp * Math.PI) * bend[i];
        const x = hxp + dx * lp - dy * cb + ox[i];
        const y = hyp + dy * lp + dx * cb + oy[i];
        const r = sz[i] * (1 + 0.65 * lp) * (1 + gl[i] * 0.5);

        if (lp < 0.999) {
          ctx.fillStyle = `rgba(${ink},${(0.62 * (1 - lp)).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(x, y, r, 0, 6.2832);
          ctx.fill();
        }
        if (lp > 0.001) {
          if (gl[i] > 0.05 || (lp > 0.05 && lp < 0.95)) {
            ctx.fillStyle = `rgba(${violet},${(0.22 * lp).toFixed(3)})`;
            ctx.beginPath();
            ctx.arc(x, y, r * 2.6, 0, 6.2832);
            ctx.fill();
          }
          ctx.fillStyle = `rgba(${violet},${lp.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(x, y, r, 0, 6.2832);
          ctx.fill();
        }
      }
    };

    const writeText = () => {
      const e = ease(p);
      const den = Math.round(N - (N - share) * Math.pow(e, 0.6));
      const rs = Math.round(den).toLocaleString("en-US");
      if (rs !== lastRatio && ratioRef.current) {
        lastRatio = rs;
        ratioRef.current.textContent = rs;
      }
      CLUSTERS.forEach((cl, q) => {
        const el = cntRefs.current[q];
        if (!el) return;
        const v = Math.round(cl.n * ease((p - 0.35) / 0.65)).toLocaleString("en-US");
        if (v !== lastCnt[q]) {
          lastCnt[q] = v;
          el.textContent = v;
        }
      });
      pn.style.setProperty("--p", p.toFixed(3));
    };

    const R2 = 70;
    const loop = (tm: number) => {
      if (vis) {
        const r = canvas.getBoundingClientRect();
        const vh = window.innerHeight || 1;
        const q = (vh - r.top) / (vh + r.height);
        pt = rm ? 1 : Math.max(0.4, clamp01((q - 0.15) / 0.4));

        const was = p;
        p += (pt - p) * 0.12;
        if (Math.abs(pt - p) < 0.0005) p = pt;

        for (let i = 0; i < N; i++) {
          let tx = 0;
          let ty = 0;
          let tg = 0;
          if (mon) {
            const bx = buyer[i] >= 0 && p > 0.5 ? null : 1;
            const px = hx[i] * W;
            const py = hy[i] * H;
            const ddx = px - mx;
            const ddy = py - my;
            const d2 = ddx * ddx + ddy * ddy;
            if (bx && d2 < R2 * R2) {
              const d = Math.sqrt(d2) || 1;
              const f = 1 - d / R2;
              tx = (ddx / d) * f * 16;
              ty = (ddy / d) * f * 16;
              tg = f;
            }
          }
          if (Math.abs(tx - ox[i]) + Math.abs(ty - oy[i]) + Math.abs(tg - gl[i]) > 0.01) {
            ox[i] += (tx - ox[i]) * 0.14;
            oy[i] += (ty - oy[i]) * 0.14;
            gl[i] += (tg - gl[i]) * (tg > gl[i] ? 0.3 : 0.05);
          }
        }

        draw(tm);
        if (was !== p || dirty) {
          writeText();
          dirty = false;
        }
      }
      animId = requestAnimationFrame(loop);
    };

    writeText();
    animId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(animId);
      ro.disconnect();
      io.disconnect();
      canvas.removeEventListener("pointermove", mv);
      canvas.removeEventListener("pointerleave", lv);
    };
  }, [N, share, phone, tab]);

  const parts = heading.split("|");

  return (
    <section
      ref={rootRef}
      className={`rwin relative bg-[#ececeb] text-[#0d0e10] py-24 sm:py-32 border-t border-black/10 overflow-x-clip${
        phone ? " is-ph" : tab ? " is-tab" : ""
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-14">
        {/* Top Header Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-end">
          <div className="lg:col-span-7 space-y-5">
            <span className="inline-flex items-center space-x-2 text-xs font-mono font-bold tracking-[0.2em] text-[#0d0e10] uppercase bg-black/[0.05] px-3.5 py-1.5 rounded-full border border-black/10">
              <span className="w-1.5 h-1.5 rounded-full bg-[#703fed] animate-ping" />
              <span>{eyebrow}</span>
            </span>

            <h2 className="text-[34px] sm:text-5xl lg:text-6xl xl:text-7xl font-black font-heading tracking-tight text-[#0d0e10] leading-[1.08]">
              {parts.map((p, i) => {
                if (p.includes("*")) {
                  const segments = p.split(/(\*[^*]+\*)/g);
                  return (
                    <React.Fragment key={i}>
                      {segments.map((seg, si) => {
                        if (seg.startsWith("*") && seg.endsWith("*")) {
                          const word = seg.slice(1, -1);
                          return (
                            <span
                              key={si}
                              className="inline-block bg-gradient-to-r from-[#703fed] to-[#8c5ff8] text-white font-black px-3 py-0.5 rounded-[0.2em] ml-1 leading-none shadow-[0_0_20px_rgba(112,63,237,0.4)]"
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
            <p className="text-base sm:text-lg text-[#4a4a52] leading-relaxed font-sans">
              {subtext}
            </p>

            <div>
              <Link
                href="/about"
                className="inline-flex items-center px-6 py-3 rounded-full bg-[#0d0e10] hover:bg-black text-xs font-mono uppercase tracking-wider text-white transition-all duration-300 shadow-[0_4px_15px_rgba(0,0,0,0.15)] group"
              >
                <span>About us</span>
                <ArrowUpRight className="w-3.5 h-3.5 ml-1.5 text-[#bfaeff] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </Link>
            </div>

            <div className="pt-4 border-t border-black/10 flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px] font-mono uppercase tracking-wider text-[#555562]">
              {facts.map((f, idx) => (
                <span key={idx} className="inline-flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#703fed]" />
                  <span>{f}</span>
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* 1,200 Crowd Sort Panel (Framer Architecture in KODE Violet) */}
        <div
          ref={panelRef}
          className="rwin-panel rounded-[28px]"
          style={{ ["--p" as any]: 1 }}
        >
          <div className="rwin-ratio">
            <p className="rwin-ratio-k font-mono">
              <i className="rwin-live" aria-hidden />
              {N.toLocaleString("en-US")} travelers in the crowd
            </p>
            <p className="rwin-ratio-n font-heading">
              <span className="rwin-ratio-a">1 in</span>{" "}
              <span ref={ratioRef} className="rwin-ratio-v text-[#8c5ff8]">
                {share}
              </span>
            </p>
            <p className="rwin-ratio-t font-heading">is your confirmed guest</p>
          </div>

          <div className="rwin-field">
            <canvas
              ref={canvasRef}
              className="rwin-cv"
              role="img"
              aria-label={`A crowd of ${N} travelers sorts into Search, Feeds & Reels, and Audiences`}
            />
            {CLUSTERS.map((cl, q) => (
              <div
                key={q}
                className={`rwin-lab rwin-lab-${q}`}
                style={{
                  left: `${anchors[q][0] * 100}%`,
                  top: `${anchors[q][1] * 100}%`,
                  ["--q" as any]: q,
                }}
              >
                <b
                  className="rwin-tag font-mono"
                  style={{
                    background: "linear-gradient(135deg, #703fed, #8c5ff8)",
                    color: "#ffffff",
                  }}
                >
                  {cl.t}
                </b>
                <span className="rwin-cnt font-mono">
                  <span
                    ref={(el) => {
                      cntRefs.current[q] = el;
                    }}
                    className="rwin-num"
                  >
                    {cl.n.toLocaleString("en-US")}
                  </span>{" "}
                  {cl.l}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

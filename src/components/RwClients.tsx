"use client";

import React, {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";

const FONTS =
  "https://fonts.googleapis.com/css2?family=Funnel+Display:wght@300..800&family=Funnel+Sans:ital,wght@0,300..800;1,300..800&family=Geist+Mono:wght@300..600&display=swap";

const MAXW = "clamp(1280px, 92vw, 1520px)";

function useFonts() {
  useEffect(() => {
    if (typeof document === "undefined" || document.getElementById("rw-fonts"))
      return;
    const l = document.createElement("link");
    l.id = "rw-fonts";
    l.rel = "stylesheet";
    l.href = FONTS;
    document.head.appendChild(l);
  }, []);
}

function useLive() {
  const [live, setLive] = useState(false);
  useEffect(() => {
    if (typeof window !== "undefined") setLive(true);
  }, []);
  return live;
}

function useSize(root: React.RefObject<HTMLElement | null>) {
  const [w, setW] = useState(1440);
  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => {
      const x = Math.round(
        (e.borderBoxSize && e.borderBoxSize[0]
          ? e.borderBoxSize[0].inlineSize
          : 0) || el.offsetWidth
      );
      if (x > 0) setW(x);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [root]);
  return { w };
}

const useReduced = () => {
  const [rm, setRm] = useState(false);
  useLayoutEffect(() => {
    if (typeof window !== "undefined") {
      setRm(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    }
  }, []);
  return rm;
};

type Sub = (t: number) => void;

function onTick(fn: Sub): () => void {
  if (typeof window === "undefined") return () => {};
  const w = window as any;
  if (!w.__nuTick) {
    w.__nuTick = {
      subs: new Set<Sub>(),
      raf: 0,
    };
    const loop = (t: number) => {
      const T = w.__nuTick;
      T.subs.forEach((s: Sub) => s(t));
      T.raf = requestAnimationFrame(loop);
    };
    w.__nuTick.raf = requestAnimationFrame(loop);
  }
  w.__nuTick.subs.add(fn);
  return () => {
    w.__nuTick.subs.delete(fn);
  };
}

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

function useScrollVars(
  ref: React.RefObject<HTMLElement | null>,
  live: boolean,
  rm: boolean,
  cb?: (sp: number) => void
) {
  useEffect(() => {
    if (!live || rm || !ref.current) return;
    const el = ref.current;
    let vis = true;
    let cs = -1;

    const io = new IntersectionObserver(
      (es) => {
        vis = es[0].isIntersecting;
      },
      { rootMargin: "25% 0px 25% 0px" }
    );
    io.observe(el);

    const off = onTick(() => {
      if (!vis) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const sp = clamp01((vh - r.top) / (vh + r.height));
      if (cs < 0) cs = sp;
      else cs += (sp - cs) * 0.18;
      if (cb) cb(cs);
    });

    return () => {
      off();
      io.disconnect();
    };
  }, [live, rm, ref, cb]);
}

function useOn(ref: React.RefObject<HTMLElement | null>, live: boolean, rm: boolean) {
  const [on, setOn] = useState(false);
  useEffect(() => {
    if (!live) return;
    if (rm) {
      setOn(true);
      return;
    }
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (es) => {
        for (const e of es) {
          if (e.isIntersecting) {
            io.disconnect();
            setOn(true);
          }
        }
      },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [live, rm, ref]);
  return on;
}

const splitWords = (s: string) =>
  String(s || "")
    .replace(/\*([^*]+)\*/g, (_m: string, g: string) =>
      g
        .trim()
        .split(/\s+/)
        .map((w: string) => {
          const m = w.match(/^(.*?)([.,!?;:’']*)$/);
          return m && m[1] ? `*${m[1]}*${m[2]}` : w;
        })
        .join(" ")
    )
    .split(/\s+/)
    .filter(Boolean)
    .map((t) => {
      const m = t.match(/^\*(.+?)\*([.,!?;:’']*)$/);
      return m
        ? { t: m[1], tail: m[2], acc: true }
        : { t: t.replace(/\*/g, ""), tail: "", acc: false };
    });

const rise = (on: boolean, d = 0, y = 22): CSSProperties => ({
  opacity: on ? 1 : 0.72,
  translate: on ? "0 0" : `0 ${Math.round(y / 2)}px`,
  transition: `opacity .4s ease ${Math.round(d / 4)}ms, translate .5s cubic-bezier(.2,.8,.2,1) ${Math.round(d / 4)}ms`,
});

const CL_STYLE = ["grot", "round", "cond", "mono"];

const CL_TEN: [number, number, number][] = [
  [18, 0.6, 1],
  [87, 0.86, 1],
  [108, 0.58, 1],
  [136, 0.82, 1],
  [160, 0.42, 0],
  [198, 0.84, 0],
  [244, 0.78, 0],
  [290, 0.74, 0],
  [215, 0.34, 0],
  [330, 0.84, 0],
];

const clPolar = (n: number) =>
  n === 10
    ? CL_TEN.map(([a, r, l]) => ({ a, r, l: !!l }))
    : Array.from({ length: n }, (_, i) => {
        const a =
          ((i * 360) / Math.max(1, n) +
            14 +
            (((i * 53) % 23) - 11) +
            360) %
          360;
        const r = 0.36 + ((i * 0.618034) % 1) * 0.5;
        return { a, r, l: Math.sin((a * Math.PI) / 180) > 0.15 };
      });

const clNorm = (a: number) => ((a % 360) + 360) % 360;

export interface RwClientsProps {
  eyebrow?: string;
  heading?: string;
  line?: string;
  clientsCount?: string;
  ratingLine?: string;
  clients?: string;
  badges?: string;
  rings?: string;
  readout?: string;
  style?: CSSProperties;
}

export default function RwClients({
  eyebrow = "(02) Client Radar",
  heading = "{n} resorts & brands|*on our radar*.",
  line = "From luxury pool villas in Wayanad to artisanal cafes and high-net-worth real estate groups. Every one of them partnered with KODE to command attention and capture direct bookings.",
  clientsCount = "40+",
  ratingLine = "★ 4.9 · 140+ client reviews",
  clients = "Amber Woods Resort, Silent Slopes, Terrawoods, Sukoon Cafe, Kora Roastery, Allison Resort, Vythiri Conservatory, Rainforest Villa, Zest Dining, Pepper Trail",
  badges = "+340%;+1.4M views;6.8× ROAS;+212%;₹48k/booking;92 leads;+180%;4.2×;+94%;+120k",
  rings = "Wayanad;Kerala;South India;National",
  readout = "Last ping",
  style,
}: RwClientsProps) {
  useFonts();
  const live = useLive();
  const rm = useReduced();
  const root = useRef<HTMLElement>(null);
  const scope = useRef<HTMLDivElement>(null);
  const sweep = useRef<HTMLDivElement>(null);
  const rd = useRef<HTMLSpanElement>(null);
  const { w } = useSize(root);

  const phone = w < 640;
  const tab = w >= 640 && w < 1024;
  const on = useOn(root, live, rm);

  const head = String(heading).replace("{n}", clientsCount);
  const names = String(clients)
    .split(",")
    .map((x) => x.trim())
    .filter(Boolean);
  const nums = String(badges)
    .split(";")
    .map((x) => x.trim())
    .filter(Boolean);
  const RG = String(rings)
    .split(";")
    .map((x) => x.trim())
    .filter(Boolean);

  const pol = clPolar(names.length);
  const spR = useRef(0.5);

  useScrollVars(root, live, rm, (sp) => {
    spR.current = sp;
  });

  const PARK = 40;
  const parked = new Set(
    pol
      .map((p, i) => ({ i, d: clNorm(PARK - p.a) }))
      .sort((a, b) => a.d - b.d)
      .slice(0, 3)
      .map((x) => x.i)
  );

  const moving = live && !rm;

  useEffect(() => {
    if (!moving || !root.current || !scope.current) return;
    const el = scope.current;
    const blips = Array.from(el.querySelectorAll<HTMLElement>(".rwcl-blip"));
    const hit = blips.map(() => -99);
    const lit = blips.map(() => false);
    let vis = false;

    const io = new IntersectionObserver(
      (es) => {
        vis = es[0].isIntersecting;
      },
      { rootMargin: "10% 0px 10% 0px" }
    );
    io.observe(el);

    let drift = 0,
      prev = 0,
      has = false,
      lastT = 0,
      cur = 0;

    const off = onTick((t) => {
      if (!vis) {
        lastT = t;
        return;
      }
      const dt = lastT ? Math.min(0.05, (t - lastT) / 1000) : 0;
      lastT = t;
      drift += dt * 9;
      const target = spR.current * 540 + drift - 120;
      cur = has ? cur + (target - cur) * 0.2 : target;
      const a = cur;

      if (sweep.current)
        sweep.current.style.transform = `rotate(${a.toFixed(2)}deg)`;

      if (has) {
        const lo = Math.min(prev, a),
          hi = Math.max(prev, a);
        pol.forEach((p, i) => {
          if (i >= blips.length) return;
          let x = false;
          if (hi - lo >= 360) x = true;
          else {
            const k = Math.ceil((lo - p.a) / 360);
            const v = p.a + 360 * k;
            x = v > lo && v <= hi;
          }
          if (x) {
            hit[i] = t;
            if (rd.current) {
              const txt = `${names[i]} · ${nums[i % Math.max(1, nums.length)] || ""}`;
              if (rd.current.textContent !== txt) rd.current.textContent = txt;
            }
          }
        });
      }
      prev = a;
      has = true;

      blips.forEach((b, i) => {
        const want = t - hit[i] < 1500;
        if (want !== lit[i]) {
          lit[i] = want;
          b.classList.toggle("is-hit", want);
        }
      });
    });

    return () => {
      off();
      io.disconnect();
    };
  }, [moving, names.length, clients, badges]);

  return (
    <section
      ref={root as any}
      className={`rw rw-sec rwcl${phone ? " is-ph" : tab ? " is-tab" : ""}${
        on ? " is-on" : ""
      }${moving ? " is-mv" : " is-park"}`}
      style={{
        background: "#ececeb",
        color: "#0d0e10",
        padding: "clamp(80px, 7vw, 120px) 0",
        overflowX: "clip",
        ...(style || {}),
      }}
    >
      <div className="rw-wrap rwcl-in">
        <div className="rwcl-copy">
          {eyebrow && (
            <p
              className="rw-eb is-on"
              style={{
                fontFamily: "'Geist Mono', monospace",
                background: "rgba(0, 0, 0, 0.05)",
                color: "#0d0e10",
                border: "1px solid rgba(0, 0, 0, 0.1)",
              }}
            >
              <i style={{ background: "#703fed" }} />
              {eyebrow}
            </p>
          )}

          <h2
            className="rw-hd is-on"
            style={{
              fontFamily: "'Funnel Display', 'Magnetik', sans-serif",
              fontSize: phone ? "clamp(32px, 9vw, 44px)" : tab ? "clamp(38px, 5.2vw, 52px)" : "clamp(46px, 4.8vw, 68px)",
              lineHeight: 1.15,
              fontWeight: 800,
            }}
          >
            {head.split("|").map((line, li) => (
              <span key={li} className="rw-hd-l">
                {splitWords(line).map((w, i) => (
                  <span key={i} className="rw-hd-w">
                    <span
                      className={`rw-hd-i${w.acc ? " is-acc" : ""}`}
                      style={{
                        color: w.acc ? "#ffffff" : "#0d0e10",
                        background: w.acc ? "linear-gradient(135deg, #703fed 0%, #8c5ff8 100%)" : "transparent",
                        padding: w.acc ? "0.02em 0.14em" : "0",
                        borderRadius: w.acc ? "0.18em" : "0",
                        boxShadow: w.acc ? "0 0 14px rgba(112, 63, 237, 0.35)" : "none",
                      }}
                    >
                      {w.t}
                      {w.tail}
                    </span>{" "}
                  </span>
                ))}
              </span>
            ))}
          </h2>

          {line && (
            <p
              className="rwcl-line"
              style={{
                color: "#4a4a52",
                fontSize: 16,
                lineHeight: 1.6,
                ...rise(on, 380, 14),
              }}
            >
              {line}
            </p>
          )}

          <div
            className="rwcl-meta"
            style={{
              borderTop: "1px solid rgba(0, 0, 0, 0.12)",
              fontFamily: "'Geist Mono', monospace",
              ...rise(on, 480, 12),
            }}
          >
            <p className="rwcl-rate" style={{ color: "#0d0e10" }}>
              <span className="rwcl-stars" style={{ color: "#0d0e10" }} aria-hidden>
                ★★★★★
              </span>
              {ratingLine.replace(/^★\s*/, "")}
            </p>
            <p className="rwcl-read" aria-live="off" style={{ color: "#555560" }}>
              <i className="rwcl-live" style={{ background: "#703fed" }} aria-hidden />
              <span className="rwcl-read-l" style={{ color: "#0d0e10" }}>
                {readout}:
              </span>
              <span ref={rd} className="rwcl-read-v" style={{ color: "#0d0e10", fontWeight: 700 }}>
                {names[[...parked][0] ?? 0]} · {nums[([...parked][0] ?? 0) % Math.max(1, nums.length)] || ""}
              </span>
            </p>
          </div>
        </div>

        <div className="rwcl-stage" style={rise(on, 200, 20)}>
          <div
            ref={scope}
            className="rwcl-scope"
            role="img"
            aria-label={`Client radar: ${names.join(", ")}`}
            style={{
              border: "1px solid rgba(0, 0, 0, 0.14)",
              background: "#ececeb",
            }}
          >
            <div className="rwcl-grid" aria-hidden />
            <svg className="rwcl-svg" viewBox="0 0 200 200" aria-hidden>
              {[0.25, 0.5, 0.75, 1].map((f, i) => (
                <circle
                  key={i}
                  cx="100"
                  cy="100"
                  r={92 * f}
                  stroke={i === 3 ? "rgba(0, 0, 0, 0.25)" : "rgba(0, 0, 0, 0.1)"}
                  strokeWidth={i === 3 ? "0.8" : "0.5"}
                  fill="none"
                />
              ))}
              <path
                d="M100 6V194M6 100H194"
                stroke="rgba(0, 0, 0, 0.08)"
                strokeWidth="0.5"
              />
              <path
                d="M34.9 34.9L165.1 165.1M165.1 34.9L34.9 165.1"
                stroke="rgba(0, 0, 0, 0.06)"
                strokeDasharray="1 2.2"
                strokeWidth="0.5"
              />
              {Array.from({ length: 72 }, (_, i) => {
                const a = (i * 5 * Math.PI) / 180;
                const long = i % 6 === 0;
                const r1 = 92,
                  r2 = long ? 97 : 94.5;
                return (
                  <line
                    key={i}
                    x1={100 + Math.sin(a) * r1}
                    y1={100 - Math.cos(a) * r1}
                    x2={100 + Math.sin(a) * r2}
                    y2={100 - Math.cos(a) * r2}
                    stroke={long ? "rgba(0, 0, 0, 0.35)" : "rgba(0, 0, 0, 0.15)"}
                    strokeWidth={long ? "0.6" : "0.4"}
                  />
                );
              })}
            </svg>

            {!phone &&
              ["000", "090", "180", "270"].map((d, i) => (
                <span
                  key={d}
                  className={`rwcl-deg rwcl-deg-${i}`}
                  style={{
                    fontFamily: "'Geist Mono', monospace",
                    color: "rgba(0, 0, 0, 0.45)",
                    fontSize: 10,
                  }}
                  aria-hidden
                >
                  {d}°
                </span>
              ))}

            {RG.slice(0, 4).map((r, i) => (
              <span
                key={i}
                className="rwcl-rl"
                style={{
                  fontFamily: "'Geist Mono', monospace",
                  left: `${50 + Math.sin(0.698) * 46 * (0.25 * (i + 1))}%`,
                  top: `${50 - Math.cos(0.698) * 46 * (0.25 * (i + 1))}%`,
                  color: "#0d0e10",
                  background: "rgba(255, 255, 255, 0.9)",
                  border: "1px solid rgba(0, 0, 0, 0.12)",
                  fontSize: 10,
                }}
                aria-hidden
              >
                {r}
              </span>
            ))}

            <div
              ref={sweep}
              className="rwcl-sweep"
              style={{
                transform: `rotate(${PARK}deg)`,
                background:
                  "conic-gradient(from 285deg, transparent 0deg, rgba(140, 95, 248, 0.08) 30deg, rgba(140, 95, 248, 0.45) 68deg, rgba(140, 95, 248, 0.9) 75deg, transparent 75.2deg)",
              }}
              aria-hidden
            >
              <i
                className="rwcl-edge"
                style={{
                  background: "linear-gradient(0deg, rgba(140, 95, 248, 0.2), #8c5ff8)",
                }}
              />
            </div>

            <span
              className="rwcl-core"
              style={{
                background: "#ececeb",
                boxShadow: "0 0 0 3px #0d0e10, 0 0 0 6px #703fed",
              }}
              aria-hidden
            >
              <i style={{ background: "#703fed" }} />
            </span>

            {names.map((nm, i) => {
              const p = pol[i];
              const rad = (p.a * Math.PI) / 180;
              const x = 50 + Math.sin(rad) * p.r * 46,
                y = 50 - Math.cos(rad) * p.r * 46;
              const left = p.l;
              const st = CL_STYLE[i % 4];
              return (
                <div
                  key={i}
                  className={`rwcl-blip rwcl-${st}${left ? " is-l" : ""}${
                    !moving && parked.has(i) ? " is-hit" : ""
                  }`}
                  style={{ left: `${x}%`, top: `${y}%` }}
                >
                  <i className="rwcl-dot" style={{ background: "#0d0e10" }} aria-hidden />
                  <span
                    className="rwcl-nm"
                    style={{
                      color: "#0d0e10",
                      fontWeight: 600,
                      fontFamily:
                        st === "mono"
                          ? "'Geist Mono', monospace"
                          : "'Funnel Sans', 'Montserrat', sans-serif",
                    }}
                  >
                    {nm}
                  </span>
                  {nums[i % Math.max(1, nums.length)] && (
                    <b
                      className="rwcl-bdg"
                      style={{
                        fontFamily: "'Geist Mono', monospace",
                        background: "#ff3e88",
                        color: "#ffffff",
                      }}
                    >
                      {nums[i % Math.max(1, nums.length)]}
                    </b>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

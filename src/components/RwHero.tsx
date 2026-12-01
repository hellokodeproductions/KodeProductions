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

// Token-safe alpha: Styles-bound colours arrive as var(--token-…)
const A = (c: string, a: number) =>
  `color-mix(in srgb, ${c} ${Math.max(0.4, Math.round(a * 1000) / 10)}%, transparent)`;
const MIX = (a: string, b: string, t: number) =>
  `color-mix(in srgb, ${a} ${Math.round((1 - t) * 100)}%, ${b})`;

const srcOf = (v: any, fallback: string) =>
  v && typeof v === "object" && v.src
    ? String(v.src).split("?")[0]
    : typeof v === "string" && v.trim()
    ? v.trim().split("?")[0]
    : fallback;

const pick = (o: any, fb: string) =>
  o !== undefined && o !== null && String(o).trim() ? String(o).trim() : fb;

const MAXW = "clamp(1280px, 92vw, 1520px)";

// Responsive delivery
const RS_W = [160, 320, 480, 800, 1200, 1600];
const RS = (u: string, sizes: string) => {
  const s = String(u || "");
  const b = s.split("?")[0];
  if (/framerusercontent\.com\/images\//.test(s)) {
    return {
      src: `${b}?scale-down-to=1024`,
      srcSet: `${b}?scale-down-to=512 512w, ${b}?scale-down-to=1024 1024w, ${b}?scale-down-to=2048 2048w`,
      sizes,
    };
  }
  return { src: s };
};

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
  const [vh, setVh] = useState(900);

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
    const vv = () => setVh(window.innerHeight);
    vv();
    const read = () => {
      const x = Math.round(el.offsetWidth);
      if (x > 0) setW(x);
    };
    const t1 = window.setTimeout(read, 150);
    const t2 = window.setTimeout(read, 700);
    window.addEventListener("resize", vv);
    return () => {
      ro.disconnect();
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.removeEventListener("resize", vv);
    };
  }, [root]);

  return { w, vh };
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

function onTick(fn: Sub, read?: Sub, pre?: Sub): () => void {
  if (typeof window === "undefined") return () => {};
  const w = window as any;
  if (!w.__nuTick) {
    w.__nuTick = {
      pre: new Set<Sub>(),
      subs: new Set<Sub>(),
      reads: new Set<Sub>(),
      raf: 0,
    };
    const loop = (t: number) => {
      const T = w.__nuTick;
      T.pre.forEach((r: Sub) => r(t));
      T.reads.forEach((r: Sub) => r(t));
      T.subs.forEach((s: Sub) => s(t));
      T.raf = requestAnimationFrame(loop);
    };
    w.__nuTick.raf = requestAnimationFrame(loop);
  }
  w.__nuTick.subs.add(fn);
  if (read) w.__nuTick.reads.add(read);
  if (pre) w.__nuTick.pre.add(pre);
  return () => {
    w.__nuTick.subs.delete(fn);
    if (read) w.__nuTick.reads.delete(read);
    if (pre) w.__nuTick.pre.delete(pre);
  };
}

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

type Pal = {
  bone: string;
  ink: string;
  brass: string;
  pine: string;
  fog: string;
  stone: string;
  cloud: string;
  night: string;
};

const DEF: Pal = {
  bone: "#EEEEE8",
  ink: "#0D0E10",
  brass: "#8C5FF8", // KODE Electric Violet
  pine: "#16181B",
  fog: "#DCDCD3",
  stone: "#75766F",
  cloud: "#FFFFFF",
  night: "#08090A",
};

const cssVars = (c: Pal): any => ({
  "--rw-bone": c.bone,
  "--rw-ink": c.ink,
  "--rw-brass": c.brass,
  "--rw-pine": c.pine,
  "--rw-fog": c.fog,
  "--rw-stone": c.stone,
  "--rw-cloud": c.cloud,
  "--rw-night": c.night,
});

const cssRgb = (el: Element | null, col: string, fb: string) => {
  if (!el || typeof window === "undefined") return fb;
  const p = document.createElement("i");
  p.style.display = "none";
  p.style.color = col;
  el.appendChild(p);
  const v = getComputedStyle(p).color;
  p.remove();
  const m = v.match(/(\d+(?:\.\d+)?),\s*(\d+(?:\.\d+)?),\s*(\d+(?:\.\d+)?)/);
  return m ? `${Math.round(+m[1])},${Math.round(+m[2])},${Math.round(+m[3])}` : fb;
};

// Glyphs
const Glyph = ({ k }: { k?: string }) =>
  k === "mail" ? (
    <svg
      viewBox="0 0 24 24"
      aria-hidden
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="3" y="5" width="18" height="14" rx="3" />
      <path d="M4 7l8 6 8-6" />
    </svg>
  ) : k === "cal" ? (
    <svg
      viewBox="0 0 24 24"
      aria-hidden
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="3.5" y="5" width="17" height="15" rx="3" />
      <path d="M3.5 10h17M8 3v4M16 3v4" />
    </svg>
  ) : k === "play" ? (
    <svg viewBox="0 0 24 24" aria-hidden>
      <path fill="currentColor" d="M8 5.5v13l10.5-6.5z" />
    </svg>
  ) : (
    <svg
      viewBox="0 0 24 24"
      aria-hidden
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M7 17L17 7M9 7h8v8" />
    </svg>
  );

function jumpTo(e: any, href: string) {
  try {
    const m = String(href || "").match(/^\/?#([\w-]+)$/);
    if (!m) return;
    const el = document.getElementById(m[1]);
    if (el) {
      e.preventDefault();
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      try {
        history.replaceState(null, "", "#" + m[1]);
      } catch (x) {}
    } else if (href.startsWith("#")) {
      e.preventDefault();
      window.location.href = "/" + href;
    }
  } catch (x) {}
}

const Btn = ({
  href,
  label,
  kind = "solid",
  arrow = true,
  style,
  className,
  onClick,
  ariaLabel,
  cur,
  icon,
}: {
  href: string;
  label: string;
  kind?: "solid" | "ghost" | "quiet";
  arrow?: boolean;
  style?: CSSProperties;
  className?: string;
  onClick?: any;
  ariaLabel?: string;
  cur?: string;
  icon?: string;
}) => (
  <a
    className={`rw-btn rw-${kind}${arrow ? "" : " rw-noarr"}${className ? " " + className : ""}`}
    data-mag
    data-cur={cur || "go"}
    href={href}
    target={/^https?:\/\//.test(href || "") ? "_blank" : undefined}
    rel={/^https?:\/\//.test(href || "") ? "noopener" : undefined}
    onClick={onClick || ((e: any) => jumpTo(e, href))}
    aria-label={ariaLabel}
    style={style}
  >
    <span className="rw-face">
      <span className="rw-fill" aria-hidden />
      <span className="rw-lbl">
        <span className="rw-roll">
          <span className="rw-l1">{label}</span>
          <span className="rw-l2" aria-hidden>
            {label}
          </span>
        </span>
      </span>
      {arrow && (
        <span className="rw-arr" aria-hidden>
          <span className="rw-a1">
            <Glyph k={icon} />
          </span>
          <span className="rw-a2">
            <Glyph k={icon} />
          </span>
        </span>
      )}
    </span>
    <span className="rw-ping" aria-hidden>
      <i className="rw-ping-r" />
      <b>
        <span>1</span>
        <span>+1</span>
      </b>
    </span>
  </a>
);

function useMagnet(root: React.RefObject<HTMLElement | null>, live: boolean) {
  useEffect(() => {
    if (
      !live ||
      !root.current ||
      !window.matchMedia("(hover:hover) and (pointer:fine)").matches
    )
      return;
    const r = root.current;
    const btns = () => Array.from(r.querySelectorAll<HTMLElement>("[data-mag]"));
    const mv = (e: PointerEvent) => {
      for (const b of btns()) {
        const rc = b.getBoundingClientRect();
        const dx = e.clientX - (rc.left + rc.width / 2),
          dy = e.clientY - (rc.top + rc.height / 2);
        const d = Math.hypot(dx, dy);
        const pull = d < 150 ? (1 - d / 150) * 8 : 0;
        b.style.setProperty("--mx", `${(dx / (d || 1)) * pull}px`);
        b.style.setProperty("--my", `${(dy / (d || 1)) * pull}px`);
      }
    };
    const lv = () => {
      for (const b of btns()) {
        b.style.setProperty("--mx", "0px");
        b.style.setProperty("--my", "0px");
      }
    };
    r.addEventListener("pointermove", mv as any);
    r.addEventListener("pointerleave", lv);
    return () => {
      r.removeEventListener("pointermove", mv as any);
      r.removeEventListener("pointerleave", lv);
    };
  }, [live, root]);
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

const plainOf = (s: string) =>
  String(s || "")
    .replace(/\*/g, "")
    .replace(/\s*\|\s*/g, " ")
    .replace(/\s+/g, " ")
    .trim();

const rise = (on: boolean, d = 0, y = 22): CSSProperties => ({
  opacity: on ? 1 : 0,
  translate: on ? "0 0" : `0 ${y}px`,
  transition: `opacity .9s ease ${d}ms, translate 1s cubic-bezier(.2,.8,.2,1) ${d}ms`,
});

// Logo Mark (REACH / KODE custom mark)
const Mark = ({ s = 30 }: { s?: number }) => (
  <svg width={s} height={s} viewBox="0 0 32 32" aria-hidden className="rwh-mark">
    <circle cx="16" cy="16" r="15" fill="var(--rw-brass)" />
    <circle cx="16" cy="16" r="3.4" fill="var(--rw-ink)" />
    <path
      d="M10.2 21.8a8.2 8.2 0 0 1 0-11.6M21.8 10.2a8.2 8.2 0 0 1 0 11.6"
      fill="none"
      stroke="var(--rw-ink)"
      strokeWidth="2.4"
      strokeLinecap="round"
    />
  </svg>
);

// Rolling odometer digit columns
const Roll = ({ text, className }: { text: string; className?: string }) => {
  const a = String(text).split("");
  const pv = useRef(a);
  const prev = pv.current;
  useEffect(() => {
    pv.current = a;
  });
  const off = prev.length - a.length;
  return (
    <span className={`rwh-roll${className ? " " + className : ""}`} aria-label={text}>
      {a.map((ch, i) => {
        const p = prev[i + off];
        const n = Math.max(
          1,
          /\d/.test(p || "") && /\d/.test(ch) ? Math.abs(+ch - +p) : 1
        );
        return /\d/.test(ch) ? (
          <span key={a.length - i} className="rwh-rd" aria-hidden>
            <span
              style={{
                transform: `translateY(${-Number(ch) * 10}%)`,
                transitionTimingFunction: `steps(${n}, end)`,
                transitionDuration: `${Math.min(0.6, 0.07 * n + 0.08)}s`,
              }}
            >
              {"0123456789".split("").map((d) => (
                <i key={d}>{d}</i>
              ))}
            </span>
          </span>
        ) : (
          <span key={a.length - i} aria-hidden>
            {ch}
          </span>
        );
      })}
    </span>
  );
};

type Chip = { id: number; x: number; y: number; k: number; up: boolean };

const bigUrl = (u: string, w: number) => {
  const b = String(u || "").split("?")[0];
  if (/framerusercontent\.com\/images\//.test(b))
    return `${b}?scale-down-to=${w > 1200 ? 2048 : 1024}`;
  return b;
};

// WebGL shaders for the crowd pulse & reach signal
const VS = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";
const FS = `precision mediump float;
uniform sampler2D uTex;uniform vec2 uView;uniform float uImg;uniform float uZoom;uniform vec2 uFoc;uniform float uTime;uniform vec3 uLime;uniform vec4 uP[8];uniform vec3 uPtr;uniform float uDiag;uniform float uDim;
vec2 cover(vec2 s){float ra=uView.x/uView.y;vec2 uv=s;if(ra>uImg){uv.y=(s.y-.5)*uImg/ra+.5;}else{uv.x=(s.x-.5)*ra/uImg+.5;}return (uv-.5)/uZoom+.5+uFoc;}
void main(){vec2 fc=vec2(gl_FragCoord.x,uView.y-gl_FragCoord.y);vec2 s=fc/uView;vec3 col=texture2D(uTex,clamp(cover(s),.001,.999)).rgb;
float l=dot(col,vec3(.299,.587,.114));vec3 grey=mix(vec3(l)*vec3(.9,.94,1.),vec3(.03,.035,.045),uDim);
float reach=0.;float rim=0.;
for(int i=0;i<8;i++){vec4 P=uP[i];if(P.w<=0.)continue;float age=uTime-P.z;if(age<0.)continue;float R=age*uDiag*(.2+.07*P.w);float d=distance(fc,P.xy);float life=2.4+2.6*P.w;float fade=1.-smoothstep(life*.4,life,age);float band=uDiag*(.008+.006*P.w);
rim+=exp(-pow((d-R)/band,2.))*(1.-smoothstep(0.,life*.75,age));reach=max(reach,(1.-smoothstep(R-band*5.,R+band,d))*fade);}
float sp=(1.-smoothstep(uDiag*.035,uDiag*.12,distance(fc,uPtr.xy)))*uPtr.z;reach=max(reach,sp*.85);
vec3 c=mix(grey,col*mix(1.,.86,uDim),reach);c=mix(c,uLime,clamp(rim,0.,1.)*.62);
float vg=smoothstep(.45,1.,s.y)*.55+(1.-smoothstep(0.,.2,s.y))*.28;c*=1.-vg;
gl_FragColor=vec4(c,1.);}`;

const PHOTO_FALLBACK = "/assets/media/crowd-reach.webp";
const PHOTO_REMOTE = "https://framerusercontent.com/images/0OweuTthx3Dz38pzze75lZw78M.webp";
const IMG_AR = 2400 / 1340;

// People spots in normalized 0..1 image coordinates
const SPOTS: [number, number][] = [
  [0.31, 0.12],
  [0.275, 0.21],
  [0.41, 0.17],
  [0.47, 0.29],
  [0.54, 0.3],
  [0.62, 0.27],
  [0.75, 0.18],
  [0.905, 0.08],
  [0.935, 0.19],
  [0.295, 0.37],
  [0.255, 0.39],
  [0.465, 0.39],
  [0.625, 0.39],
  [0.72, 0.47],
  [0.805, 0.43],
  [0.93, 0.4],
  [0.07, 0.58],
  [0.235, 0.53],
  [0.56, 0.56],
  [0.95, 0.55],
  [0.315, 0.65],
  [0.535, 0.71],
  [0.61, 0.73],
  [0.705, 0.75],
  [0.89, 0.74],
  [0.185, 0.7],
  [0.35, 0.8],
  [0.455, 0.91],
  [0.635, 0.94],
  [0.095, 0.87],
  [0.94, 0.89],
  [0.4, 0.87],
];

export interface RwHeroProps {
  heading?: string;
  subCopy?: string;
  eyebrow?: string;
  primary?: string;
  primaryLink?: string;
  secondary?: string;
  secondaryLink?: string;
  chips?: string;
  services?: string;
  counterLabel?: string;
  counterStart?: number;
  hint?: string;
  showNav?: boolean;
  navLinks?: string;
  navCta?: string;
  style?: CSSProperties;
}

export default function RwHero({
  heading = "Get seen by|the *right crowd.*",
  subCopy = "KODE Productions is a creative production and marketing agency. We run resort storytelling, cinematic films, and direct performance funnels that bring high-value guests straight to your door.",
  eyebrow = "Check availability",
  primary = "Book a strategy call",
  primaryLink = "/contact",
  secondary = "Explore Selected Work",
  secondaryLink = "/#case-studies",
  chips = "❤|1.4M views on Amber reel;+|120 new direct bookings;★|New 5-star resort review;#1|“luxury resort wayanad”;●|₹48k direct booking today;↗|CTR up to 5.2%;✓|Villa reserved · Wayanad;◎|+4,200 profile visits;▶|82k video reel views;$|ROAS 6.8× direct funnel",
  services = "Resort Production, Cinematic 4K Films, Direct Booking Funnels, Hospitality Branding, Paid Ads",
  counterLabel = "Guests reached for clients this month",
  counterStart = 1482900,
  hint = "Move to reach · click to launch a campaign",
  showNav = true,
  navLinks = "Home:/, About:/about, Services:/services, Projects:/projects, Contact:/contact",
  navCta = "Book a call",
  style,
}: RwHeroProps) {
  const c = DEF;
  useFonts();
  const live = useLive();
  const rm = useReduced();
  const root = useRef<HTMLElement>(null);
  const cv = useRef<HTMLCanvasElement>(null);
  const curEl = useRef<HTMLDivElement>(null);
  const copyEl = useRef<HTMLDivElement>(null);
  const { w, vh } = useSize(root);

  const [inn0, setIn] = useState(true);
  useEffect(() => {
    if (!live) return;
    setIn(true);
  }, [live]);
  const inn = inn0 || rm;

  useMagnet(root, live);

  const phone = w < 640;
  const tab = w >= 640 && w < 1024;

  const CH = String(chips)
    .split(";")
    .map((x) => x.trim())
    .filter(Boolean)
    .map((x) => {
      const i = x.indexOf("|");
      return i < 0
        ? { i: "●", t: x }
        : { i: x.slice(0, i).trim(), t: x.slice(i + 1).trim() };
    });

  const SV = String(services)
    .split(",")
    .map((x) => x.trim())
    .filter(Boolean);

  const [reach, setReach] = useState(counterStart);
  const [chipList, setChips] = useState<Chip[]>([]);
  const cid = useRef(0);
  const acc = useRef(0);

  useEffect(() => {
    if (!live) return;
    const id = window.setInterval(() => {
      if (acc.current > 0) {
        const v = acc.current;
        acc.current = 0;
        setReach((x) => x + v);
      }
    }, 1400);
    return () => window.clearInterval(id);
  }, [live]);

  const [gl, setGl] = useState(false);
  const [hasCur, setHasCur] = useState(false);

  // WebGL Signal Engine
  useEffect(() => {
    if (!live || !root.current || !cv.current) return;
    const r = root.current;
    const canvas = cv.current;

    const g0 = canvas.getContext("webgl", {
      antialias: false,
      alpha: false,
      premultipliedAlpha: false,
      preserveDrawingBuffer: false,
    }) as WebGLRenderingContext | null;

    if (!g0) return;
    const g: WebGLRenderingContext = g0;

    const sh = (t: number, s: string) => {
      const o = g.createShader(t)!;
      g.shaderSource(o, s);
      g.compileShader(o);
      return o;
    };

    const pr = g.createProgram()!;
    g.attachShader(pr, sh(g.VERTEX_SHADER, VS));
    g.attachShader(pr, sh(g.FRAGMENT_SHADER, FS));
    g.linkProgram(pr);
    if (!g.getProgramParameter(pr, g.LINK_STATUS)) return;
    g.useProgram(pr);

    const buf = g.createBuffer();
    g.bindBuffer(g.ARRAY_BUFFER, buf);
    g.bufferData(
      g.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      g.STATIC_DRAW
    );
    const loc = g.getAttribLocation(pr, "p");
    g.enableVertexAttribArray(loc);
    g.vertexAttribPointer(loc, 2, g.FLOAT, false, 0, 0);

    const U = (n: string) => g.getUniformLocation(pr, n);
    const uView = U("uView"),
      uImg = U("uImg"),
      uZoom = U("uZoom"),
      uFoc = U("uFoc"),
      uTime = U("uTime"),
      uLime = U("uLime"),
      uP = U("uP"),
      uPtr = U("uPtr"),
      uDiag = U("uDiag"),
      uDim = U("uDim");

    const lime = cssRgb(r, c.brass, "140,95,248")
      .split(",")
      .map((v) => Number(v) / 255);
    g.uniform3f(uLime, lime[0], lime[1], lime[2]);

    const tex = g.createTexture();
    let imgAr = IMG_AR;
    let texOk = false;

    const im = new Image();
    im.crossOrigin = "anonymous";
    im.decoding = "async";
    im.onload = () => {
      try {
        g.bindTexture(g.TEXTURE_2D, tex);
        g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR);
        g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MAG_FILTER, g.LINEAR);
        g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE);
        g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE);
        g.texImage2D(g.TEXTURE_2D, 0, g.RGB, g.RGB, g.UNSIGNED_BYTE, im);
        imgAr = im.naturalWidth / im.naturalHeight;
        texOk = true;
        setGl(true);
      } catch (e) {}
    };
    im.onerror = () => {
      // Fallback to local image
      im.src = PHOTO_FALLBACK;
    };
    im.src = PHOTO_FALLBACK;

    let W = 1,
      H = 1,
      dpr = 1,
      diag = 1,
      vis = true,
      t0 = performance.now(),
      raf = 0,
      zoom = rm ? 1 : 1.12,
      sy = 0;

    const size = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.6);
      const a = r.getBoundingClientRect();
      W = Math.max(1, a.width);
      H = Math.max(1, a.height);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      g.viewport(0, 0, canvas.width, canvas.height);
      diag = Math.hypot(W, H);
    };
    size();
    const ro = new ResizeObserver(size);
    ro.observe(r);

    const P: number[][] = [];
    const now = () => (performance.now() - t0) / 1000;
    const emit = (x: number, y: number, s: number) => {
      P.push([x, y, now(), s]);
      if (P.length > 8) P.shift();
      acc.current += Math.round(s * (120 + Math.random() * 380));
    };

    const cool = SPOTS.map(() => -99);
    const spotXY = (hx: number, hy: number, fx: number, fy: number) => {
      const ra = W / H;
      let ux = (hx - fx - 0.5) * zoom + 0.5,
        uy = (hy - fy - 0.5) * zoom + 0.5;
      if (ra > imgAr) uy = ((uy - 0.5) * ra) / imgAr + 0.5;
      else ux = ((ux - 0.5) * imgAr) / ra + 0.5;
      return [ux * W, uy * H];
    };

    let k = Math.floor(Math.random() * 10);
    const reachSpots = (tn: number) => {
      const fx = 0,
        fy = 0;
      const cr = copyEl.current?.getBoundingClientRect();
      const rr = r.getBoundingClientRect();

      for (const p of P) {
        const age = tn - p[2];
        if (age < 0) continue;
        const R = age * diag * (0.2 + 0.07 * p[3]);
        if (R > diag) continue;

        SPOTS.forEach(([hx, hy], i) => {
          if (tn - cool[i] < 7) return;
          const [sx, sy2] = spotXY(hx, hy, fx, fy);
          if (sx < 90 || sx > W - 110 || sy2 < 190 || sy2 > H - 190) return;
          if (
            cr &&
            sx + rr.left > cr.left - 40 &&
            sx + rr.left < cr.right + 40 &&
            sy2 + rr.top > cr.top - 30 &&
            sy2 + rr.top < cr.bottom + 20
          )
            return;
          const d = Math.hypot(sx - p[0], sy2 - p[1]);
          if (Math.abs(d - R) > 14) return;
          cool[i] = tn;
          const id = ++cid.current;
          const kk = k++ % Math.max(1, CH.length);
          setChips((l) => [
            ...l.filter((x) => x.up).slice(-3),
            {
              id,
              x: Math.round(sx),
              y: Math.round(sy2),
              k: kk,
              up: true,
            },
          ]);
          acc.current += 40 + Math.round(Math.random() * 260);
          window.setTimeout(
            () =>
              setChips((l) =>
                l.map((x) => (x.id === id ? { ...x, up: false } : x))
              ),
            2600
          );
          window.setTimeout(
            () => setChips((l) => l.filter((x) => x.id !== id)),
            3200
          );
        });
      }
    };

    const fine = window.matchMedia("(hover:hover) and (pointer:fine)").matches;
    let px = W / 2,
      py = H * 0.55,
      tx = px,
      ty = py,
      on = 0,
      onT = 0,
      lastMove = -99,
      lastEmit = -99;

    const mv = (e: PointerEvent) => {
      const a = r.getBoundingClientRect();
      tx = e.clientX - a.left;
      ty = e.clientY - a.top;
      onT = 1;
      lastMove = now();
    };
    const lv = () => {
      onT = 0;
    };
    const dn = (e: PointerEvent) => {
      const t = e.target as HTMLElement;
      if (t.closest?.("a,button,input,nav")) return;
      const a = r.getBoundingClientRect();
      const x = e.clientX - a.left,
        y = e.clientY - a.top;
      if (!fine) {
        tx = px = x;
        ty = py = y;
        lastMove = now();
      }
      emit(x, y, 1.6);
      lastEmit = now();
    };

    if (fine) {
      r.addEventListener("pointermove", mv as any);
      r.addEventListener("pointerleave", lv);
    }
    r.addEventListener("pointerdown", dn as any);

    const io = new IntersectionObserver((es) => {
      vis = es[0].isIntersecting;
      if (vis && !raf) raf = requestAnimationFrame(frame);
    });
    io.observe(r);

    const PU = new Float32Array(32);
    const intro = rm ? 0 : 1.6;

    function frame() {
      raf = 0;
      if (!vis || document.hidden) return;
      const tn = now();
      const a = r.getBoundingClientRect();
      sy = clamp01(-a.top / (a.height || 1));
      zoom = rm
        ? 1 + sy * 0.08
        : 1 + 0.12 * Math.pow(1 - clamp01(tn / 2.2), 3) + sy * 0.08;
      const idle = !fine || tn - lastMove > 2.6 || onT === 0;
      if (idle) {
        const q = tn * 0.23;
        tx = W * (0.5 + 0.34 * Math.sin(q * 1.3));
        ty = H * (0.5 + 0.28 * Math.sin(q * 0.9 + 1.2));
      }
      px += (tx - px) * (idle ? 0.03 : 0.16);
      py += (ty - py) * (idle ? 0.03 : 0.16);
      on += ((fine && !idle ? 1 : 0) - on) * 0.08;

      if (!rm && tn > intro) {
        if (tn - lastEmit > (idle ? 1.9 : 1.35)) {
          emit(px, py, idle ? 0.7 : 0.9);
          lastEmit = tn;
        }
      }
      if (tn > intro - 0.2 && P.length === 0 && !rm) {
        emit(W / 2, H * 0.55, 1.4);
        lastEmit = tn;
      }
      for (let i = 0; i < 8; i++) {
        const p = P[i];
        PU[i * 4] = p ? p[0] * dpr : 0;
        PU[i * 4 + 1] = p ? p[1] * dpr : 0;
        PU[i * 4 + 2] = p ? p[2] : 0;
        PU[i * 4 + 3] = p ? p[3] : 0;
      }
      if (texOk) {
        g.uniform2f(uView, canvas.width, canvas.height);
        g.uniform1f(uImg, imgAr);
        g.uniform1f(uZoom, zoom);
        g.uniform2f(uFoc, 0, 0);
        g.uniform1f(uTime, tn);
        g.uniform4fv(uP, PU);
        g.uniform3f(uPtr, px * dpr, py * dpr, on);
        g.uniform1f(uDiag, diag * dpr);
        g.uniform1f(uDim, 0.42);
        g.drawArrays(g.TRIANGLE_STRIP, 0, 4);
      }
      reachSpots(tn);
      r.style.setProperty("--sy", sy.toFixed(4));
      raf = requestAnimationFrame(frame);
    }

    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      r.removeEventListener("pointermove", mv as any);
      r.removeEventListener("pointerleave", lv);
      r.removeEventListener("pointerdown", dn as any);
      try {
        g.getExtension("WEBGL_lose_context")?.loseContext();
      } catch (e) {}
    };
  }, [live, rm, chips, c.brass]);

  // Custom Cursor
  useEffect(() => {
    if (
      !live ||
      phone ||
      !root.current ||
      !window.matchMedia("(hover:hover) and (pointer:fine)").matches
    )
      return;
    const r = root.current;
    setHasCur(true);
    let x = -99,
      y = -99,
      ax = -99,
      ay = -99,
      mode = "",
      on = false;

    const set = (m: string) => {
      if (m !== mode) {
        mode = m;
        if (curEl.current) curEl.current.dataset.m = m;
      }
    };
    const mv = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      on = true;
      const tg = e.target as HTMLElement;
      set(
        tg.closest?.(".rw-btn, nav a, .rwh-tags a")
          ? "btn"
          : tg.closest?.(".rwh-copy h1, .rwh-copy p")
          ? "dot"
          : "reach"
      );
    };
    const lv = () => {
      on = false;
      set("out");
    };
    const dn = () => {
      const cu = curEl.current;
      if (!cu || mode === "btn") return;
      cu.classList.remove("is-ping");
      void cu.offsetWidth;
      cu.classList.add("is-ping");
    };

    r.addEventListener("pointermove", mv as any);
    r.addEventListener("pointerleave", lv);
    r.addEventListener("pointerdown", dn);

    const off = onTick(() => {
      const cu = curEl.current;
      if (!cu || (!on && ax < -50)) return;
      ax += (x - ax) * 0.28;
      ay += (y - ay) * 0.28;
      cu.style.transform = `translate3d(${ax.toFixed(1)}px,${ay.toFixed(1)}px,0)`;
    });

    return () => {
      off();
      r.removeEventListener("pointermove", mv as any);
      r.removeEventListener("pointerleave", lv);
      r.removeEventListener("pointerdown", dn);
    };
  }, [live, phone]);

  const H = phone ? 0 : Math.round(Math.min(Math.max(vh, 720), 1080));
  const links = String(navLinks)
    .split(",")
    .map((x) => x.trim())
    .filter(Boolean)
    .map((x) => {
      const i = x.indexOf(":");
      return {
        l: i < 0 ? x : x.slice(0, i).trim(),
        h: i < 0 ? "/" : x.slice(i + 1).trim(),
      };
    });

  const stillChips: Chip[] = [
    { id: -1, x: 0, y: 0, k: 0, up: true },
    { id: -2, x: 0, y: 0, k: 2, up: true },
    { id: -3, x: 0, y: 0, k: 3, up: true },
  ];
  const showChips = rm && !gl ? stillChips : chipList;

  return (
    <section
      ref={root as any}
      className={`rw rw-dark rwh${phone ? " is-ph" : tab ? " is-tab" : ""}${
        inn ? " is-in" : ""
      }${gl ? " is-gl" : ""}${hasCur ? " has-cur" : ""}`}
      style={{
        ...cssVars(c),
        fontFamily: "'Funnel Sans', 'Montserrat', system-ui, sans-serif",
        ["--hh" as any]: H ? `${H}px` : "auto",
        ...(style || {}),
      }}
    >
      <div className="rwh-bg" aria-hidden>
        <img
          className="rwh-img"
          src={PHOTO_FALLBACK}
          sizes="100vw"
          alt=""
          loading="eager"
          decoding="async"
          fetchPriority="high"
        />
        <canvas ref={cv} className="rwh-cv" />
        {rm && !gl && <i className="rwh-stillring" />}
        <i className="rwh-shade" />
      </div>

      <div className="rwh-chips" aria-hidden>
        {showChips.map((ch) => {
          const it = CH[ch.k % Math.max(1, CH.length)] || {
            i: "●",
            t: "",
          };
          return (
            <span
              key={ch.id}
              className={`rwh-chip${ch.up ? " is-up" : ""}`}
              style={
                ch.id < 0 ? undefined : { left: ch.x, top: ch.y }
              }
              data-s={ch.id < 0 ? String(-ch.id) : undefined}
            >
              <i className="rwh-chip-p" />
              <b
                className="rwh-chip-i"
                style={{ fontFamily: "'Funnel Display', 'Magnetik', sans-serif" }}
              >
                {it.i}
              </b>
              <span style={{ fontFamily: "'Geist Mono', monospace" }}>
                {it.t}
              </span>
            </span>
          );
        })}
      </div>

      {showNav && (
        <nav className="rwh-nav" aria-label="Main" style={rise(inn, 60, -10)}>
          <a className="rwh-logo" href="/" aria-label="KODE Productions home">
            <Mark />
            <span
              style={{
                fontFamily: "'Funnel Display', 'Magnetik', sans-serif",
                letterSpacing: "-0.03em",
                fontWeight: 800,
              }}
            >
              KODE PRODUCTIONS
            </span>
          </a>
          <ul className="rwh-links">
            {links.map((l, i) => (
              <li key={i}>
                <a href={l.h}>{l.l}</a>
              </li>
            ))}
          </ul>
          <Btn
            href="/contact"
            label={navCta}
            kind="quiet"
            className="rwh-navcta"
            icon="cal"
          />
        </nav>
      )}

      {!phone && hint && (
        <p
          className="rwh-hint"
          style={{
            fontFamily: "'Geist Mono', monospace",
            ...rise(inn, 900, 8),
          }}
        >
          <i className="rwh-hint-r" aria-hidden />
          {hint}
        </p>
      )}

      <div className="rwh-in">
        <div ref={copyEl} className="rwh-copy">
          {eyebrow && (
            <a
              href={primaryLink}
              className="rwh-ann hover:bg-white/10 transition-colors"
              style={{
                fontFamily: "'Geist Mono', monospace",
                color: "#ffffff",
                textDecoration: "none",
                ...rise(inn, 180, 12),
              }}
            >
              <i className="rw-port" aria-hidden />
              <span>{eyebrow}</span>
              <span aria-hidden style={{ opacity: 0.75 }}>→</span>
            </a>
          )}

          <h1
            className="rwh-h1"
            style={{ fontFamily: "'Funnel Display', 'Magnetik', sans-serif" }}
            aria-label={plainOf(heading)}
          >
            {String(heading)
              .split("|")
              .map((line, li) => {
                let k = li * 4;
                return (
                  <span key={li} className="rwh-line" aria-hidden>
                    {splitWords(line)
                      .map((wd, i) => (
                        <span key={i} className="rwh-w">
                          <span
                            className={`rwh-wi${wd.acc ? " is-acc" : ""}`}
                            style={{
                              transitionDelay: `${260 + k++ * 70}ms`,
                            }}
                          >
                            {wd.t}
                            {wd.tail}
                          </span>
                        </span>
                      ))
                      .reduce(
                        (acc: any[], el, i) => (i ? [...acc, " ", el] : [el]),
                        []
                      )}
                  </span>
                );
              })}
          </h1>

          {subCopy && (
            <p className="rwh-sub" style={rise(inn, 640, 16)}>
              {subCopy}
            </p>
          )}

          <div className="rwh-btns" style={rise(inn, 760, 16)}>
            <Btn href={primaryLink} label={primary} kind="solid" icon="cal" />
            <Btn
              href={secondaryLink}
              label={secondary}
              kind="ghost"
            />
          </div>
        </div>
      </div>

      <div className="rwh-strip" style={rise(inn, 900, 14)}>
        <div className="rwh-count">
          <p
            className="rwh-count-l"
            style={{ fontFamily: "'Geist Mono', monospace" }}
          >
            <i className="rwh-live" aria-hidden />
            {counterLabel}
          </p>
          <p
            className="rwh-count-n"
            style={{ fontFamily: "'Funnel Display', 'Magnetik', sans-serif" }}
          >
            <Roll text={reach.toLocaleString("en-US")} />
          </p>
        </div>

        <ul className="rwh-tags" style={{ fontFamily: "'Geist Mono', monospace" }}>
          {SV.map((s, i) => (
            <li key={i}>
              <span>{String(i + 1).padStart(2, "0")}</span>
              {s}
            </li>
          ))}
        </ul>

        <p
          className="rwh-proof"
          style={{ fontFamily: "'Geist Mono', monospace" }}
        >
          <span className="rwh-stars" aria-hidden>
            ★★★★★
          </span>
          <span>
            <b>4.9</b> · 140+ client reviews
          </span>
          <span className="rwh-dim">40+ resorts & brands grown</span>
        </p>
      </div>

      {hasCur && (
        <div ref={curEl} className="rwh-cur" data-m="out" aria-hidden>
          <i className="rwh-cur-r">
            <b style={{ fontFamily: "'Geist Mono', monospace" }}>Reach</b>
          </i>
          <i className="rwh-cur-d" />
        </div>
      )}
    </section>
  );
}

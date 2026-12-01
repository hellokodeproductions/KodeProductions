"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";

declare global {
  interface Window {
    __ltLenis?: {
      scrollTo: (
        target: number | string | HTMLElement,
        opts?: { offset?: number; immediate?: boolean; force?: boolean }
      ) => void;
    };
  }
}

function getRouteLabel(path: string): string {
  const clean = path.split("?")[0].split("#")[0].replace(/\/+$/, "") || "/";
  if (clean === "/") return "HOME";
  if (clean.startsWith("/about")) return "ABOUT STUDIO";
  if (clean.startsWith("/services/")) return "SERVICE DETAIL";
  if (clean.startsWith("/services")) return "SERVICES";
  if (clean.startsWith("/projects/")) return "CASE STUDY";
  if (clean.startsWith("/projects")) return "PROJECTS";
  if (clean.startsWith("/contact")) return "CONTACT DESK";
  if (clean.startsWith("/team/")) return "CREATIVE LEAD";
  if (clean.startsWith("/pricing")) return "PRICING";
  if (clean.startsWith("/privacy")) return "PRIVACY POLICY";
  if (clean.startsWith("/terms")) return "TERMS OF SERVICE";
  if (clean.startsWith("/cookies")) return "COOKIE POLICY";
  if (clean.startsWith("/blog")) return "JOURNAL";
  return clean.replace(/^\//, "").toUpperCase();
}

function isScrollableAncestor(el: HTMLElement | null): boolean {
  let node = el;
  while (node && node !== document.body && node !== document.documentElement) {
    const cs = window.getComputedStyle(node);
    const overflowY = cs.overflowY;
    if (
      (overflowY === "auto" || overflowY === "scroll") &&
      node.scrollHeight > node.clientHeight + 2
    ) {
      return true;
    }
    node = node.parentElement;
  }
  return false;
}

export default function SiteMotionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();

  const [curtainPhase, setCurtainPhase] = useState<
    "idle" | "entering" | "holding" | "exiting"
  >("idle");
  const [targetRoute, setTargetRoute] = useState("HOME");
  const [typedChars, setTypedChars] = useState(0);

  const progressBarRef = useRef<HTMLDivElement>(null);
  const navTimerRef = useRef<number | null>(null);
  const exitTimerRef = useRef<number | null>(null);
  const resetTimerRef = useRef<number | null>(null);
  const prevPathRef = useRef<string>(pathname);
  const revealedSetRef = useRef<WeakSet<Element>>(new WeakSet());

  // 1. Global kinetic heading & scroll-reveal observer ("get type" + section card glide)
  function runKineticReveal() {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const elements = Array.from(
      document.querySelectorAll<HTMLElement>(
        "section h1, section h2, section h3, section article, main aside, main form, main fieldset, .rwco-card, .rwlg-card"
      )
    ).filter((el) => !el.closest("header") && !el.closest('[role="dialog"]'));

    const io = new IntersectionObserver(
      (entries) => {
        let waveIdx = 0;
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target as HTMLElement;
          io.unobserve(el);

          if (revealedSetRef.current.has(el)) return;
          revealedSetRef.current.add(el);

          // Skip headings that already animate individual .rw-hd-i masked spans
          if (el.querySelector(".rw-hd-i")) return;

          const isHeading =
            el.tagName === "H1" ||
            el.tagName === "H2" ||
            el.tagName === "H3";
          const delay = Math.min(waveIdx * 60, 260);
          waveIdx++;

          try {
            if (isHeading) {
              el.animate(
                [
                  {
                    opacity: 0.12,
                    transform: "translate3d(0, 30px, 0) scale(0.985)",
                    clipPath: "inset(0 0 100% 0)",
                    filter: "blur(3px)",
                  },
                  {
                    opacity: 1,
                    transform: "translate3d(0, 0, 0) scale(1)",
                    clipPath: "inset(-12% -6% -24% -6%)",
                    filter: "blur(0px)",
                  },
                ],
                {
                  duration: 680,
                  delay,
                  easing: "cubic-bezier(0.2, 0.85, 0.15, 1)",
                  fill: "backwards",
                }
              );
            } else {
              el.animate(
                [
                  {
                    opacity: 0.2,
                    transform: "translate3d(0, 24px, 0) scale(0.985)",
                  },
                  {
                    opacity: 1,
                    transform: "translate3d(0, 0, 0) scale(1)",
                  },
                ],
                {
                  duration: 580,
                  delay,
                  easing: "cubic-bezier(0.22, 1, 0.36, 1)",
                  fill: "backwards",
                }
              );
            }
          } catch {
            // Fallback silently if WAAPI is unavailable
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -20px 0px" }
    );

    elements.forEach((el) => {
      if (!revealedSetRef.current.has(el)) {
        io.observe(el);
      }
    });

    return () => io.disconnect();
  }

  useEffect(() => {
    const cleanup = runKineticReveal();
    return () => {
      if (cleanup) cleanup();
    };
  }, [pathname]);

  // 2. Smooth inertia wheel scrolling + live scroll progress bar + __ltLenis helper
  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let currentY = window.scrollY;
    let targetY = window.scrollY;
    let lastSetY = window.scrollY;
    let rafId = 0;
    let isAnimating = false;

    const updateProgressBar = () => {
      if (!progressBarRef.current) return;
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      progressBarRef.current.style.transform = `scaleX(${ratio.toFixed(4)})`;
    };

    const tickScroll = () => {
      const diff = targetY - currentY;
      if (Math.abs(diff) < 0.6) {
        currentY = targetY;
        lastSetY = Math.round(currentY);
        window.scrollTo(0, lastSetY);
        updateProgressBar();
        isAnimating = false;
        return;
      }
      currentY += diff * 0.14;
      lastSetY = Math.round(currentY);
      window.scrollTo(0, lastSetY);
      updateProgressBar();
      rafId = window.requestAnimationFrame(tickScroll);
    };

    const startTick = () => {
      if (!isAnimating) {
        isAnimating = true;
        rafId = window.requestAnimationFrame(tickScroll);
      }
    };

    const onWheel = (e: WheelEvent) => {
      if (reducedMotion) return;
      if (e.ctrlKey || e.metaKey || e.shiftKey) return;
      if (document.body.style.overflow === "hidden") return;
      if (isScrollableAncestor(e.target as HTMLElement | null)) return;

      const maxScroll = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight
      );
      if (maxScroll <= 0) return;

      e.preventDefault();
      if (!isAnimating) {
        currentY = window.scrollY;
        targetY = window.scrollY;
        lastSetY = window.scrollY;
      }

      const delta =
        e.deltaMode === 1
          ? e.deltaY * 36
          : e.deltaMode === 2
          ? e.deltaY * window.innerHeight
          : e.deltaY;

      targetY = Math.min(maxScroll, Math.max(0, targetY + delta));
      startTick();
    };

    const onNativeScroll = () => {
      updateProgressBar();
      if (!isAnimating) {
        currentY = window.scrollY;
        targetY = window.scrollY;
        lastSetY = window.scrollY;
      } else if (Math.abs(window.scrollY - lastSetY) > 6) {
        // External scroll (scrollbar drag, keyboard PageDown, or test harness window.scrollTo)
        currentY = window.scrollY;
        targetY = window.scrollY;
        lastSetY = window.scrollY;
        window.cancelAnimationFrame(rafId);
        isAnimating = false;
      }
    };

    window.__ltLenis = {
      scrollTo: (target, opts) => {
        const offset = opts?.offset ?? -96;
        let dest = 0;
        if (typeof target === "number") {
          dest = target;
        } else {
          const el =
            typeof target === "string"
              ? document.querySelector<HTMLElement>(target)
              : target;
          if (!el) return;
          dest = el.getBoundingClientRect().top + window.scrollY + offset;
        }
        const maxScroll = Math.max(
          0,
          document.documentElement.scrollHeight - window.innerHeight
        );
        dest = Math.min(maxScroll, Math.max(0, dest));

        if (opts?.immediate || reducedMotion) {
          currentY = dest;
          targetY = dest;
          window.cancelAnimationFrame(rafId);
          isAnimating = false;
          window.scrollTo(0, dest);
          updateProgressBar();
          return;
        }

        currentY = window.scrollY;
        targetY = dest;
        startTick();
      },
    };

    const isFine = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;
    if (isFine && !reducedMotion) {
      window.addEventListener("wheel", onWheel, { passive: false });
    }
    window.addEventListener("scroll", onNativeScroll, { passive: true });
    window.addEventListener("resize", updateProgressBar, { passive: true });
    updateProgressBar();

    return () => {
      window.cancelAnimationFrame(rafId);
      if (isFine && !reducedMotion) {
        window.removeEventListener("wheel", onWheel);
      }
      window.removeEventListener("scroll", onNativeScroll);
      window.removeEventListener("resize", updateProgressBar);
    };
  }, [pathname]);

  // 3. Complete curtain sweep-out when route swaps cleanly
  useEffect(() => {
    if (prevPathRef.current === pathname) return;
    prevPathRef.current = pathname;

    revealedSetRef.current = new WeakSet();
    window.scrollTo(0, 0);

    if (exitTimerRef.current) window.clearTimeout(exitTimerRef.current);
    if (resetTimerRef.current) window.clearTimeout(resetTimerRef.current);

    exitTimerRef.current = window.setTimeout(() => {
      setCurtainPhase("exiting");
      runKineticReveal();
      resetTimerRef.current = window.setTimeout(() => {
        setCurtainPhase("idle");
      }, 420);
    }, 150);
  }, [pathname]);

  // 4. Typewriter readout inside transition curtain
  useEffect(() => {
    if (curtainPhase === "idle") {
      setTypedChars(0);
      return;
    }
    const labelText = `LOADING · ${targetRoute}`;
    let count = 0;
    const iv = window.setInterval(() => {
      count++;
      setTypedChars(count);
      if (count >= labelText.length) window.clearInterval(iv);
    }, 16);
    return () => window.clearInterval(iv);
  }, [curtainPhase, targetRoute]);

  // 5. Intercept internal route links & hash anchors site-wide
  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const handleLinkClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

      const anchor = (e.target as HTMLElement | null)?.closest("a");
      if (!anchor) return;

      const rawHref = anchor.getAttribute("href") || "";
      if (!rawHref) return;
      if (anchor.hasAttribute("download")) return;
      if (anchor.getAttribute("target") === "_blank") return;
      if (
        rawHref.startsWith("mailto:") ||
        rawHref.startsWith("tel:") ||
        rawHref.startsWith("http://") ||
        rawHref.startsWith("https://")
      ) {
        return;
      }

      if (rawHref.startsWith("#")) {
        const target = document.getElementById(rawHref.slice(1));
        if (target) {
          e.preventDefault();
          window.__ltLenis?.scrollTo(target, { offset: -96 });
        }
        return;
      }

      if (rawHref.startsWith("/#") && pathname === "/") {
        const hashId = rawHref.slice(2);
        const target = document.getElementById(hashId);
        if (target) {
          e.preventDefault();
          window.__ltLenis?.scrollTo(target, { offset: -96 });
        }
        return;
      }

      const [destPathOnly] = rawHref.split("#");
      const normalizedDest = (destPathOnly || "/").replace(/\/+$/, "") || "/";
      const normalizedCur = (pathname || "/").replace(/\/+$/, "") || "/";
      if (normalizedDest === normalizedCur && !rawHref.includes("?")) {
        return;
      }

      if (reducedMotion) return;

      e.preventDefault();
      if (navTimerRef.current) window.clearTimeout(navTimerRef.current);
      if (exitTimerRef.current) window.clearTimeout(exitTimerRef.current);
      if (resetTimerRef.current) window.clearTimeout(resetTimerRef.current);

      setTargetRoute(getRouteLabel(rawHref));
      setCurtainPhase("entering");

      // Double rAF -> navigate right as shutter closes
      navTimerRef.current = window.setTimeout(() => {
        setCurtainPhase("holding");
        router.push(rawHref);
        exitTimerRef.current = window.setTimeout(() => {
          setCurtainPhase((cur) => (cur === "holding" ? "exiting" : cur));
          resetTimerRef.current = window.setTimeout(() => {
            setCurtainPhase((cur) => (cur === "exiting" ? "idle" : cur));
          }, 420);
        }, 1100);
      }, 260);
    };

    document.addEventListener("click", handleLinkClick, { capture: true });
    return () => {
      document.removeEventListener("click", handleLinkClick, { capture: true });
      if (navTimerRef.current) window.clearTimeout(navTimerRef.current);
    };
  }, [pathname, router]);

  const labelString = `LOADING · ${targetRoute}`;
  const visibleLabel = labelString.slice(0, typedChars || labelString.length);

  const curtainClass =
    curtainPhase === "idle"
      ? "translate-y-full opacity-0 pointer-events-none transition-none"
      : curtainPhase === "exiting"
      ? "-translate-y-full opacity-100 pointer-events-none transition-transform duration-[420ms] ease-[cubic-bezier(0.7,0,0.2,1)]"
      : "translate-y-0 opacity-100 pointer-events-auto transition-transform duration-[260ms] ease-[cubic-bezier(0.7,0,0.2,1)]";

  return (
    <>
      {/* Top KODE Violet Scroll Progress Signal Bar */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 z-[100] h-[2.5px] pointer-events-none bg-transparent"
      >
        <div
          ref={progressBarRef}
          className="h-full w-full origin-left bg-gradient-to-r from-[#703fed] via-[#8c5ff8] to-[#bfaeff] shadow-[0_0_12px_rgba(112,63,237,0.8)]"
          style={{ transform: "scaleX(0)" }}
        />
      </div>

      {/* Global KODE Route Loading & Cinema-Shutter Curtain */}
      <div
        aria-live="polite"
        aria-hidden={curtainPhase === "idle"}
        aria-label={curtainPhase !== "idle" ? `Loading ${targetRoute}` : undefined}
        className={`fixed inset-0 z-[120] bg-[#07070d] text-white flex flex-col items-center justify-center overflow-hidden ${curtainClass}`}
      >
        {/* Ambient radial glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[380px] h-[380px] rounded-full bg-[#703fed]/25 blur-[120px]"
        />

        <div className="relative z-10 flex flex-col items-center gap-5 px-6 text-center">
          <div className="relative flex items-center justify-center w-14 h-14">
            <span className="absolute inset-0 rounded-full border border-[#703fed]/50 animate-ping [animation-duration:1.4s]" />
            <span className="relative w-10 h-10 rounded-2xl bg-[#703fed] flex items-center justify-center shadow-[0_0_28px_rgba(112,63,237,0.85)]">
              <span className="w-3 h-3 rounded-full bg-white animate-pulse" />
            </span>
          </div>

          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/[0.06] border border-white/[0.12] font-mono text-xs uppercase tracking-[0.18em] text-[#bfaeff]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#ff3e88]" />
            <span>{visibleLabel}</span>
            <span className="inline-block w-1.5 h-3.5 bg-[#8c5ff8] animate-pulse" />
          </div>

          <div className="w-56 h-1 rounded-full bg-white/[0.1] overflow-hidden">
            <div
              className={`h-full bg-gradient-to-r from-[#703fed] via-[#8c5ff8] to-[#bfaeff] transition-all duration-300 ${
                curtainPhase === "entering"
                  ? "w-1/2"
                  : curtainPhase === "holding"
                  ? "w-[88%]"
                  : "w-full"
              }`}
            />
          </div>
        </div>
      </div>

      {children}
    </>
  );
}

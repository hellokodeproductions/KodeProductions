"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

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

  // Lightweight top hairline route bar ("navigating" -> "finishing" -> "idle")
  const [navBarState, setNavBarState] = useState<
    "idle" | "navigating" | "finishing"
  >("idle");

  const progressBarRef = useRef<HTMLDivElement>(null);
  const finishTimerRef = useRef<number | null>(null);
  const hideTimerRef = useRef<number | null>(null);
  const prevPathRef = useRef<string>(pathname);
  const revealedSetRef = useRef<WeakSet<Element>>(new WeakSet());

  // 1. Subtle <main> arrival glide + kinetic scroll-triggered heading & block reveals
  function runPageEntranceAndReveals(isRouteChange: boolean) {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    if (isRouteChange) {
      const mainEl = document.querySelector<HTMLElement>("main");
      if (mainEl) {
        try {
          mainEl.animate(
            [
              { opacity: 0.25, transform: "translate3d(0, 14px, 0)" },
              { opacity: 1, transform: "translate3d(0, 0, 0)" },
            ],
            {
              duration: 420,
              easing: "cubic-bezier(0.22, 1, 0.36, 1)",
              fill: "none",
            }
          );
        } catch {
          // Ignore if WAAPI is unavailable
        }
      }
    }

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
          const delay = Math.min(waveIdx * 55, 240);
          waveIdx++;

          try {
            if (isHeading) {
              el.animate(
                [
                  {
                    opacity: 0.12,
                    transform: "translate3d(0, 26px, 0) scale(0.988)",
                    clipPath: "inset(0 0 100% 0)",
                    filter: "blur(2.5px)",
                  },
                  {
                    opacity: 1,
                    transform: "translate3d(0, 0, 0) scale(1)",
                    clipPath: "inset(-12% -6% -24% -6%)",
                    filter: "blur(0px)",
                  },
                ],
                {
                  duration: 620,
                  delay,
                  easing: "cubic-bezier(0.2, 0.85, 0.15, 1)",
                  fill: "backwards",
                }
              );
            } else {
              el.animate(
                [
                  {
                    opacity: 0.22,
                    transform: "translate3d(0, 20px, 0) scale(0.988)",
                  },
                  {
                    opacity: 1,
                    transform: "translate3d(0, 0, 0) scale(1)",
                  },
                ],
                {
                  duration: 540,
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
    const cleanup = runPageEntranceAndReveals(false);
    return () => {
      if (cleanup) cleanup();
    };
  }, [pathname]);

  // 2. Smooth inertia wheel scrolling + top scroll progress signal + __ltLenis helper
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

  // 3. Complete hairline route indicator + smooth arrival motion on route switch
  useEffect(() => {
    if (prevPathRef.current === pathname) return;
    prevPathRef.current = pathname;

    revealedSetRef.current = new WeakSet();
    window.scrollTo(0, 0);

    if (finishTimerRef.current) window.clearTimeout(finishTimerRef.current);
    if (hideTimerRef.current) window.clearTimeout(hideTimerRef.current);

    setNavBarState("finishing");
    runPageEntranceAndReveals(true);

    hideTimerRef.current = window.setTimeout(() => {
      setNavBarState("idle");
    }, 360);
  }, [pathname]);

  // 4. Non-blocking link interception: smooth hash scrolling + lightweight top hairline progress
  useEffect(() => {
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

      // Let Next.js navigate immediately with zero fullscreen curtain blocking —
      // just pulse the thin top progress line cleanly until the route lands.
      if (finishTimerRef.current) window.clearTimeout(finishTimerRef.current);
      if (hideTimerRef.current) window.clearTimeout(hideTimerRef.current);
      setNavBarState("navigating");

      finishTimerRef.current = window.setTimeout(() => {
        setNavBarState((cur) => (cur === "navigating" ? "finishing" : cur));
        hideTimerRef.current = window.setTimeout(() => {
          setNavBarState((cur) => (cur === "finishing" ? "idle" : cur));
        }, 320);
      }, 1500);
    };

    document.addEventListener("click", handleLinkClick, { capture: true });
    return () => {
      document.removeEventListener("click", handleLinkClick, { capture: true });
      if (finishTimerRef.current) window.clearTimeout(finishTimerRef.current);
      if (hideTimerRef.current) window.clearTimeout(hideTimerRef.current);
    };
  }, [pathname]);

  return (
    <>
      {/* Top KODE Violet Scroll Progress Signal Bar + Non-blocking Route Bar */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 z-[100] h-[2.5px] pointer-events-none bg-transparent overflow-hidden"
      >
        <div
          ref={progressBarRef}
          className="h-full w-full origin-left bg-gradient-to-r from-[#703fed] via-[#8c5ff8] to-[#bfaeff] shadow-[0_0_12px_rgba(112,63,237,0.8)] transition-opacity duration-200"
          style={{
            transform: "scaleX(0)",
            opacity: navBarState === "idle" ? 1 : 0,
          }}
        />
        <div
          className={`absolute inset-y-0 left-0 bg-gradient-to-r from-[#703fed] via-[#ff3e88] to-[#bfaeff] shadow-[0_0_16px_rgba(140,95,248,0.95)] transition-all ease-out ${
            navBarState === "navigating"
              ? "w-[74%] opacity-100 duration-500"
              : navBarState === "finishing"
              ? "w-full opacity-0 duration-300"
              : "w-0 opacity-0 duration-0"
          }`}
        />
      </div>

      {children}
    </>
  );
}

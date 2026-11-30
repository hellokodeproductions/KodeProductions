"use client";

import React, { useRef, useEffect } from "react";

interface RollingNumberProps {
  text: string | number;
  className?: string;
}

export default function RollingNumber({ text, className = "" }: RollingNumberProps) {
  const str = String(text);
  const chars = str.split("");
  const prevRef = useRef(chars);
  const prev = prevRef.current;

  useEffect(() => {
    prevRef.current = chars;
  });

  const offset = prev.length - chars.length;

  return (
    <span className={`rwh-roll ${className}`} aria-label={str}>
      {chars.map((ch, i) => {
        const p = prev[i + offset];
        const isDigit = /\d/.test(ch);
        const prevIsDigit = /\d/.test(p || "");
        const n = Math.max(1, isDigit && prevIsDigit ? Math.abs(+ch - +p) : 1);

        if (!isDigit) {
          return (
            <span key={`${chars.length - i}-char`} aria-hidden>
              {ch}
            </span>
          );
        }

        return (
          <span key={`${chars.length - i}-digit`} className="rwh-rd" aria-hidden>
            <span
              style={{
                transform: `translateY(${-Number(ch) * 10}%)`,
                transitionTimingFunction: `steps(${n}, end)`,
                transitionDuration: `${Math.min(0.6, 0.07 * n + 0.12)}s`,
              }}
            >
              {"0123456789".split("").map((d) => (
                <i key={d}>{d}</i>
              ))}
            </span>
          </span>
        );
      })}
    </span>
  );
}

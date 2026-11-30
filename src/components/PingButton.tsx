"use client";

import React, { CSSProperties } from "react";
import { ArrowUpRight } from "lucide-react";

interface PingButtonProps {
  href: string;
  label: string;
  variant?: "solid" | "ghost" | "quiet";
  arrow?: boolean;
  className?: string;
  style?: CSSProperties;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
  target?: string;
  rel?: string;
}

export default function PingButton({
  href,
  label,
  variant = "solid",
  arrow = true,
  className = "",
  style,
  onClick,
  target,
  rel,
}: PingButtonProps) {
  const isExternal = href.startsWith("http") || href.startsWith("https");

  return (
    <a
      href={href}
      target={target || (isExternal ? "_blank" : undefined)}
      rel={rel || (isExternal ? "noopener noreferrer" : undefined)}
      onClick={onClick}
      className={`rw-btn group ${className}`}
      style={style}
    >
      <span className="rw-face">
        {/* Background sweep fill */}
        <span className="rw-fill" aria-hidden />

        {/* Rolling label */}
        <span className="rw-lbl">
          <span className="rw-roll">
            <span className="rw-l1">{label}</span>
            <span className="rw-l2" aria-hidden>
              {label}
            </span>
          </span>
        </span>

        {/* Diagonal flying arrow */}
        {arrow && (
          <span className="rw-arr" aria-hidden>
            <span className="rw-a1">
              <ArrowUpRight className="w-4 h-4" />
            </span>
            <span className="rw-a2">
              <ArrowUpRight className="w-4 h-4" />
            </span>
          </span>
        )}
      </span>

      {/* Signature pink notification ping on hover */}
      <span className="rw-ping" aria-hidden>
        <i className="rw-ping-r" />
        <b>
          <span>1</span>
          <span>+1</span>
        </b>
      </span>
    </a>
  );
}

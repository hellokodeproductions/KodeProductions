"use client";

import React from "react";
import { TrendingUp, Film, Target, Award } from "lucide-react";
import RollingNumber from "./RollingNumber";

export default function MetricsCounter() {
  const metrics = [
    {
      value: "100+",
      label: "Commercial Productions",
      description: "Resorts, villas, and cafes documented in cinema 4K.",
      icon: Film,
      badge: "Cinema 4K",
    },
    {
      value: "3.8x",
      label: "Direct Booking Surge",
      description: "Average increase in verified direct guest inquiries.",
      icon: TrendingUp,
      badge: "Verified ROI",
    },
    {
      value: "22% → 3%",
      label: "OTA Commission Drop",
      description: "Shifted guest acquisition into high-margin direct funnels.",
      icon: Target,
      badge: "Direct Math",
    },
    {
      value: "99.4%",
      label: "Master Delivery Rate",
      description: "Color-graded films, social reels, and RAW galleries on schedule.",
      icon: Award,
      badge: "On-Time",
    },
  ];

  return (
    <section className="py-20 relative bg-[#06060c] border-b border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {metrics.map((item, idx) => {
            const IconComp = item.icon;
            return (
              <div
                key={idx}
                className="relative rounded-3xl p-6 sm:p-7 glass-specular group hover:border-[#703fed]/40 transition-all duration-300 flex flex-col justify-between space-y-4"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-[0.16em] text-[#bfaeff] bg-[#703fed]/15 px-2.5 py-1 rounded-full border border-[#703fed]/25">
                    {item.badge}
                  </span>
                  <div className="w-8 h-8 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-[#bfaeff] group-hover:scale-110 transition-transform">
                    <IconComp className="w-4 h-4" />
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="text-4xl sm:text-5xl font-black font-heading tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-zinc-400">
                    <RollingNumber text={item.value} />
                  </div>
                  <h4 className="text-sm font-bold text-white font-heading">
                    {item.label}
                  </h4>
                  <p className="text-xs text-zinc-400 leading-relaxed pt-1">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

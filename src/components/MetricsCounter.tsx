import React from "react";
import { TrendingUp, Film, Target, Award } from "lucide-react";

export default function MetricsCounter() {
  const metrics = [
    {
      value: "100+",
      label: "Commercial Shoots",
      description: "Resorts, villas, cafes, and luxury properties documented in 4K.",
      icon: Film,
      accent: "#703fed",
    },
    {
      value: "3.8x",
      label: "Direct Inquiries Surge",
      description: "Average increase in direct WhatsApp & phone booking inquiries.",
      icon: TrendingUp,
      accent: "#bfaeff",
    },
    {
      value: "22% → 3%",
      label: "Acquisition Cost Shift",
      description: "From 22% OTA commissions to high-margin direct ad funnels.",
      icon: Target,
      accent: "#703fed",
    },
    {
      value: "99.4%",
      label: "On-Time Master Delivery",
      description: "Color-graded films, social reels, and high-res RAW galleries.",
      icon: Award,
      accent: "#bfaeff",
    },
  ];

  return (
    <section className="py-16 relative bg-[#090913] border-b border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 divide-y sm:divide-y-0 sm:divide-x divide-white/[0.08]">
          {metrics.map((item, idx) => {
            const IconComp = item.icon;
            return (
              <div
                key={idx}
                className={`flex flex-col justify-between space-y-3 ${
                  idx !== 0 ? "pt-6 sm:pt-0 sm:pl-8" : ""
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-3xl sm:text-4xl lg:text-5xl font-black font-heading tracking-tight text-white">
                    {item.value}
                  </span>
                  <div className="w-9 h-9 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-[#bfaeff]">
                    <IconComp className="w-4 h-4" />
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-bold text-zinc-200 font-heading">
                    {item.label}
                  </h4>
                  <p className="text-xs text-zinc-400 leading-relaxed mt-1">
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

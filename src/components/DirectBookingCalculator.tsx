"use client";

import React, { useState } from "react";
import { Calculator, ArrowRight, ShieldCheck, Sparkles, TrendingUp } from "lucide-react";
import PingButton from "./PingButton";
import RollingNumber from "./RollingNumber";

export default function DirectBookingCalculator() {
  // Monthly room revenue in INR (default ₹15,00,000)
  const [revenue, setRevenue] = useState(1500000);

  // OTA commission typically 20-25% (average 22%)
  const otaFeePct = 0.22;
  const otaLossMonthly = Math.round(revenue * otaFeePct);
  const otaLossAnnual = otaLossMonthly * 12;

  // KODE Direct Funnel CAC is typically ~3.8% ad spend + acquisition
  const kodeCacPct = 0.038;
  const kodeCostMonthly = Math.round(revenue * kodeCacPct);
  const annualSavings = Math.round((otaLossMonthly - kodeCostMonthly) * 12);

  const formatINR = (val: number) => {
    return "₹" + val.toLocaleString("en-IN");
  };

  return (
    <div className="rounded-[36px] bg-[#0c0c18] border border-white/[0.08] p-7 sm:p-10 space-y-8 glass-specular relative overflow-hidden">
      {/* Background Violet Flare */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-[#703fed]/15 rounded-full blur-[100px] pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/[0.06] pb-6">
        <div className="space-y-1">
          <div className="inline-flex items-center space-x-2 text-[10px] font-mono uppercase tracking-[0.2em] text-[#bfaeff] bg-white/[0.04] px-3 py-1 rounded-full border border-white/10">
            <Calculator className="w-3 h-3 text-[#703fed]" />
            <span>Interactive ROI Engine</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-bold font-heading text-white">
            How Much Revenue Are OTAs Taking From You?
          </h3>
          <p className="text-xs sm:text-sm text-zinc-400">
            Drag to your average monthly room turnover and see how much capital the KODE Direct Booking Funnel retains.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-center px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono font-semibold">
          <TrendingUp className="w-3.5 h-3.5" />
          <span>Average 22% OTA Leak</span>
        </div>
      </div>

      {/* Slider Controls */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-xs uppercase tracking-wider text-zinc-400 font-mono">
            Monthly Room Turnover
          </span>
          <span className="text-2xl sm:text-3xl font-black font-heading text-white">
            {formatINR(revenue)}
            <span className="text-xs font-normal text-zinc-400 font-mono ml-1.5">/ mo</span>
          </span>
        </div>

        <input
          type="range"
          min={300000}
          max={6000000}
          step={100000}
          value={revenue}
          onChange={(e) => setRevenue(Number(e.target.value))}
          className="w-full h-2.5 bg-[#1a1930] rounded-lg appearance-none cursor-pointer accent-[#703fed] transition-all"
        />

        <div className="flex justify-between text-[11px] font-mono text-zinc-500">
          <span>₹3 Lakh/mo</span>
          <span>₹30 Lakh/mo</span>
          <span>₹60 Lakh/mo</span>
        </div>
      </div>

      {/* Comparison Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
        {/* OTA Leak */}
        <div className="rounded-2xl p-5 bg-rose-950/20 border border-rose-500/20 space-y-2">
          <span className="text-[11px] font-mono uppercase tracking-wider text-rose-300">
            OTA Commission Paid (22%)
          </span>
          <div className="text-2xl sm:text-3xl font-bold font-mono text-rose-400">
            <RollingNumber text={formatINR(otaLossMonthly)} />
            <span className="text-xs text-rose-300/70 font-normal"> / mo</span>
          </div>
          <p className="text-xs text-zinc-400">
            Loss to MakeMyTrip, Agoda, Booking.com every single month.
          </p>
        </div>

        {/* KODE Direct Cost */}
        <div className="rounded-2xl p-5 bg-[#703fed]/10 border border-[#703fed]/20 space-y-2">
          <span className="text-[11px] font-mono uppercase tracking-wider text-[#d3c2ff]">
            KODE Direct Funnel CAC (~3.8%)
          </span>
          <div className="text-2xl sm:text-3xl font-bold font-mono text-[#bfaeff]">
            <RollingNumber text={formatINR(kodeCostMonthly)} />
            <span className="text-xs text-zinc-400 font-normal"> / mo</span>
          </div>
          <p className="text-xs text-zinc-400">
            Paid Meta/Google Ad acquisition to drive verified direct WhatsApp reservations.
          </p>
        </div>

        {/* Net Retained */}
        <div className="rounded-2xl p-5 bg-emerald-950/25 border border-emerald-500/30 space-y-2 relative overflow-hidden shadow-[0_0_30px_rgba(16,185,129,0.15)]">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-mono uppercase tracking-wider text-emerald-300 font-bold">
              Annual Profit Retained
            </span>
            <Sparkles className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl sm:text-3xl font-black font-mono text-emerald-400">
            +<RollingNumber text={formatINR(annualSavings)} />
          </div>
          <p className="text-xs text-emerald-300/80 font-medium">
            Retained directly in your business account every year.
          </p>
        </div>
      </div>

      {/* Bottom Action Strip */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-white/[0.06]">
        <div className="flex items-center space-x-3 text-xs text-zinc-400">
          <ShieldCheck className="w-4 h-4 text-emerald-400 flex-shrink-0" />
          <span>Based on verified performance benchmarks across Kerala luxury resort portfolios.</span>
        </div>

        <PingButton
          href="/contact?intent=direct-booking-funnel"
          label="Recover Your Direct Margin"
          variant="solid"
        />
      </div>
    </div>
  );
}

"use client";

import React, { useState } from "react";
import { Mail, MessageCircle, ArrowUpRight, Sparkles, CheckCircle2 } from "lucide-react";

interface RwCtaProps {
  eyebrow?: string;
  heading?: string;
  sub?: string;
}

export default function RwCta({
  eyebrow = "(07) FREE CREATIVE AUDIT",
  heading = "Ready to Command|*Attention?*",
  sub = "Tell us about your resort, property, or cafe. We'll audit your current visual footprint and map out a step-by-step roadmap to scale your direct bookings.",
}: RwCtaProps) {
  const [email, setEmail] = useState("");
  const [budget, setBudget] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
  };

  const parts = heading.split("|");

  return (
    <section className="rwct relative bg-gradient-to-b from-[#07070d] via-[#100d28] to-[#07070d] py-32 sm:py-44 border-t border-white/[0.08] overflow-hidden">
      {/* Background ambient radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[550px] bg-[#d4ff3a]/10 blur-[180px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-end">
          {/* Main Left Column: Eyebrow, Giant Heading, Form */}
          <div className="lg:col-span-8 space-y-8">
            <span className="inline-flex items-center space-x-2 text-xs font-mono font-bold tracking-[0.2em] text-[#d4ff3a] uppercase bg-[#d4ff3a]/10 px-3 py-1 rounded-full border border-[#d4ff3a]/20">
              <span className="w-1.5 h-1.5 rounded-full bg-[#d4ff3a] animate-ping" />
              <span>{eyebrow}</span>
            </span>

            <h2 className="text-5xl sm:text-7xl md:text-8xl font-black font-heading tracking-tight text-white leading-[0.92]">
              {parts.map((p, i) => {
                if (p.includes("*")) {
                  const [before, midAndAfter] = p.split("*");
                  const [highlighted, after] = midAndAfter.split("*");
                  return (
                    <React.Fragment key={i}>
                      {before}
                      <span className="relative inline-block text-[#d4ff3a] italic font-black px-1 mx-1">
                        <span className="relative z-10">{highlighted}</span>
                        <span className="absolute inset-0 bg-[#d4ff3a]/15 rounded-md -rotate-1" />
                      </span>
                      {after}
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

            <p className="text-base sm:text-xl text-zinc-300 leading-relaxed max-w-2xl font-sans">
              {sub}
            </p>

            {/* Capsule Interactive Lead Form (Reachwise Signature Form) */}
            {submitted ? (
              <div className="p-6 rounded-3xl bg-[#d4ff3a]/15 border border-[#d4ff3a]/40 text-white flex items-center gap-4 animate-fadeIn">
                <CheckCircle2 className="w-6 h-6 text-[#d4ff3a]" />
                <div>
                  <h4 className="font-bold font-heading text-lg text-[#d4ff3a]">
                    Audit Request Received!
                  </h4>
                  <p className="text-xs sm:text-sm text-zinc-300 font-sans">
                    Our Creative Director will review your property and reach out within 2 hours.
                  </p>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="flex flex-col sm:flex-row items-center gap-3 p-2.5 rounded-3xl sm:rounded-full bg-white/[0.06] border border-white/[0.14] backdrop-blur-xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] max-w-3xl"
              >
                <div className="flex items-center gap-3 px-5 py-3.5 w-full sm:w-auto sm:flex-1 rounded-full bg-white/[0.04] focus-within:ring-2 focus-within:ring-[#d4ff3a]">
                  <Mail className="w-5 h-5 text-zinc-400 shrink-0" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your resort / work email"
                    className="w-full bg-transparent text-sm text-white placeholder-zinc-500 focus:outline-none font-sans"
                  />
                </div>

                <div className="flex items-center px-4 py-3.5 w-full sm:w-auto sm:w-48 rounded-full bg-white/[0.04] focus-within:ring-2 focus-within:ring-[#d4ff3a]">
                  <select
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    className="w-full bg-transparent text-xs font-mono text-zinc-300 focus:outline-none cursor-pointer"
                  >
                    <option value="" className="bg-[#0b0a16] text-zinc-400">Monthly budget</option>
                    <option value="45k-95k" className="bg-[#0b0a16]">₹45k – ₹95k / mo</option>
                    <option value="95k-1.6L" className="bg-[#0b0a16]">₹95k – ₹1.65L / mo</option>
                    <option value="1.6L+" className="bg-[#0b0a16]">₹1.65L+ / mo</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#d4ff3a] hover:bg-[#c2ed2f] text-black font-mono text-xs font-black uppercase tracking-wider transition-all duration-300 shadow-[0_0_25px_rgba(212,255,58,0.4)] hover:shadow-[0_0_40px_rgba(212,255,58,0.7)] flex items-center justify-center gap-2 whitespace-nowrap"
                >
                  <span>Claim Free Audit</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </form>
            )}

            <div className="flex flex-wrap items-center gap-6 text-xs font-mono text-zinc-400 pt-2">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#d4ff3a]" />
                Zero obligation
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#d4ff3a]" />
                Resort & hospitality specialists
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#d4ff3a]" />
                Response within 2 hours
              </span>
            </div>
          </div>

          {/* Right Column: Live Availability Status Card */}
          <div className="lg:col-span-4">
            <div className="rounded-[32px] bg-gradient-to-b from-[#14122d] to-[#0a0818] border border-white/[0.1] p-8 sm:p-9 shadow-[0_25px_60px_rgba(0,0,0,0.7)] space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#ff3e88] animate-ping" />
                  <span className="text-xs font-mono uppercase tracking-[0.16em] text-[#ff8ab5] font-bold">
                    PRODUCTION AVAILABILITY
                  </span>
                </div>
                <span className="text-[11px] font-mono text-zinc-500">Live</span>
              </div>

              <div className="space-y-2">
                <h3 className="text-2xl font-bold font-heading text-white">
                  2 shoot slots remaining for next month.
                </h3>
                <p className="text-xs sm:text-sm text-zinc-400 font-sans leading-relaxed">
                  To guarantee cinema-grade quality and meticulous post-production, we accept a strictly limited number of property shoots each month.
                </p>
              </div>

              <div className="pt-2">
                <a
                  href="https://wa.me/919746304568?text=Hello%20KODE%20Productions!%20I%20would%20like%20to%20check%20availability%20for%20a%20resort%20shoot."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-4 px-6 rounded-full bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300 hover:text-white font-mono text-xs font-bold uppercase tracking-wider border border-emerald-500/30 transition-all duration-300 shadow-[0_0_20px_rgba(16,185,129,0.2)]"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-400" />
                  <span>Direct WhatsApp Line</span>
                </a>
              </div>

              <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between text-xs font-mono text-zinc-500">
                <span>Direct Hotline:</span>
                <span className="text-white">+91 97463 04568</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

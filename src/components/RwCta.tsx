"use client";

import React, { useState } from "react";
import { Mail, MessageCircle, ArrowUpRight, Sparkles, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";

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
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const emailTrimmed = email.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailTrimmed || !emailRegex.test(emailTrimmed)) {
      setErrorMsg("Please enter a valid work or resort email address (e.g. gm@resort.com).");
      return;
    }

    setLoading(true);
    setErrorMsg("");

    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "homepage-capsule",
          email: emailTrimmed,
          budget: budget || undefined,
        }),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setSubmitted(true);
        setSuccessMsg(data.message || "Your audit request has been accepted. Our Creative Director will review your property within 2 hours.");
      } else {
        setErrorMsg(data.error || "The server could not accept your audit request. Please check your email.");
      }
    } catch {
      setErrorMsg("Network error connecting to server. Please try again or ping our direct WhatsApp line.");
    } finally {
      setLoading(false);
    }
  };

  const parts = heading.split("|");

  return (
    <section className="rwct relative bg-gradient-to-b from-[#07070d] via-[#100d28] to-[#07070d] py-32 sm:py-44 border-t border-white/[0.08] overflow-hidden">
      {/* Background ambient radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[550px] bg-[#703fed]/15 blur-[180px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-end">
          {/* Main Left Column: Eyebrow, Giant Heading, Form */}
          <div className="lg:col-span-8 space-y-8">
            <span className="inline-flex items-center space-x-2 text-xs font-mono font-bold tracking-[0.2em] text-[#bfaeff] uppercase bg-white/[0.06] px-3 py-1 rounded-full border border-white/10">
              <span className="w-1.5 h-1.5 rounded-full bg-[#8c5ff8] animate-ping" />
              <span>{eyebrow}</span>
            </span>

            <h2 className="text-[36px] sm:text-5xl lg:text-6xl xl:text-7xl font-black font-heading tracking-tight text-white leading-[1.04]">
              {parts.map((p, i) => {
                if (p.includes("*")) {
                  const segments = p.split(/(\*[^*]+\*)/g);
                  return (
                    <React.Fragment key={i}>
                      {segments.map((seg, si) => {
                        if (seg.startsWith("*") && seg.endsWith("*")) {
                          const word = seg.slice(1, -1);
                          return (
                            <span
                              key={si}
                              className="inline box-decoration-clone bg-gradient-to-r from-[#703fed] to-[#8c5ff8] text-white font-black px-2.5 sm:px-3 py-0.5 rounded-[0.18em] ml-1 shadow-[0_0_25px_rgba(112,63,237,0.45)]"
                            >
                              {word}
                            </span>
                          );
                        }
                        return seg;
                      })}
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
              <div className="p-6 rounded-3xl bg-[#703fed]/20 border border-[#703fed]/40 text-white flex items-center gap-4 animate-in fade-in">
                <CheckCircle2 className="w-6 h-6 text-[#bfaeff] shrink-0" />
                <div>
                  <h4 className="font-bold font-heading text-lg text-white">
                    Audit Request Accepted!
                  </h4>
                  <p className="text-xs sm:text-sm text-zinc-300 font-sans">
                    {successMsg}
                  </p>
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                <form
                  onSubmit={handleSubmit}
                  className="flex flex-col md:flex-row items-center gap-3 p-2.5 rounded-3xl md:rounded-full bg-white/[0.06] border border-white/[0.14] backdrop-blur-xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] max-w-3xl"
                >
                  <div className="flex items-center gap-3 px-5 py-3.5 w-full md:w-auto md:flex-1 rounded-full bg-white/[0.04] focus-within:ring-2 focus-within:ring-[#703fed]">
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

                  <div className="flex items-center px-4 py-3.5 w-full md:w-44 rounded-full bg-white/[0.04] focus-within:ring-2 focus-within:ring-[#703fed]">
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
                    disabled={loading}
                    className="w-full md:w-auto px-6 lg:px-8 py-4 rounded-full bg-[#703fed] hover:bg-[#8352ff] text-white font-mono text-xs font-black uppercase tracking-wider transition-all duration-300 shadow-[0_0_25px_rgba(112,63,237,0.5)] hover:shadow-[0_0_40px_rgba(112,63,237,0.8)] flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer disabled:opacity-50"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Transmitting...</span>
                      </>
                    ) : (
                      <>
                        <span>Claim Free Audit</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>

                {errorMsg && (
                  <div className="p-3 rounded-2xl bg-red-500/15 border border-red-500/30 text-red-300 text-xs flex items-center gap-2 max-w-3xl animate-in fade-in">
                    <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
                    <span>{errorMsg}</span>
                  </div>
                )}
              </div>
            )}

            <div className="flex flex-wrap items-center gap-6 text-xs font-mono text-zinc-400 pt-2">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#8c5ff8]" />
                Zero obligation
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#8c5ff8]" />
                Resort & hospitality specialists
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#8c5ff8]" />
                Response within 2 hours
              </span>
            </div>
          </div>

          {/* Right Column: Neutral Production Availability Check Card */}
          <div className="lg:col-span-4">
            <div className="rounded-[32px] bg-gradient-to-b from-[#14122d] to-[#0a0818] border border-white/[0.1] p-8 sm:p-9 shadow-[0_25px_60px_rgba(0,0,0,0.7)] space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#8c5ff8] animate-ping" />
                  <span className="text-xs font-mono uppercase tracking-[0.16em] text-[#bfaeff] font-bold">
                    PRODUCTION CALENDAR
                  </span>
                </div>
                <span className="text-[11px] font-mono text-zinc-500">Inquiry Desk</span>
              </div>

              <div className="space-y-2">
                <h3 className="text-2xl font-bold font-heading text-white">
                  Plan your upcoming resort or brand shoot.
                </h3>
                <p className="text-xs sm:text-sm text-zinc-400 font-sans leading-relaxed">
                  To guarantee cinema-grade production and focused post-production, shoot dates are scheduled directly with our production desk.
                </p>
              </div>

              <div className="pt-2 space-y-2.5">
                <a
                  href="/contact"
                  className="w-full inline-flex items-center justify-center gap-2 py-4 px-6 rounded-full bg-[#703fed] hover:bg-[#8352ff] text-white font-mono text-xs font-bold uppercase tracking-wider transition-all duration-300 shadow-[0_0_20px_rgba(112,63,237,0.4)]"
                >
                  <span>Check availability</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <a
                  href="https://wa.me/919746304568?text=Hello%20KODE%20Productions!%20I%20would%20like%20to%20check%20availability%20for%20a%20resort%20shoot."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300 hover:text-white font-mono text-xs font-bold uppercase tracking-wider border border-emerald-500/30 transition-all duration-300"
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

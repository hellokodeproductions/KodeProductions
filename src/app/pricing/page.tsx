import React from "react";
import type { Metadata } from "next";
import { ArrowUpRight, ShieldCheck, CheckCircle2 } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import PricingSection from "@/components/PricingSection";

export const metadata: Metadata = {
  title: "Pricing & Packages — KODE PRODUCTIONS | Transparent Investment",
  description:
    "Explore transparent pricing packages for Property Production, Cafe Production, Website Development, Social Media Marketing, and Performance Marketing Ads.",
};

export default function PricingPage() {
  return (
    <div className="min-h-screen w-full overflow-x-clip bg-[#07070d] text-white selection:bg-[#703fed] selection:text-white">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-36 pb-16 sm:pt-44 sm:pb-24 overflow-hidden">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-3/4 h-80 bg-[#703fed]/15 blur-[140px] pointer-events-none" />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-6">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-[#703fed] animate-pulse" />
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#bfaeff]">
              COMMERCIAL PACKAGES & PRODUCTION TIERS
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-black font-heading tracking-tight text-white leading-tight">
            Transparent Pricing. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-[#d3c2ff] to-[#703fed]">
              Measurable ROI.
            </span>
          </h1>

          <p className="max-w-2xl mx-auto text-base sm:text-lg text-zinc-300 leading-relaxed">
            Direct, transparent production packages crafted for resorts, cafes, and growing brands. No hidden clauses, no ambiguous quotes.
          </p>
        </div>
      </section>

      {/* Main Interactive Pricing Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-32">
        <PricingSection initialCategoryId="property-production" showTabs={true} />
      </section>

      {/* Trust & Guarantee Banner */}
      <section className="py-20 relative bg-[#090913] border-t border-white/[0.06]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/[0.06] space-y-2">
            <ShieldCheck className="w-6 h-6 text-[#703fed]" />
            <h4 className="text-base font-bold font-heading text-white">Full RAW Ownership</h4>
            <p className="text-xs text-zinc-400 leading-relaxed">
              All uncompressed RAW camera captures and high-res edited masters are transferred to your client archive upon project delivery.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/[0.06] space-y-2">
            <CheckCircle2 className="w-6 h-6 text-[#703fed]" />
            <h4 className="text-base font-bold font-heading text-white">Dedicated Crew on Set</h4>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Professional cinema camera operators, licensed drone pilots, and lighting technicians dedicated exclusively to your shoot date.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/[0.06] space-y-2">
            <ArrowUpRight className="w-6 h-6 text-[#703fed]" />
            <h4 className="text-base font-bold font-heading text-white">Custom Scalability</h4>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Need multi-location shoots, destination filming outside Kerala, or bespoke enterprise retainer packages? We tailor custom quotes.
            </p>
          </div>
        </div>
      </section>

      <FloatingWhatsApp />
      <Footer />
    </div>
  );
}


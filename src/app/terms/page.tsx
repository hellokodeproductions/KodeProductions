import React from "react";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Terms & Conditions — KODE PRODUCTIONS",
  description: "Production terms, travel policies, and booking guidelines for KODE Productions.",
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-[#07070d] text-white selection:bg-[#703fed] selection:text-white">
      <Navbar />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-40 pb-28 space-y-8">
        <div className="space-y-3">
          <span className="text-xs font-mono uppercase tracking-widest text-[#703fed]">
            Legal & Terms of Service
          </span>
          <h1 className="text-3xl sm:text-5xl font-black font-heading text-white">
            Terms & Conditions
          </h1>
          <p className="text-xs font-mono text-zinc-500">Effective Date: 2026</p>
        </div>

        <div className="space-y-6 text-sm text-zinc-300 leading-relaxed pt-6 border-t border-white/[0.08]">
          <section className="space-y-2">
            <h2 className="text-lg font-bold text-white font-heading">1. Scope of Engagement</h2>
            <p>
              KODE Productions provides creative filmmaking, photography, aerial cinematography, performance advertising, and digital website design services in accordance with the specific package or quotation accepted by the client.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-white font-heading">2. Production Terms & Room Limits</h2>
            <p>
              For resort and property shoots, package rates cover the specified room limits (e.g., up to 2 rooms for Starter, 5 rooms for Growth, and 7 rooms for Performance). Properties requiring additional rooms beyond package limits will be charged at ₹2,500 per additional room.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-white font-heading">3. Travel & Logistics Policies</h2>
            <p>
              Travel expenses are charged extra for Starter and Growth packages based on actual distance and crew requirements. The Performance package includes free travel within 100 km from our base in Kerala. Travel beyond 100 km is charged at agreed standard transportation rates.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-white font-heading">4. Paid Advertising Spend</h2>
            <p>
              For Performance Marketing packages, the advertising budget is paid directly by the client to Meta or Google and is separate from agency management fees.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-white font-heading">5. Deliverable Timelines & Revisions</h2>
            <p>
              Initial photo galleries and video previews are delivered within contracted timelines following the completion of on-site production. Client revision rounds are honored in accordance with the contracted tier.
            </p>
          </section>
        </div>
      </div>
      <Footer />
    </div>
  );
}


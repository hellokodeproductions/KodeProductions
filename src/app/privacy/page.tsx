import React from "react";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Privacy Policy — KODE PRODUCTIONS",
  description: "Privacy policy and client data handling guidelines for KODE Productions.",
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-[#07070d] text-white selection:bg-[#703fed] selection:text-white">
      <Navbar />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-40 pb-28 space-y-8">
        <div className="space-y-3">
          <span className="text-xs font-mono uppercase tracking-widest text-[#703fed]">
            Legal & Compliance
          </span>
          <h1 className="text-3xl sm:text-5xl font-black font-heading text-white">
            Privacy Policy
          </h1>
          <p className="text-xs font-mono text-zinc-500">Last updated: 2026</p>
        </div>

        <div className="space-y-6 text-sm text-zinc-300 leading-relaxed pt-6 border-t border-white/[0.08]">
          <section className="space-y-2">
            <h2 className="text-lg font-bold text-white font-heading">1. Introduction</h2>
            <p>
              At KODE Productions (&ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;), we respect your privacy and are committed to protecting the personal information you share with us through our website and client communications.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-white font-heading">2. Information We Collect</h2>
            <p>
              When you submit a project enquiry or contact us via WhatsApp, phone, or email, we collect your name, business or property name, email address, phone number, and project details. We use this information solely to evaluate project scope and communicate regarding your proposal.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-white font-heading">3. Asset Confidentiality & Ownership</h2>
            <p>
              All raw footage, architectural files, business statistics, and client materials provided to us during a production or marketing campaign are kept strictly confidential. We do not sell, rent, or distribute client data to any third party.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-white font-heading">4. Contact Information</h2>
            <p>
              If you have any questions regarding our privacy practices, you can contact our privacy officer at{" "}
              <a href="mailto:hello@kodeproductions.in" className="text-[#bfaeff] underline">
                hello@kodeproductions.in
              </a>
              .
            </p>
          </section>
        </div>
      </div>
      <Footer />
    </div>
  );
}


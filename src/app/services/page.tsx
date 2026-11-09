import React from "react";
import Image from "next/image";
import type { Metadata } from "next";
import { ArrowUpRight, Sparkles, Check } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import ServiceCard from "@/components/ServiceCard";
import { servicesData } from "@/data/servicesData";

export const metadata: Metadata = {
  title: "Services & Capabilities — KODE PRODUCTIONS | The House of Creatives",
  description:
    "Explore KODE Productions' full service suite: Stay Stories resort production, Growth Engine performance marketing, Social Presence, Digital Experiences web development, Visual Identity branding, and Production House.",
};

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-[#07070d] text-white selection:bg-[#703fed] selection:text-white">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-36 pb-20 sm:pt-44 sm:pb-28 overflow-hidden">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-3/4 h-80 bg-[#703fed]/15 blur-[140px] pointer-events-none" />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-6">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-[#703fed] animate-pulse" />
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#bfaeff]">
              AGENCY CAPABILITIES
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-black font-heading tracking-tight text-white leading-tight">
            Creative Solutions. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-[#d3c2ff] to-[#703fed]">
              Strategic Execution. Business Growth.
            </span>
          </h1>

          <p className="max-w-2xl mx-auto text-base sm:text-lg text-zinc-300 leading-relaxed">
            Six interconnected divisions engineered to bring visual storytelling, lead generation funnels, and modern digital platforms together under one roof.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-32">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesData.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </section>

      {/* Cross-Service Integration Banner */}
      <section className="py-24 relative bg-[#0a0a14] border-t border-white/[0.06]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <span className="text-xs uppercase tracking-widest text-[#703fed] font-mono font-bold">
            The Integrated Model
          </span>
          <h2 className="text-3xl sm:text-5xl font-black font-heading text-white">
            Why Our Multi-Disciplinary Approach Works
          </h2>
          <p className="text-sm sm:text-base text-zinc-300 max-w-2xl mx-auto leading-relaxed">
            When our production team shoots your resort or cafe, they shoot with your ad funnels and website layouts in mind. No disconnected freelancers, no conflicting strategies—just coherent, high-converting creative execution.
          </p>
          <div className="pt-4">
            <a
              href="/pricing"
              className="inline-flex items-center px-8 py-4 rounded-full bg-[#703fed] hover:bg-[#8352ff] text-white font-bold text-sm shadow-[0_0_30px_rgba(112,63,237,0.5)] transition-all"
            >
              <span>View Transparent Pricing & Packages</span>
              <ArrowUpRight className="w-4 h-4 ml-2" />
            </a>
          </div>
        </div>
      </section>

      <FloatingWhatsApp />
      <Footer />
    </div>
  );
}


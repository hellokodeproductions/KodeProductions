import React, { Suspense } from "react";
import type { Metadata } from "next";
import {
  Mail,
  Phone,
  MapPin,
  MessageCircle,
  Clock,
  Sparkles,
  ShieldCheck,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import ContactForm from "@/components/ContactForm";
import {
  InstagramIcon,
  LinkedinIcon,
  YoutubeIcon,
  FacebookIcon,
} from "@/components/SocialIcons";

export const metadata: Metadata = {
  title: "Contact Us & Project Inquiry — KODE PRODUCTIONS",
  description:
    "Let's create something that moves your business. Contact KODE Productions for resort and hospitality production, video shoots, performance marketing, and branding.",
};

function ContactFormWrapper() {
  return <ContactForm />;
}

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-[#07070d] text-white selection:bg-[#703fed] selection:text-white">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-36 pb-16 sm:pt-44 sm:pb-24 overflow-hidden">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-3/4 h-80 bg-[#703fed]/15 blur-[140px] pointer-events-none" />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-6">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-[#703fed] animate-pulse" />
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#bfaeff]">
              INITIATE PROJECT DIALOGUE
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-black font-heading tracking-tight text-white leading-tight">
            Let&apos;s Create Something That <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-[#d3c2ff] to-[#703fed]">
              Moves Your Business.
            </span>
          </h1>

          <p className="max-w-2xl mx-auto text-base sm:text-lg text-zinc-300 leading-relaxed">
            Tell us about your brand, your goals and what you want to achieve. Let&apos;s build something meaningful together.
          </p>
        </div>
      </section>

      {/* Main Grid: Info + Form */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Direct Contacts */}
          <div className="lg:col-span-5 space-y-8">
            <div className="p-8 rounded-3xl bg-[#0f0f1c]/80 border border-white/[0.08] space-y-6">
              <span className="text-xs uppercase tracking-widest text-[#703fed] font-mono font-bold">
                Direct Channels
              </span>
              <h3 className="text-2xl font-bold font-heading text-white">
                Connect Directly with Leadership
              </h3>
              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                Whether you have an immediate shoot deadline or are planning next season&apos;s marketing budget, we respond quickly to all serious inquiries.
              </p>

              <div className="space-y-4 pt-2">
                <a
                  href="mailto:hello@kodeproductions.in"
                  className="p-4 rounded-2xl bg-white/[0.03] hover:bg-white/[0.06] border border-white/[0.06] flex items-center space-x-3 transition-colors group"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#703fed]/20 flex items-center justify-center text-[#bfaeff] group-hover:scale-105 transition-transform">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[11px] font-mono uppercase text-zinc-400">Official Email</p>
                    <p className="text-sm font-semibold text-white">hello@kodeproductions.in</p>
                  </div>
                </a>

                <a
                  href="tel:+919746304568"
                  className="p-4 rounded-2xl bg-white/[0.03] hover:bg-white/[0.06] border border-white/[0.06] flex items-center space-x-3 transition-colors group"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#703fed]/20 flex items-center justify-center text-[#bfaeff] group-hover:scale-105 transition-transform">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[11px] font-mono uppercase text-zinc-400">Direct Phone / Call</p>
                    <p className="text-sm font-semibold text-white">+91 9746 304 568</p>
                  </div>
                </a>

                <a
                  href="https://wa.me/919746304568?text=Hello%20KODE%20Productions!%20I%20would%20like%20to%20discuss%20a%20project."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-2xl bg-[#25D366]/10 hover:bg-[#25D366]/20 border border-[#25D366]/30 flex items-center space-x-3 transition-colors group"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#25D366]/20 flex items-center justify-center text-[#25D366] group-hover:scale-105 transition-transform">
                    <MessageCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[11px] font-mono uppercase text-emerald-400">Instant Messaging</p>
                    <p className="text-sm font-semibold text-white">WhatsApp Direct Chat</p>
                  </div>
                </a>

                <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.06] flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-xl bg-[#703fed]/20 flex items-center justify-center text-[#bfaeff]">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[11px] font-mono uppercase text-zinc-400">Studio & Location</p>
                    <p className="text-sm font-semibold text-white">Wayanad & Calicut, Kerala, India</p>
                  </div>
                </div>
              </div>

              {/* Response Time Guarantee */}
              <div className="pt-2 flex items-center space-x-2 text-xs text-zinc-400">
                <Clock className="w-4 h-4 text-[#703fed]" />
                <span>Typical response window: Under 3 hours during business days</span>
              </div>
            </div>

            {/* Social Channels */}
            <div className="p-6 rounded-3xl bg-white/[0.02] border border-white/[0.06] space-y-3">
              <p className="text-xs font-mono uppercase tracking-wider text-zinc-400">
                Follow Our Production Feeds
              </p>
              <div className="flex items-center space-x-3">
                <a
                  href="https://instagram.com/kodeproductions"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-zinc-300 hover:text-white hover:bg-[#703fed] transition-all"
                  aria-label="Instagram"
                >
                  <InstagramIcon className="w-4 h-4" />
                </a>
                <a
                  href="https://wa.me/919746304568"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-zinc-300 hover:text-white hover:bg-[#703fed] transition-all"
                  aria-label="WhatsApp"
                >
                  <MessageCircle className="w-4 h-4" />
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-zinc-300 hover:text-white hover:bg-[#703fed] transition-all"
                  aria-label="LinkedIn"
                >
                  <LinkedinIcon className="w-4 h-4" />
                </a>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-zinc-300 hover:text-white hover:bg-[#703fed] transition-all"
                  aria-label="YouTube"
                >
                  <YoutubeIcon className="w-4 h-4" />
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-zinc-300 hover:text-white hover:bg-[#703fed] transition-all"
                  aria-label="Facebook"
                >
                  <FacebookIcon className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Form */}
          <div className="lg:col-span-7">
            <Suspense fallback={<div className="p-12 text-center text-zinc-400">Loading form...</div>}>
              <ContactFormWrapper />
            </Suspense>
          </div>
        </div>
      </section>

      <FloatingWhatsApp />
      <Footer />
    </div>
  );
}


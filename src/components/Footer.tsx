"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  Mail,
  Phone,
  MapPin,
  MessageCircle,
  Clock,
} from "lucide-react";
import {
  InstagramIcon,
  LinkedinIcon,
  YoutubeIcon,
  FacebookIcon,
} from "./SocialIcons";

export default function Footer() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const options: Intl.DateTimeFormatOptions = {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      };
      setTime(new Intl.DateTimeFormat("en-US", options).format(now));
    };
    updateTime();
    const interval = setInterval(updateTime, 30000);
    return () => clearInterval(interval);
  }, []);

  return (
    <footer className="relative bg-[#040408] text-white pt-20 sm:pt-24 pb-28 lg:pb-14 overflow-hidden border-t border-white/[0.08]">
      {/* Background Volumetric Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-48 bg-[#703fed]/10 blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* TOP STATUS BAR */}
        <div className="pb-12 mb-12 border-b border-white/[0.08] flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#8c5ff8] opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#703fed] shadow-[0_0_8px_#703fed]" />
            </span>
            <span className="text-xs font-mono font-semibold uppercase tracking-[0.18em] text-[#d3c2ff]">
              PRODUCTION DESK &bull; KERALA &amp; SOUTH INDIA
            </span>
            <a
              href="/contact"
              className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-2 rounded-full bg-[#703fed]/20 hover:bg-[#703fed]/35 border border-[#703fed]/40 text-[11px] font-mono font-bold uppercase tracking-wider text-white transition-colors"
            >
              <span>Check availability</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>
          </div>

          <div className="flex items-center space-x-2 text-xs font-mono text-zinc-400">
            <Clock className="w-3.5 h-3.5 text-[#703fed]" />
            <span>KERALA, INDIA &bull; {time || "11:30 AM"} IST (UTC+5:30)</span>
          </div>
        </div>

        {/* MAIN COLUMNS */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-16 border-b border-white/[0.08]">
          {/* Brand Col */}
          <div className="lg:col-span-5 space-y-6">
            <a href="/" className="inline-block">
              <div className="relative w-44 h-10">
                <Image
                  src="/assets/brand/kode-logo-white.svg"
                  alt="KODE Productions"
                  fill
                  sizes="180px"
                  className="object-contain object-left"
                />
              </div>
            </a>
            <p className="text-xs font-mono font-bold tracking-[0.2em] text-[#bfaeff] uppercase">
              The House of Creatives
            </p>
            <p className="text-sm text-zinc-400 max-w-sm leading-relaxed">
              We combine cinematic visual production, luxury resort storytelling, and performance marketing to help brands attract customers, build desire, and accelerate direct bookings.
            </p>
            <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/[0.06] max-w-sm">
              <p className="text-[10px] uppercase tracking-[0.2em] text-zinc-500 font-mono mb-1">
                The KODE Standard
              </p>
              <p className="text-sm font-semibold text-white font-heading">
                We create. We connect. We convert.
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-[11px] uppercase tracking-[0.2em] text-[#703fed] font-mono font-bold">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-sm text-zinc-400 font-medium">
              <li><a href="/projects" className="hover:text-white transition-colors">Projects</a></li>
              <li><a href="/services" className="hover:text-white transition-colors">All Services</a></li>
              <li><a href="/#process" className="hover:text-white transition-colors">How We Work</a></li>
              <li><a href="/#numbers" className="hover:text-white transition-colors">Telemetry & Numbers</a></li>
              <li><a href="/#pricing" className="hover:text-white transition-colors">Pricing Suites</a></li>
              <li><a href="/about" className="hover:text-white transition-colors">About KODE</a></li>
              <li><a href="/blog" className="hover:text-white transition-colors">Journal & Insights</a></li>
              <li><a href="/contact" className="hover:text-white transition-colors">Start a Project</a></li>
            </ul>
          </div>

          {/* Specialized Services */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-[11px] uppercase tracking-[0.2em] text-[#703fed] font-mono font-bold">
              Specializations
            </h4>
            <ul className="space-y-2.5 text-sm text-zinc-400">
              <li><a href="/services/resort-hospitality-production" className="hover:text-white transition-colors">Resort Photography</a></li>
              <li><a href="/services/resort-photography-videography" className="hover:text-white transition-colors">Cinematic 4K Films</a></li>
              <li><a href="/services/cafe-photography-production" className="hover:text-white transition-colors">Cafe Production</a></li>
              <li><a href="/services/lead-generation-services" className="hover:text-white transition-colors">Direct Ad Funnels</a></li>
              <li><a href="/services/website-development" className="hover:text-white transition-colors">Luxury Web Platforms</a></li>
              <li><a href="/services/branding-creative-strategy" className="hover:text-white transition-colors">Brand Architecture</a></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-[11px] uppercase tracking-[0.2em] text-[#703fed] font-mono font-bold">
              Direct Contact
            </h4>
            <div className="space-y-3 text-sm text-zinc-300">
              <a href="mailto:hello@kodeproductions.in" className="flex items-center space-x-2.5 hover:text-white transition-colors">
                <Mail className="w-4 h-4 text-[#703fed] shrink-0" />
                <span className="truncate">hello@kodeproductions.in</span>
              </a>
              <a href="tel:+919746304568" className="flex items-center space-x-2.5 hover:text-white transition-colors">
                <Phone className="w-4 h-4 text-[#703fed] shrink-0" />
                <span>+91 9746 304 568</span>
              </a>
              <div className="flex items-start space-x-2.5 text-zinc-400">
                <MapPin className="w-4 h-4 text-[#703fed] shrink-0 mt-0.5" />
                <span>Wayanad & Calicut, Kerala, India</span>
              </div>
            </div>

            <div className="pt-3">
              <p className="text-[10px] uppercase tracking-[0.2em] text-zinc-500 font-mono mb-2">
                Social Channels
              </p>
              <div className="flex items-center space-x-2.5">
                <a href="https://instagram.com/kodeproductions" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-zinc-400 hover:text-white hover:bg-[#703fed]/30 hover:border-[#703fed]/50 transition-all" aria-label="Instagram">
                  <InstagramIcon className="w-4 h-4" />
                </a>
                <a href="https://wa.me/919746304568" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-zinc-400 hover:text-white hover:bg-[#703fed]/30 hover:border-[#703fed]/50 transition-all" aria-label="WhatsApp">
                  <MessageCircle className="w-4 h-4" />
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-zinc-400 hover:text-white hover:bg-[#703fed]/30 hover:border-[#703fed]/50 transition-all" aria-label="LinkedIn">
                  <LinkedinIcon className="w-4 h-4" />
                </a>
                <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-zinc-400 hover:text-white hover:bg-[#703fed]/30 hover:border-[#703fed]/50 transition-all" aria-label="YouTube">
                  <YoutubeIcon className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* GIANT EDITORIAL WATERMARK */}
        <div className="pt-12 pb-6 overflow-hidden select-none pointer-events-none">
          <p className="text-[8.8vw] font-black font-heading leading-none tracking-[-0.04em] text-white/[0.03] text-center uppercase whitespace-nowrap">
            KODE PRODUCTIONS
          </p>
        </div>

        {/* Copyright & Legal */}
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-between text-xs text-zinc-500 space-y-4 sm:space-y-0">
          <p>&copy; 2026 KODE Productions. All Rights Reserved.</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <a href="/privacy" className="hover:text-zinc-300 transition-colors">Privacy Policy</a>
            <a href="/terms" className="hover:text-zinc-300 transition-colors">Terms & Conditions</a>
            <a href="/cookies" className="hover:text-zinc-300 transition-colors">Cookie Policy</a>
            <span className="text-zinc-600 hidden sm:inline">|</span>
            <span className="text-[#bfaeff] font-mono">The House of Creatives</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

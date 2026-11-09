import React from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  Mail,
  Phone,
  MapPin,
  MessageCircle,
} from "lucide-react";
import {
  InstagramIcon,
  LinkedinIcon,
  YoutubeIcon,
  FacebookIcon,
} from "./SocialIcons";

export default function Footer() {
  return (
    <footer className="relative bg-[#05050a] text-white pt-20 pb-12 overflow-hidden border-t border-white/[0.08]">
      {/* Background K Symbol Watermark */}
      <div className="absolute -right-16 -bottom-20 w-[450px] h-[450px] opacity-[0.03] pointer-events-none select-none">
        <Image
          src="/assets/brand/kode-symbol.svg"
          alt=""
          fill
          className="object-contain"
        />
      </div>

      {/* Violet Ambient Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-[#703fed]/10 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 pb-16 border-b border-white/[0.08]">
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-6">
            <a href="/" className="inline-block">
              <div className="relative w-44 h-11">
                <Image
                  src="/assets/brand/kode-logo-white.svg"
                  alt="KODE Productions — The House of Creatives"
                  fill
                  className="object-contain object-left"
                />
              </div>
            </a>
            <p className="text-sm font-semibold text-[#bfaeff] tracking-wide">
              THE HOUSE OF CREATIVES.
            </p>
            <p className="text-sm text-zinc-400 max-w-sm leading-relaxed">
              We bring creative production and performance marketing together under one roof. Helping resorts, hospitality brands, and businesses turn visual storytelling into measurable growth.
            </p>
            <div className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.06] max-w-sm">
              <p className="text-xs uppercase tracking-wider text-zinc-500 font-mono mb-1">
                Our Philosophy
              </p>
              <p className="text-sm font-semibold text-white">
                We create. We connect. We convert.
              </p>
            </div>
          </div>

          {/* Explore Links */}
          <div className="space-y-4">
            <h4 className="text-xs uppercase tracking-widest text-[#703fed] font-mono font-bold">
              Explore
            </h4>
            <ul className="space-y-2.5 text-sm text-zinc-400">
              <li>
                <a href="/" className="hover:text-white transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="/about" className="hover:text-white transition-colors">
                  About KODE
                </a>
              </li>
              <li>
                <a href="/services" className="hover:text-white transition-colors">
                  All Services
                </a>
              </li>
              <li>
                <a href="/projects" className="hover:text-white transition-colors">
                  Selected Work / Portfolio
                </a>
              </li>
              <li>
                <a href="/pricing" className="hover:text-white transition-colors">
                  Pricing & Packages
                </a>
              </li>
              <li>
                <a href="/blog" className="hover:text-white transition-colors">
                  Insights & Journal
                </a>
              </li>
              <li>
                <a href="/contact" className="hover:text-white transition-colors">
                  Contact & Inquiries
                </a>
              </li>
            </ul>
          </div>

          {/* Services Links */}
          <div className="space-y-4">
            <h4 className="text-xs uppercase tracking-widest text-[#703fed] font-mono font-bold">
              Services
            </h4>
            <ul className="space-y-2.5 text-sm text-zinc-400">
              <li>
                <a
                  href="/services/resort-hospitality-production"
                  className="hover:text-white transition-colors flex items-center group"
                >
                  <span>Stay Stories (Resorts)</span>
                  <ArrowUpRight className="w-3 h-3 ml-1 opacity-0 group-hover:opacity-100 transition-opacity text-[#703fed]" />
                </a>
              </li>
              <li>
                <a
                  href="/services/performance-marketing"
                  className="hover:text-white transition-colors flex items-center group"
                >
                  <span>Growth Engine (Ads)</span>
                  <ArrowUpRight className="w-3 h-3 ml-1 opacity-0 group-hover:opacity-100 transition-opacity text-[#703fed]" />
                </a>
              </li>
              <li>
                <a
                  href="/services/social-media-marketing"
                  className="hover:text-white transition-colors flex items-center group"
                >
                  <span>Social Presence (Reels)</span>
                  <ArrowUpRight className="w-3 h-3 ml-1 opacity-0 group-hover:opacity-100 transition-opacity text-[#703fed]" />
                </a>
              </li>
              <li>
                <a
                  href="/services/website-development"
                  className="hover:text-white transition-colors flex items-center group"
                >
                  <span>Digital Experiences (Web)</span>
                  <ArrowUpRight className="w-3 h-3 ml-1 opacity-0 group-hover:opacity-100 transition-opacity text-[#703fed]" />
                </a>
              </li>
              <li>
                <a
                  href="/services/branding-creative-strategy"
                  className="hover:text-white transition-colors flex items-center group"
                >
                  <span>Visual Identity (Branding)</span>
                  <ArrowUpRight className="w-3 h-3 ml-1 opacity-0 group-hover:opacity-100 transition-opacity text-[#703fed]" />
                </a>
              </li>
              <li>
                <a
                  href="/services/photography-videography"
                  className="hover:text-white transition-colors flex items-center group"
                >
                  <span>Production House</span>
                  <ArrowUpRight className="w-3 h-3 ml-1 opacity-0 group-hover:opacity-100 transition-opacity text-[#703fed]" />
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Connect */}
          <div className="space-y-4">
            <h4 className="text-xs uppercase tracking-widest text-[#703fed] font-mono font-bold">
              Direct Contact
            </h4>
            <div className="space-y-3 text-sm text-zinc-300">
              <a
                href="mailto:hello@kodeproductions.in"
                className="flex items-center space-x-2.5 hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4 text-[#703fed] shrink-0" />
                <span className="truncate">hello@kodeproductions.in</span>
              </a>
              <a
                href="tel:+919746304568"
                className="flex items-center space-x-2.5 hover:text-white transition-colors"
              >
                <Phone className="w-4 h-4 text-[#703fed] shrink-0" />
                <span>+91 9746 304 568</span>
              </a>
              <div className="flex items-start space-x-2.5 text-zinc-400">
                <MapPin className="w-4 h-4 text-[#703fed] shrink-0 mt-0.5" />
                <span>Wayanad & Calicut, Kerala, India</span>
              </div>
            </div>

            <div className="pt-3">
              <p className="text-xs uppercase tracking-widest text-zinc-500 font-mono mb-2">
                Connect
              </p>
              <div className="flex items-center space-x-2">
                <a
                  href="https://instagram.com/kodeproductions"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-zinc-400 hover:text-white hover:bg-[#703fed]/30 hover:border-[#703fed]/50 transition-all"
                  aria-label="Instagram"
                >
                  <InstagramIcon className="w-4 h-4" />
                </a>
                <a
                  href="https://wa.me/919746304568"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-zinc-400 hover:text-white hover:bg-[#703fed]/30 hover:border-[#703fed]/50 transition-all"
                  aria-label="WhatsApp"
                >
                  <MessageCircle className="w-4 h-4" />
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-zinc-400 hover:text-white hover:bg-[#703fed]/30 hover:border-[#703fed]/50 transition-all"
                  aria-label="LinkedIn"
                >
                  <LinkedinIcon className="w-4 h-4" />
                </a>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-zinc-400 hover:text-white hover:bg-[#703fed]/30 hover:border-[#703fed]/50 transition-all"
                  aria-label="YouTube"
                >
                  <YoutubeIcon className="w-4 h-4" />
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-zinc-400 hover:text-white hover:bg-[#703fed]/30 hover:border-[#703fed]/50 transition-all"
                  aria-label="Facebook"
                >
                  <FacebookIcon className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Legal */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-zinc-500 space-y-4 sm:space-y-0">
          <div className="flex items-center space-x-2">
            <span>© 2026 KODE Productions. All Rights Reserved.</span>
          </div>
          <div className="flex items-center space-x-6">
            <a href="/privacy" className="hover:text-zinc-300 transition-colors">
              Privacy Policy
            </a>
            <a href="/terms" className="hover:text-zinc-300 transition-colors">
              Terms & Conditions
            </a>
            <span className="text-zinc-600">|</span>
            <span className="text-[#703fed]">The House of Creatives</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X, Phone, MessageSquare } from "lucide-react";

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const navLinks = [
    { label: "Work", href: "/#featured-work" },
    { label: "Services", href: "/services" },
    { label: "Growth Engine", href: "/#growth-engine" },
    { label: "Pricing", href: "/pricing" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <>
      {/* Floating Island Navigation (Growdio & Overtake Style) */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 flex justify-center px-4 sm:px-6 pt-4 pointer-events-none ${
          pathname === "/" && !scrolled
            ? "opacity-0 -translate-y-4 pointer-events-none"
            : "opacity-100 translate-y-0"
        }`}
      >
        <div
          className={`pointer-events-auto w-full max-w-5xl transition-all duration-500 rounded-full border ${
            scrolled
              ? "bg-[#0a0a14]/85 border-white/[0.12] shadow-[0_20px_50px_rgba(0,0,0,0.8),inset_0_1px_0_0_rgba(255,255,255,0.15)] py-2.5 px-4 sm:px-6 backdrop-blur-2xl"
              : "bg-[#0c0c18]/60 border-white/[0.08] shadow-[0_10px_35px_rgba(0,0,0,0.5),inset_0_1px_0_0_rgba(255,255,255,0.08)] py-3 px-4 sm:px-6 backdrop-blur-xl"
          }`}
        >
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a href="/" className="flex items-center group">
              <div className="relative w-32 sm:w-36 h-8 transition-transform duration-300 group-hover:scale-105">
                <Image
                  src="/assets/brand/kode-logo-white.svg"
                  alt="KODE Productions"
                  fill
                  sizes="160px"
                  className="object-contain object-left"
                  priority
                />
              </div>
            </a>

            {/* Desktop Center Links */}
            <nav className="hidden md:flex items-center space-x-1 lg:space-x-1.5">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    className={`px-3.5 py-1.5 text-xs lg:text-sm font-medium rounded-full transition-all duration-200 ${
                      isActive
                        ? "text-white bg-[#703fed]/25 border border-[#703fed]/40 shadow-[0_0_15px_rgba(112,63,237,0.3)]"
                        : "text-zinc-400 hover:text-white hover:bg-white/[0.06]"
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
            </nav>

            {/* Action Cluster */}
            <div className="hidden sm:flex items-center space-x-3">
              <a
                href="/contact"
                className="relative group inline-flex items-center justify-center px-5 py-2 text-xs font-bold text-white bg-[#703fed] hover:bg-[#8352ff] rounded-full overflow-hidden shadow-[0_0_25px_rgba(112,63,237,0.45)] hover:shadow-[0_0_35px_rgba(112,63,237,0.7)] transition-all duration-300"
              >
                <span className="relative z-10 flex items-center">
                  Start a Project
                  <ArrowUpRight className="ml-1 w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
                <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
              </a>
            </div>

            {/* Mobile Hamburger */}
            <div className="flex md:hidden items-center space-x-2">
              <a
                href="/contact"
                className="px-3 py-1.5 text-[11px] font-bold text-white bg-[#703fed] rounded-full"
              >
                Let&apos;s Talk
              </a>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-1.5 text-zinc-300 hover:text-white rounded-lg bg-white/[0.05] border border-white/[0.08]"
                aria-label="Toggle navigation menu"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <div
        className={`fixed inset-0 z-40 bg-[#07070d]/98 backdrop-blur-2xl transition-all duration-300 md:hidden flex flex-col justify-between pt-24 pb-8 px-6 ${
          mobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="space-y-4">
          <p className="text-[11px] uppercase tracking-widest text-[#bfaeff] font-mono font-semibold">
            KODE PRODUCTIONS &bull; THE HOUSE OF CREATIVES
          </p>
          <div className="flex flex-col space-y-2">
            {navLinks.map((link, idx) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-2xl font-bold py-2.5 transition-colors flex items-center justify-between border-b border-white/[0.06] text-zinc-200 hover:text-white font-heading"
              >
                <span>{link.label}</span>
                <span className="text-xs text-zinc-600 font-mono">0{idx + 1}</span>
              </a>
            ))}
          </div>
        </div>

        <div className="space-y-4 pt-6 border-t border-white/[0.08]">
          <div className="grid grid-cols-2 gap-3">
            <a
              href="tel:+919746304568"
              className="flex items-center justify-center space-x-2 py-3 px-4 bg-white/[0.04] border border-white/[0.08] rounded-xl text-xs font-medium text-zinc-200"
            >
              <Phone className="w-3.5 h-3.5 text-[#703fed]" />
              <span>Call Us</span>
            </a>
            <a
              href="https://wa.me/919746304568?text=Hello%20KODE%20Productions,%20I%20would%20like%20to%20discuss%20a%20project."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center space-x-2 py-3 px-4 bg-[#703fed]/20 border border-[#703fed]/40 rounded-xl text-xs font-medium text-white"
            >
              <MessageSquare className="w-3.5 h-3.5 text-[#703fed]" />
              <span>WhatsApp</span>
            </a>
          </div>
          <a
            href="/contact"
            onClick={() => setMobileMenuOpen(false)}
            className="w-full flex items-center justify-center py-3.5 px-6 rounded-full bg-[#703fed] text-white font-bold text-sm shadow-[0_0_25px_rgba(112,63,237,0.5)]"
          >
            Start a Project
            <ArrowUpRight className="ml-2 w-4 h-4" />
          </a>
        </div>
      </div>
    </>
  );
}

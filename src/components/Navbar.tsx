"use client";

import React, { useState, useEffect } from "react";
import Link from "next/navigation";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X, Phone, MessageSquare } from "lucide-react";

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  // Lock body scroll when mobile menu open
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
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Projects", href: "/projects" },
    { label: "Pricing", href: "/pricing" },
    { label: "Insights", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#07070d]/85 backdrop-blur-xl border-b border-white/[0.08] shadow-[0_10px_30px_rgba(0,0,0,0.5)] py-3.5"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a href="/" className="relative z-10 flex items-center group">
              <div className="relative w-36 sm:w-44 h-10 transition-transform duration-300 group-hover:scale-105">
                <Image
                  src="/assets/brand/kode-logo-white.svg"
                  alt="KODE Productions — The House of Creatives"
                  fill
                  sizes="180px"
                  className="object-contain object-left"
                  priority
                />
              </div>
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-1 lg:space-x-2 bg-white/[0.03] backdrop-blur-md px-4 py-1.5 rounded-full border border-white/[0.06]">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    className={`px-3.5 py-1.5 text-sm font-medium rounded-full transition-all duration-200 ${
                      isActive
                        ? "text-white bg-[#703fed]/30 border border-[#703fed]/50 shadow-[0_0_15px_rgba(112,63,237,0.3)]"
                        : "text-zinc-400 hover:text-white hover:bg-white/[0.06]"
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
            </nav>

            {/* CTA Button */}
            <div className="hidden md:flex items-center space-x-3">
              <a
                href="/contact"
                className="group relative inline-flex items-center justify-center px-5 py-2.5 text-xs lg:text-sm font-semibold text-white transition-all duration-300 bg-[#703fed] hover:bg-[#8352ff] rounded-full overflow-hidden shadow-[0_0_25px_rgba(112,63,237,0.4)] hover:shadow-[0_0_35px_rgba(112,63,237,0.7)]"
              >
                <span className="relative z-10 flex items-center">
                  Start a Project
                  <ArrowUpRight className="ml-1.5 w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-[#703fed] to-[#9a6dff] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </a>
            </div>

            {/* Mobile Hamburger Button */}
            <div className="md:hidden flex items-center space-x-2">
              <a
                href="/contact"
                className="px-3 py-1.5 text-xs font-semibold text-white bg-[#703fed] rounded-full flex items-center"
              >
                Let&apos;s Talk
              </a>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 text-zinc-300 hover:text-white rounded-lg bg-white/[0.05] border border-white/[0.08] focus:outline-none"
                aria-label="Toggle navigation menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <div
        className={`fixed inset-0 z-40 bg-[#07070d]/98 backdrop-blur-2xl transition-all duration-300 md:hidden flex flex-col justify-between pt-24 pb-8 px-6 ${
          mobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="space-y-4">
          <p className="text-xs uppercase tracking-widest text-[#703fed] font-semibold">
            The House of Creatives
          </p>
          <div className="flex flex-col space-y-2">
            {navLinks.map((link, idx) => {
              const isActive = pathname === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`text-2xl font-bold py-2 transition-colors flex items-center justify-between border-b border-white/[0.05] ${
                    isActive ? "text-[#703fed]" : "text-zinc-200 hover:text-white"
                  }`}
                  style={{ transitionDelay: `${idx * 40}ms` }}
                >
                  <span>{link.label}</span>
                  <span className="text-xs text-zinc-600 font-mono">0{idx + 1}</span>
                </a>
              );
            })}
          </div>
        </div>

        {/* Mobile Contact Quick Actions */}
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
            className="w-full flex items-center justify-center py-3.5 px-6 rounded-full bg-[#703fed] text-white font-semibold text-sm shadow-[0_0_25px_rgba(112,63,237,0.5)]"
          >
            Start a Project
            <ArrowUpRight className="ml-2 w-4 h-4" />
          </a>
          <p className="text-center text-[11px] text-zinc-500">
            KODE PRODUCTIONS • The House of Creatives
          </p>
        </div>
      </div>
    </>
  );
}


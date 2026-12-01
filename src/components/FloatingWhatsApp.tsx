"use client";

import React, { useState } from "react";
import { MessageCircle, X, ArrowUpRight, Phone } from "lucide-react";

export default function FloatingWhatsApp() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50">
      {/* Popover Bubble */}
      {isOpen && (
        <div className="mb-3 w-72 sm:w-80 max-w-[calc(100vw-2rem)] rounded-2xl bg-[#121224]/95 backdrop-blur-xl border border-white/[0.12] p-5 shadow-[0_20px_50px_rgba(0,0,0,0.6)] animate-in fade-in slide-in-from-bottom-3 duration-200">
          <div className="flex items-start justify-between pb-3 border-b border-white/[0.08]">
            <div className="flex items-center space-x-3">
              <div className="relative w-9 h-9 rounded-full bg-[#703fed] flex items-center justify-center text-white font-bold text-sm shadow-[0_0_15px_rgba(112,63,237,0.5)]">
                K
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-400 border-2 border-[#121224] rounded-full" />
              </div>
              <div>
                <p className="text-sm font-bold text-white">KODE Productions</p>
                <p className="text-[11px] text-emerald-400 font-medium">Online • The House of Creatives</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-zinc-400 hover:text-white min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg"
              aria-label="Close chat bubble"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <p className="text-xs text-zinc-300 py-3 leading-relaxed">
            Planning a resort shoot, brand campaign, or looking to scale direct bookings? Let&apos;s talk directly with our creative team.
          </p>

          <div className="space-y-2 pt-1">
            <a
              href="https://wa.me/919746304568?text=Hello%20KODE%20Productions!%20I%20am%20interested%20in%20discussing%20a%20project%20for%20my%20business."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between w-full py-2.5 px-3.5 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-black font-semibold text-xs transition-colors shadow-[0_4px_15px_rgba(37,211,102,0.3)]"
            >
              <span className="flex items-center">
                <MessageCircle className="w-4 h-4 mr-2" />
                Chat on WhatsApp
              </span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>

            <a
              href="tel:+919746304568"
              className="flex items-center justify-center w-full py-2 px-3.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] text-zinc-300 hover:text-white text-xs font-medium border border-white/[0.08] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 mr-2 text-[#703fed]" />
              Call +91 9746 304 568
            </a>
          </div>
        </div>
      )}

      {/* Main Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="group relative flex items-center justify-center w-14 h-14 rounded-full bg-[#703fed] text-white shadow-[0_0_30px_rgba(112,63,237,0.5)] hover:shadow-[0_0_40px_rgba(112,63,237,0.8)] transition-all duration-300 hover:scale-105 active:scale-95 focus:outline-none"
        aria-label="Direct inquiry options"
      >
        <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-500 border-2 border-[#07070d]" />
        </span>
        {isOpen ? (
          <X className="w-6 h-6" />
        ) : (
          <MessageCircle className="w-6 h-6 transition-transform group-hover:scale-110" />
        )}
      </button>
    </div>
  );
}


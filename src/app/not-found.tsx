import React from "react";
import Image from "next/image";
import Link from "next/navigation";
import { ArrowLeft, Home } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#07070d] text-white flex flex-col justify-between">
      <Navbar />

      <main className="flex-1 flex items-center justify-center px-4 py-32 text-center relative overflow-hidden">
        {/* Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#703fed]/20 blur-[120px] pointer-events-none" />

        <div className="max-w-md mx-auto space-y-6 relative z-10">
          <div className="relative w-20 h-20 mx-auto opacity-70">
            <Image
              src="/assets/brand/kode-symbol.svg"
              alt="KODE"
              fill
              className="object-contain"
            />
          </div>

          <span className="text-6xl font-black font-mono text-[#703fed]">404</span>

          <h1 className="text-2xl sm:text-3xl font-bold font-heading text-white">
            Page Not Found
          </h1>

          <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
            The page or creative artifact you are looking for has been moved, renamed, or does not exist.
          </p>

          <div className="pt-4 flex items-center justify-center space-x-3">
            <a
              href="/"
              className="inline-flex items-center px-6 py-3 rounded-full bg-[#703fed] hover:bg-[#8352ff] text-white text-xs font-semibold shadow-[0_0_20px_rgba(112,63,237,0.4)] transition-all"
            >
              <Home className="w-3.5 h-3.5 mr-1.5" />
              Return Home
            </a>
            <a
              href="/contact"
              className="inline-flex items-center px-6 py-3 rounded-full bg-white/[0.05] hover:bg-white/[0.1] text-zinc-300 hover:text-white text-xs font-medium border border-white/[0.08] transition-colors"
            >
              Contact Support
            </a>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}


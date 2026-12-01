import React from "react";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import RwLegal from "@/components/RwLegal";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Terms & Conditions — KODE PRODUCTIONS",
  description:
    "Production terms, room limits, travel policies, and booking guidelines for KODE Productions.",
};

export default function TermsPage() {
  return (
    <div className="min-h-screen w-full overflow-x-clip bg-[#ECECEB] text-[#0D0E10] selection:bg-[#703fed] selection:text-white">
      <Navbar />
      <main>
        <RwLegal kind="terms" />
      </main>
      <FloatingWhatsApp />
      <Footer />
    </div>
  );
}

import React from "react";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import RwLegal from "@/components/RwLegal";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Cookie Policy — KODE PRODUCTIONS",
  description:
    "Cookie notice, essential site storage, and analytics preferences for KODE Productions.",
};

export default function CookiesPage() {
  return (
    <div className="min-h-screen w-full overflow-x-clip bg-[#ECECEB] text-[#0D0E10] selection:bg-[#703fed] selection:text-white">
      <Navbar />
      <main>
        <RwLegal kind="cookies" />
      </main>
      <FloatingWhatsApp />
      <Footer />
    </div>
  );
}

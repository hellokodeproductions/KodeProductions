import React from "react";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import RwLegal from "@/components/RwLegal";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Privacy Policy — KODE PRODUCTIONS",
  description:
    "Privacy policy, enquiry handling, and client asset confidentiality guidelines for KODE Productions.",
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen w-full overflow-x-clip bg-[#ECECEB] text-[#0D0E10] selection:bg-[#703fed] selection:text-white">
      <Navbar />
      <main>
        <RwLegal kind="privacy" />
      </main>
      <FloatingWhatsApp />
      <Footer />
    </div>
  );
}

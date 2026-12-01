import React, { Suspense } from "react";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import RwContact from "@/components/RwContact";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

export const metadata: Metadata = {
  title: "Contact Us & Project Inquiry — KODE PRODUCTIONS",
  description:
    "Let's create something that moves your business. Contact KODE Productions for resort and hospitality production, video shoots, performance marketing, and branding.",
};

function ContactSectionWrapper() {
  return <RwContact />;
}

export default function ContactPage() {
  return (
    <div className="min-h-screen w-full overflow-x-clip bg-[#ECECEB] text-[#0D0E10] selection:bg-[#703fed] selection:text-white">
      <Navbar />

      <main>
        <Suspense
          fallback={
            <section className="min-h-[70vh] pt-40 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
              <div className="rounded-[32px] bg-white border border-black/[0.08] p-12 text-center text-[#68687a] font-mono text-sm">
                Loading project inquiry desk...
              </div>
            </section>
          }
        >
          <ContactSectionWrapper />
        </Suspense>
      </main>

      <FloatingWhatsApp />
      <Footer />
    </div>
  );
}

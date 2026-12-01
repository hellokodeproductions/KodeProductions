import React from "react";
import Navbar from "@/components/Navbar";
import Rw404 from "@/components/Rw404";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import Footer from "@/components/Footer";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full overflow-x-clip bg-[#07070d] text-white selection:bg-[#703fed] selection:text-white flex flex-col justify-between">
      <Navbar />
      <main className="flex-1">
        <Rw404 />
      </main>
      <FloatingWhatsApp />
      <Footer />
    </div>
  );
}

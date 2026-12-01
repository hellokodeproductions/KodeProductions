import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import RwAbout from "@/components/RwAbout";
import RwTeam from "@/components/RwTeam";
import RwReviews from "@/components/RwReviews";
import RwCta from "@/components/RwCta";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

export const metadata: Metadata = {
  title: "About Us & Creative Crew — KODE PRODUCTIONS | The House of Creatives",
  description:
    "Meet KODE Productions — The House of Creatives in Wayanad & Calicut, Kerala. Explore our studio story, founder perspective, core principles, and specialist crew.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen w-full overflow-x-clip bg-[#ECECEB] text-[#0D0E10] selection:bg-[#703fed] selection:text-white">
      <Navbar />

      <main>
        <RwAbout />

        <RwTeam
          eyebrow="(03) THE CREATIVE CREW"
          heading="Specialists,|not *generalists*."
          sub="Every project is staffed with dedicated directors across cinema production, DGCA aerial filming, performance ads, sound & color grading, and visual identity."
        />

        <RwReviews />

        <RwCta
          eyebrow="(12) CHECK AVAILABILITY"
          heading="Ready to partner|with *KODE*?"
          sub="Share your upcoming resort shoot, brand launch, or campaign roadmap and speak directly with our creative directors."
        />
      </main>

      <FloatingWhatsApp />
      <Footer />
    </div>
  );
}

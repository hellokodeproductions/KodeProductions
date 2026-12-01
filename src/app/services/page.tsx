import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import RwPageHero from "@/components/RwPageHero";
import RwServiceGrid from "@/components/RwServiceGrid";
import RwFunnel from "@/components/RwFunnel";
import RwFaq from "@/components/RwFaq";
import RwCta from "@/components/RwCta";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

export const metadata: Metadata = {
  title: "Services & Capabilities — KODE PRODUCTIONS | The House of Creatives",
  description:
    "Explore KODE Productions' full service suite: Stay Stories resort production, Growth Engine performance marketing, Social Presence, Digital Experiences web development, Visual Identity branding, and Culinary & Cafe production.",
};

export default function ServicesPage() {
  return (
    <div className="min-h-screen w-full overflow-x-clip bg-[#ECECEB] text-[#0D0E10]">
      <Navbar />

      <main>
        <RwPageHero
          ground="chalk"
          object="search"
          eyebrow="(Services) What we do"
          title="Six divisions.|*One* growth plan."
          lead="Hospitality film production, paid booking engines, social storytelling, high-converting web design, and visual identity — engineered under one roof for resorts and dining destinations across India."
          primary="Check availability"
          primaryLink="/contact"
          secondary="View packages"
          secondaryLink="/pricing"
          meta={[
            "Stay Stories",
            "Social Presence",
            "Growth Engine",
            "Culinary & Cafe",
            "Digital Experiences",
            "Visual Identity",
          ]}
          scrollCue="Explore divisions"
        />

        <RwServiceGrid
          eyebrow="(01) All Divisions"
          heading="Pick one division,|or run *all six*."
          intro="Every discipline shares the same visual language, booking telemetry, and ROI accountability — so film, ads, and web work together instead of fighting for credit."
        />

        <RwFunnel
          eyebrow="(04) HOW WE WORK"
          heading="From attention|to *direct bookings*."
          intro="Most agencies treat shoots, reels, ads, and websites as disconnected vendors. We unify every frame into a single measurable guest pipeline."
        />

        <RwFaq eyebrow="(10) FAQ" heading="Questions,|*answered*." />

        <RwCta
          eyebrow="(12) CHECK AVAILABILITY"
          heading="Ready to fill|your *calendar*?"
          sub="Tell us about your property, launch timeline, or campaign goals and we will map the right production and growth mix."
        />
      </main>

      <FloatingWhatsApp />
      <Footer />
    </div>
  );
}

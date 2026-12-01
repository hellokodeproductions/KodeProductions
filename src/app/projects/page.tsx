import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import RwPageHero from "@/components/RwPageHero";
import RwWorkGrid from "@/components/RwWorkGrid";
import RwNumbers from "@/components/RwNumbers";
import RwCta from "@/components/RwCta";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

export const metadata: Metadata = {
  title: "Projects & Case Studies — KODE PRODUCTIONS | The House of Creatives",
  description:
    "Explore KODE Productions' portfolio across luxury resorts, boutique retreats, architecture, cafes, and commercial brand campaigns in Kerala and South India.",
};

export default function ProjectsPage() {
  return (
    <div className="min-h-screen w-full overflow-x-clip bg-[#07070d] text-white selection:bg-[#703fed] selection:text-white">
      <Navbar />

      <main>
        <RwPageHero
          ground="dark"
          object="chart"
          eyebrow="(03) Case studies"
          title="Results|you can|*count*."
          lead="Every project pairs cinema-grade visuals with measurable commercial scope across South India's finest resorts, estates, and cafes."
          primary="Check availability"
          primaryLink="/contact"
          secondary="View packages"
          secondaryLink="/pricing"
          meta={[
            "Resorts",
            "Hospitality",
            "Architecture",
            "Culinary & Cafes",
            "Aerial 4K",
            "Brand Films",
          ]}
          scrollCue="Scroll"
          chartLabel="Direct bookings · last 12 months"
          chartKpi="+340%"
          chartSub="hospitality client benchmark"
          chartStats={[
            { k: "Direct", v: "64%" },
            { k: "ROAS", v: "6.8×" },
            { k: "Avg Stay", v: "₹48k" },
          ]}
          chartPop="New inquiry · Amber Woods Resort"
        />

        <RwWorkGrid />

        <RwNumbers
          eyebrow="(05) THE NUMBERS"
          heading="What our clients|*achieved* with KODE."
          line="Every film shoot, aerial sweep, and paid ad funnel is engineered to recover OTA margins and scale direct resort bookings."
        />

        <RwCta
          eyebrow="(12) CHECK AVAILABILITY"
          heading="Ready to showcase|your *property*?"
          sub="Share your resort, villa, or dining destination and we will build a production & booking roadmap tailored to your occupancy goals."
        />
      </main>

      <FloatingWhatsApp />
      <Footer />
    </div>
  );
}

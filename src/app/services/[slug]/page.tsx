import React from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import RwServiceDetail, { MiniUiKind } from "@/components/RwServiceDetail";
import RwFaq from "@/components/RwFaq";
import RwCta from "@/components/RwCta";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import { ServiceSchema } from "@/components/JsonLd";
import { servicesData, ServiceItem } from "@/data/servicesData";
import { pricingCategories } from "@/data/pricingData";
import { projectsData } from "@/data/projectsData";

export function generateStaticParams() {
  return servicesData.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = servicesData.find((s) => s.slug === slug);
  if (!service) return { title: "Service Not Found" };

  return {
    title: `${service.title} (${service.subtitle}) — KODE PRODUCTIONS`,
    description: service.shortDescription,
  };
}

interface ServicePreviewConfig {
  pricingCategoryId: string;
  miniUiKind: MiniUiKind;
  seoQuery: string;
  socialHandle: string;
  socialPhoto: string;
  adsHeadline: string;
  webUrl: string;
  brandName: string;
  statBadge: string;
  proofSlugs: string[];
}

const SERVICE_CONFIG_MAP: Record<string, ServicePreviewConfig> = {
  "resort-hospitality-production": {
    pricingCategoryId: "property-production",
    miniUiKind: "seo",
    seoQuery: "luxury resort wayanad",
    socialHandle: "@amberwoods.wayanad",
    socialPhoto: "/placeholders/resort-photo-1.svg",
    adsHeadline: "Direct Villa Bookings · 4K Cinema Suite",
    webUrl: "amberwoods.in/wayanad",
    brandName: "Amber Woods",
    statBadge: "#1 Resort Storytelling Kerala",
    proofSlugs: ["amber-woods-resort", "silent-slopes-resort", "allison-resort"],
  },
  "resort-photography-videography": {
    pricingCategoryId: "property-production",
    miniUiKind: "ads",
    seoQuery: "boutique resort photography kerala",
    socialHandle: "@silentslopes.resort",
    socialPhoto: "/placeholders/resort-photo-2.svg",
    adsHeadline: "Direct Villa Bookings · 4K Cinema Suite",
    webUrl: "kodeproductions.in/cinema",
    brandName: "Silent Slopes",
    statBadge: "4K 60fps Cinema + DGCA Drone",
    proofSlugs: ["silent-slopes-resort", "amber-woods-resort", "allison-resort"],
  },
  "cafe-photography-production": {
    pricingCategoryId: "cafe-production",
    miniUiKind: "social",
    seoQuery: "specialty cafe photography calicut",
    socialHandle: "@sukoon.calicut",
    socialPhoto: "/placeholders/cafe-cover.svg",
    adsHeadline: "Culinary Strobe & Viral Dining Reels",
    webUrl: "sukoonbistro.in/menu",
    brandName: "Sukoon",
    statBadge: "Viral Reel & Culinary Production",
    proofSlugs: ["sukoon-cafe-bistro", "kora-roastery-cafe", "vythiri-botanical-cafe"],
  },
  "property-photography-videography": {
    pricingCategoryId: "property-production",
    miniUiKind: "seo",
    seoQuery: "luxury villas kerala",
    socialHandle: "@terrawoods.estates",
    socialPhoto: "/placeholders/property-cover.svg",
    adsHeadline: "Architectural Strobe & Aerial Showcase",
    webUrl: "terrawoods.in/villas",
    brandName: "Terrawoods",
    statBadge: "Architectural Strobe & Aerial",
    proofSlugs: ["terrawoods-estate", "silent-slopes-resort", "amber-woods-resort"],
  },
  "performance-marketing": {
    pricingCategoryId: "performance-marketing",
    miniUiKind: "ads",
    seoQuery: "hospitality performance marketing india",
    socialHandle: "@kodeproductions",
    socialPhoto: "/placeholders/resort-photo-3.svg",
    adsHeadline: "Meta & Google Direct Booking Funnels",
    webUrl: "kodeproductions.in/ads",
    brandName: "KODE Paid",
    statBadge: "6.2× Average Campaign ROAS",
    proofSlugs: ["amber-woods-resort", "allison-resort", "sukoon-cafe-bistro"],
  },
  "lead-generation-services": {
    pricingCategoryId: "performance-marketing",
    miniUiKind: "ads",
    seoQuery: "resort direct booking leads kerala",
    socialHandle: "@allison.resorts",
    socialPhoto: "/placeholders/resort-photo-4.svg",
    adsHeadline: "High-Intent Resort & Villa Stay Leads",
    webUrl: "kodeproductions.in/leads",
    brandName: "KODE Leads",
    statBadge: "WhatsApp & Direct Funnel Flow",
    proofSlugs: ["amber-woods-resort", "terrawoods-estate", "allison-resort"],
  },
  "social-media-marketing": {
    pricingCategoryId: "social-media",
    miniUiKind: "social",
    seoQuery: "hospitality social media agency calicut",
    socialHandle: "@kodeproductions",
    socialPhoto: "/placeholders/cafe-photo-2.svg",
    adsHeadline: "Reels, Carousels & Monthly Growth",
    webUrl: "kodeproductions.in/social",
    brandName: "KODE Social",
    statBadge: "Reels, Carousels & Growth Calendar",
    proofSlugs: ["sukoon-cafe-bistro", "kora-roastery-cafe", "amber-woods-resort"],
  },
  "website-development": {
    pricingCategoryId: "website-development",
    miniUiKind: "web",
    seoQuery: "resort booking website design kerala",
    socialHandle: "@kodeproductions",
    socialPhoto: "/placeholders/resort-photo-5.svg",
    adsHeadline: "Custom Hospitality Web & Booking UX",
    webUrl: "amberwoods.in/book",
    brandName: "Amber Woods",
    statBadge: "Conversion-First Booking Sites",
    proofSlugs: ["amber-woods-resort", "terrawoods-estate", "m-tree-equipments"],
  },
  "branding-creative-strategy": {
    pricingCategoryId: "property-production",
    miniUiKind: "brand",
    seoQuery: "hospitality brand identity design india",
    socialHandle: "@kodeproductions",
    socialPhoto: "/placeholders/studio-cover.svg",
    adsHeadline: "Identity Systems Built for Scale",
    webUrl: "kodeproductions.in/brand",
    brandName: "KODE",
    statBadge: "Complete Hospitality Identity",
    proofSlugs: ["m-tree-equipments", "sukoon-cafe-bistro", "amber-woods-resort"],
  },
};

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const serviceIndex = servicesData.findIndex((s) => s.slug === slug);

  if (serviceIndex === -1) {
    notFound();
  }

  const service: ServiceItem = servicesData[serviceIndex];
  const cfg =
    SERVICE_CONFIG_MAP[service.slug] ||
    SERVICE_CONFIG_MAP["resort-hospitality-production"];

  const pricingCategory =
    pricingCategories.find((c) => c.id === cfg.pricingCategoryId) ||
    pricingCategories[0];

  const proofProjects = cfg.proofSlugs
    .map((pslug) => projectsData.find((p) => p.slug === pslug))
    .filter((p): p is (typeof projectsData)[number] => Boolean(p));

  const faqItems =
    service.faqs && service.faqs.length > 0
      ? service.faqs.map((f) => ({ q: f.question, a: f.answer }))
      : undefined;

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-[#ECECEB] text-[#0D0E10] selection:bg-[#703fed] selection:text-white">
      <Navbar />

      <ServiceSchema
        name={service.title}
        serviceType={service.subtitle}
        description={service.shortDescription}
        url={`https://kodeproductions.in/services/${service.slug}`}
      />

      <main>
        <RwServiceDetail
          service={service}
          serviceIndex={serviceIndex}
          totalServices={servicesData.length}
          allServices={servicesData}
          pricingCategory={pricingCategory}
          proofProjects={proofProjects}
          miniUiKind={cfg.miniUiKind}
          seoQuery={cfg.seoQuery}
          socialHandle={cfg.socialHandle}
          socialPhoto={cfg.socialPhoto}
          adsHeadline={cfg.adsHeadline}
          webUrl={cfg.webUrl}
          brandName={cfg.brandName}
          statBadge={cfg.statBadge}
        />

        {/* Service FAQs (Chalk Surface) */}
        <RwFaq
          eyebrow="(04) SERVICE FAQ"
          heading={`${service.title}|*questions*.`}
          items={faqItems}
        />

        {/* Availability & Enquiry CTA (Dark Surface) */}
        <RwCta
          eyebrow="(05) CHECK AVAILABILITY"
          heading={`Commission|*${service.title}*.`}
          sub={`Share your property or campaign timeline and we will lock in dates and scope for ${service.title}.`}
        />
      </main>

      <FloatingWhatsApp />
      <Footer />
    </div>
  );
}

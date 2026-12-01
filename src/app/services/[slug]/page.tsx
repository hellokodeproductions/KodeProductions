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
    socialHandle: "@amberresort.wayanad",
    socialPhoto: "/assets/projects/amber-resort/DSC07015.jpg",
    adsHeadline: "Direct Villa Bookings · 4K Cinema Suite",
    webUrl: "amberresort.in/wayanad",
    brandName: "Amber",
    statBadge: "#1 Resort Storytelling Kerala",
    proofSlugs: ["amber-resort-wayanad", "silent-slopes-resort", "allison-resort"],
  },
  "resort-photography-videography": {
    pricingCategoryId: "property-production",
    miniUiKind: "ads",
    seoQuery: "boutique resort photography kerala",
    socialHandle: "@silentslopes.resort",
    socialPhoto: "/assets/projects/silent-slopes/DSC07110.jpg",
    adsHeadline: "Direct Villa Bookings · 4K Cinema Suite",
    webUrl: "kodeproductions.in/cinema",
    brandName: "Silent Slopes",
    statBadge: "4K 60fps Cinema + DGCA Drone",
    proofSlugs: ["silent-slopes-resort", "amber-resort-wayanad", "allison-resort"],
  },
  "cafe-photography-production": {
    pricingCategoryId: "cafe-production",
    miniUiKind: "social",
    seoQuery: "specialty cafe photography calicut",
    socialHandle: "@sukoon.calicut",
    socialPhoto: "/assets/projects/cafes/cafe-ambience.jpg",
    adsHeadline: "Culinary Strobe & Viral Dining Reels",
    webUrl: "sukoonbistro.in/menu",
    brandName: "Sukoon",
    statBadge: "Viral Reel & Culinary Production",
    proofSlugs: ["sukoon-cafe-bistro", "amber-resort-wayanad", "allison-resort"],
  },
  "property-photography-videography": {
    pricingCategoryId: "property-production",
    miniUiKind: "seo",
    seoQuery: "luxury villas kerala",
    socialHandle: "@terrawoods.estates",
    socialPhoto: "/assets/projects/property/terrawoods-1.jpg",
    adsHeadline: "Architectural Strobe & Aerial Showcase",
    webUrl: "terrawoods.in/villas",
    brandName: "Terrawoods",
    statBadge: "Architectural Strobe & Aerial",
    proofSlugs: ["terrawoods-estate", "silent-slopes-resort", "amber-resort-wayanad"],
  },
  "performance-marketing": {
    pricingCategoryId: "performance-marketing",
    miniUiKind: "ads",
    seoQuery: "hospitality performance marketing india",
    socialHandle: "@kodeproductions",
    socialPhoto: "/assets/projects/amber-resort/DSC07015.jpg",
    adsHeadline: "Meta & Google Direct Booking Funnels",
    webUrl: "kodeproductions.in/ads",
    brandName: "KODE Paid",
    statBadge: "6.2× Average Campaign ROAS",
    proofSlugs: ["amber-resort-wayanad", "allison-resort", "sukoon-cafe-bistro"],
  },
  "lead-generation-services": {
    pricingCategoryId: "performance-marketing",
    miniUiKind: "ads",
    seoQuery: "resort direct booking leads kerala",
    socialHandle: "@allison.resorts",
    socialPhoto: "/assets/projects/amber-resort/DSC07034.jpg",
    adsHeadline: "High-Intent Resort & Villa Stay Leads",
    webUrl: "kodeproductions.in/leads",
    brandName: "KODE Leads",
    statBadge: "WhatsApp & Direct Funnel Flow",
    proofSlugs: ["amber-resort-wayanad", "terrawoods-estate", "allison-resort"],
  },
  "social-media-marketing": {
    pricingCategoryId: "social-media",
    miniUiKind: "social",
    seoQuery: "hospitality social media agency calicut",
    socialHandle: "@kodeproductions",
    socialPhoto: "/assets/projects/amber-resort/DSC07015.jpg",
    adsHeadline: "Reels, Carousels & Monthly Growth",
    webUrl: "kodeproductions.in/social",
    brandName: "KODE Social",
    statBadge: "Reels, Carousels & Growth Calendar",
    proofSlugs: ["sukoon-cafe-bistro", "amber-resort-wayanad", "silent-slopes-resort"],
  },
  "website-development": {
    pricingCategoryId: "website-development",
    miniUiKind: "web",
    seoQuery: "resort booking website design kerala",
    socialHandle: "@kodeproductions",
    socialPhoto: "/assets/projects/amber-resort/DSC07015.jpg",
    adsHeadline: "Custom Hospitality Web & Booking UX",
    webUrl: "amberresort.in/book",
    brandName: "Amber Stay",
    statBadge: "Conversion-First Booking Sites",
    proofSlugs: ["amber-resort-wayanad", "terrawoods-estate", "m-tree-equipments"],
  },
  "branding-creative-strategy": {
    pricingCategoryId: "property-production",
    miniUiKind: "brand",
    seoQuery: "hospitality brand identity design india",
    socialHandle: "@kodeproductions",
    socialPhoto: "/assets/brand/brand-page-18.jpg",
    adsHeadline: "Identity Systems Built for Scale",
    webUrl: "kodeproductions.in/brand",
    brandName: "KODE",
    statBadge: "Complete Hospitality Identity",
    proofSlugs: ["m-tree-equipments", "sukoon-cafe-bistro", "amber-resort-wayanad"],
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

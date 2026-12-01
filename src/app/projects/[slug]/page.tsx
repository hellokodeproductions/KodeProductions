import React from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import RwCaseDetail, { CaseMetricSpec } from "@/components/RwCaseDetail";
import RwCta from "@/components/RwCta";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import { projectsData, ProjectItem } from "@/data/projectsData";
import { testimonialsData } from "@/data/testimonialsData";

export function generateStaticParams() {
  return projectsData.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projectsData.find((p) => p.slug === slug);
  if (!project) return { title: "Project Not Found" };

  return {
    title: `${project.title} — Case Study | KODE PRODUCTIONS`,
    description: project.shortDescription,
    openGraph: {
      title: `${project.title} — KODE PRODUCTIONS`,
      description: project.shortDescription,
      images: [{ url: project.coverImage }],
    },
  };
}

const PROJECT_METRICS_MAP: Record<string, CaseMetricSpec> = {
  "amber-woods-resort": {
    metricLabel: "Property photos & cinema deliverables",
    beforeValue: "6",
    afterValue: "90",
    unit: "+",
    growthValue: "15×",
    chartLabel: "2-day multi-cam shoot · photos + 3 films",
  },
  "silent-slopes-resort": {
    metricLabel: "Aerial & villa suite visual assets",
    beforeValue: "4",
    afterValue: "48",
    unit: "+",
    growthValue: "12×",
    chartLabel: "Tilt-shift & drone mapping · published archive",
  },
  "terrawoods-estate": {
    metricLabel: "Architectural & drone frames",
    beforeValue: "5",
    afterValue: "60",
    unit: "+",
    growthValue: "12×",
    chartLabel: "Multi-bracketed strobe & walkthrough suite",
  },
  "sukoon-cafe-bistro": {
    metricLabel: "Culinary stills & 120fps reels",
    beforeValue: "8",
    afterValue: "72",
    unit: "+",
    growthValue: "9×",
    chartLabel: "Macro culinary shoot · organic reel distribution",
  },
  "kora-roastery-cafe": {
    metricLabel: "Roastery stills & espresso reels",
    beforeValue: "5",
    afterValue: "55",
    unit: "+",
    growthValue: "11×",
    chartLabel: "Specialty menu stills · barista motion reels",
  },
  "vythiri-botanical-cafe": {
    metricLabel: "Conservatory stills & brunch films",
    beforeValue: "4",
    afterValue: "44",
    unit: "+",
    growthValue: "11×",
    chartLabel: "Glasshouse architecture & destination cafe films",
  },
  "allison-resort": {
    metricLabel: "Hospitality photo & teaser suite",
    beforeValue: "5",
    afterValue: "40",
    unit: "+",
    growthValue: "8×",
    chartLabel: "Cross-platform OTA & direct booking standards",
  },
  "m-tree-equipments": {
    metricLabel: "Commercial frames & corporate film",
    beforeValue: "4",
    afterValue: "36",
    unit: "+",
    growthValue: "9×",
    chartLabel: "Directional LED & cinema slider capture",
  },
};

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const projectIndex = projectsData.findIndex((p) => p.slug === slug);

  if (projectIndex === -1) {
    notFound();
  }

  const project: ProjectItem = projectsData[projectIndex];
  const nextProject =
    projectsData.length > 1
      ? projectsData[(projectIndex + 1) % projectsData.length]
      : null;

  const metric: CaseMetricSpec =
    PROJECT_METRICS_MAP[project.slug] || {
      metricLabel: "Visual production suite",
      beforeValue: "5",
      afterValue: String(Math.max(24, project.gallery.length * 4)),
      unit: "+",
      growthValue: "8×",
      chartLabel: "Full-cycle creative delivery",
    };

  const norm = (s: string) => s.toLowerCase().trim();
  const matchedTestimonial =
    testimonialsData.find(
      (t) =>
        norm(t.property) === norm(project.title) ||
        norm(project.client).includes(norm(t.company)) ||
        norm(t.company).includes(norm(project.client))
    ) || null;

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-[#ECECEB] text-[#0D0E10] selection:bg-[#703fed] selection:text-white">
      <Navbar />

      <main>
        <RwCaseDetail
          project={project}
          projectIndex={projectIndex}
          totalProjects={projectsData.length}
          nextProject={nextProject}
          metric={metric}
          testimonial={matchedTestimonial}
        />

        {/* Booking & Audit CTA Band (Dark Surface) */}
        <RwCta
          eyebrow="(05) START A SIMILAR PROJECT"
          heading={`Launch your|*${project.category}*.`}
          sub={`Ready for visual assets and direct growth engineered specifically for your brand? Share your timeline and let's map deliverables.`}
        />
      </main>

      <FloatingWhatsApp />
      <Footer />
    </div>
  );
}

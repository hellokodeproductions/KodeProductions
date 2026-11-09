import React from "react";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  ArrowLeft,
  ArrowUpRight,
  MapPin,
  Calendar,
  Layers,
  Sparkles,
  CheckCircle2,
  Play,
  MessageCircle,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import { projectsData, ProjectItem } from "@/data/projectsData";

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

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project: ProjectItem | undefined = projectsData.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  const relatedProjects = projectsData
    .filter((p) => p.id !== project.id)
    .slice(0, 2);

  return (
    <div className="min-h-screen bg-[#07070d] text-white selection:bg-[#703fed] selection:text-white">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-36 pb-16 sm:pt-44 sm:pb-24 overflow-hidden">
        {/* Cover Video or Image */}
        <div className="absolute inset-0 z-0">
          {project.videoSrc ? (
            <video
              autoPlay
              loop
              muted
              playsInline
              poster={project.coverImage}
              className="w-full h-full object-cover opacity-25 filter brightness-75 contrast-125"
            >
              <source src={project.videoSrc} type="video/mp4" />
            </video>
          ) : (
            <Image
              src={project.coverImage}
              alt={project.title}
              fill
              className="object-cover opacity-25 filter brightness-75 contrast-125"
              priority
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#07070d] via-[#07070d]/80 to-[#07070d]/90" />
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-3/4 h-80 bg-[#703fed]/15 blur-[140px] pointer-events-none" />
        </div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-6">
          <a
            href="/projects"
            className="inline-flex items-center text-xs font-mono text-zinc-400 hover:text-white transition-colors mb-2"
          >
            <ArrowLeft className="w-3.5 h-3.5 mr-1" />
            Back to All Projects
          </a>

          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-xs font-bold px-3 py-1 rounded-full bg-[#703fed]/20 text-[#bfaeff] border border-[#703fed]/40">
              {project.category}
            </span>
            <span className="flex items-center text-xs text-zinc-400 bg-white/[0.04] px-3 py-1 rounded-full border border-white/[0.08]">
              <MapPin className="w-3 h-3 text-[#703fed] mr-1" />
              {project.location}
            </span>
            <span className="flex items-center text-xs text-zinc-400 bg-white/[0.04] px-3 py-1 rounded-full border border-white/[0.08]">
              <Calendar className="w-3 h-3 text-[#703fed] mr-1" />
              {project.year}
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-black font-heading tracking-tight text-white leading-tight">
            {project.title}
          </h1>

          <p className="max-w-2xl text-base sm:text-lg text-zinc-300 leading-relaxed">
            {project.shortDescription}
          </p>

          <div className="pt-4 flex flex-wrap gap-2">
            {project.servicesProvided.map((srv) => (
              <span
                key={srv}
                className="text-xs px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-zinc-300"
              >
                {srv}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Case Study Details */}
      <section className="py-20 sm:py-28 relative bg-[#090913] border-t border-white/[0.06]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          {/* Overview & Creative Direction */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-6 space-y-4">
              <span className="text-xs uppercase tracking-widest text-[#703fed] font-mono font-bold">
                Project Overview
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold font-heading text-white">
                The Brand Story & Location
              </h2>
              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                {project.overview}
              </p>
            </div>

            <div className="lg:col-span-6 space-y-4">
              <span className="text-xs uppercase tracking-widest text-[#703fed] font-mono font-bold">
                Aesthetic Framework
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold font-heading text-white">
                Creative Direction
              </h2>
              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                {project.creativeDirection}
              </p>
            </div>
          </div>

          {/* Challenge & Solution */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-8 rounded-3xl bg-[#0e0e1a]/80 border border-white/[0.08] space-y-3">
              <span className="text-xs uppercase tracking-widest text-zinc-400 font-mono font-bold">
                The Challenge
              </span>
              <h3 className="text-xl font-bold font-heading text-white">
                Overcoming Visual Ambiguity
              </h3>
              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                {project.challenge}
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-gradient-to-b from-[#1b1738] to-[#121224] border border-[#703fed]/40 space-y-3 shadow-[0_10px_30px_rgba(112,63,237,0.15)]">
              <span className="text-xs uppercase tracking-widest text-[#bfaeff] font-mono font-bold">
                The KODE Execution
              </span>
              <h3 className="text-xl font-bold font-heading text-white">
                Our Strategic Solution
              </h3>
              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                {project.solution}
              </p>
            </div>
          </div>

          {/* Production Gallery */}
          <div className="space-y-8">
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <span className="text-xs uppercase tracking-widest text-[#703fed] font-mono font-bold">
                Visual Artifacts
              </span>
              <h2 className="text-2xl sm:text-4xl font-bold font-heading text-white">
                Production Stills & Gallery
              </h2>
              <p className="text-xs sm:text-sm text-zinc-400">
                Pristine 4K camera frames capturing architecture, ambience, and landscape.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {project.gallery.map((img, idx) => (
                <div
                  key={idx}
                  className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-white/10 group bg-[#07070d]"
                >
                  <Image
                    src={img}
                    alt={`${project.title} frame ${idx + 1}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                    <span className="text-[11px] font-mono text-white">
                      Frame {idx + 1} &bull; {project.title}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Results Section */}
          {project.resultsPlaceholder && (
            <div className="p-8 sm:p-10 rounded-3xl bg-white/[0.02] border border-white/[0.08] space-y-3">
              <span className="text-xs uppercase tracking-widest text-[#703fed] font-mono font-bold">
                Impact & Deployment
              </span>
              <h3 className="text-xl font-bold font-heading text-white">
                Campaign Outcomes
              </h3>
              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                {project.resultsPlaceholder}
              </p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Box */}
      <section className="py-20 relative bg-gradient-to-b from-[#0e0e1f] to-[#07070d] border-t border-white/[0.08] text-center">
        <div className="max-w-3xl mx-auto px-4 space-y-6">
          <h2 className="text-3xl sm:text-4xl font-black font-heading text-white">
            Have a Similar Property or Campaign?
          </h2>
          <p className="text-sm text-zinc-300">
            Let&apos;s build a world-class visual story and lead engine for your brand.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={`/contact?service=${encodeURIComponent(project.category)}`}
              className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-[#703fed] hover:bg-[#8352ff] text-white font-bold text-sm shadow-[0_0_25px_rgba(112,63,237,0.5)] transition-all"
            >
              Start a Project
              <ArrowUpRight className="inline-block w-4 h-4 ml-1.5" />
            </a>
            <a
              href="https://wa.me/919746304568?text=Hello%20KODE%20Productions!%20I%20would%20like%20to%20discuss%20a%20project%20similar%20to%20your%20recent%20work."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-black font-bold text-sm transition-all shadow-[0_4px_15px_rgba(37,211,102,0.3)] flex items-center justify-center"
            >
              <MessageCircle className="w-4 h-4 mr-2" />
              Direct WhatsApp
            </a>
          </div>
        </div>
      </section>

      <FloatingWhatsApp />
      <Footer />
    </div>
  );
}

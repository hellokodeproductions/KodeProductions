"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Play, Filter } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import ProjectCard from "@/components/ProjectCard";
import VideoModal from "@/components/VideoModal";
import { projectsData, ProjectItem } from "@/data/projectsData";

export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState<string>("All Projects");
  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState({
    src: "/assets/videos/hero-cinematic.mp4",
    title: "KODE Productions Project Reel",
  });

  const categories = [
    "All Projects",
    "Resorts",
    "Hospitality",
    "Cafes & Restaurants",
    "Property",
    "Commercial Production",
  ];

  const filteredProjects =
    activeCategory === "All Projects"
      ? projectsData
      : projectsData.filter((p) => p.category === activeCategory);

  return (
    <div className="min-h-screen bg-[#07070d] text-white selection:bg-[#703fed] selection:text-white">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-36 pb-20 sm:pt-44 sm:pb-28 overflow-hidden">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-3/4 h-80 bg-[#703fed]/15 blur-[140px] pointer-events-none" />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-6">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-[#703fed] animate-pulse" />
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#bfaeff]">
              SELECTED PORTFOLIO &bull; CASE STUDIES
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-black font-heading tracking-tight text-white leading-tight">
            Our Work. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-[#d3c2ff] to-[#703fed]">
              Cinema & Business Impact.
            </span>
          </h1>

          <p className="max-w-2xl mx-auto text-base sm:text-lg text-zinc-300 leading-relaxed">
            Explore our visual productions and marketing systems for luxury resorts, boutique retreats, cafes, and property developments across South India.
          </p>
        </div>
      </section>

      {/* Category Filter Pills */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="flex items-center justify-start sm:justify-center overflow-x-auto pb-4 no-scrollbar">
          <div className="flex items-center space-x-2 p-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] backdrop-blur-md">
            {categories.map((cat) => {
              const isActive = cat === activeCategory;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
                    isActive
                      ? "bg-[#703fed] text-white shadow-[0_0_20px_rgba(112,63,237,0.5)]"
                      : "text-zinc-400 hover:text-white hover:bg-white/[0.05]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-32">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 sm:gap-10">
          {filteredProjects.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              layout={idx === 0 ? "featured" : "standard"}
            />
          ))}
        </div>
      </section>

      {/* Video Modal */}
      <VideoModal
        isOpen={videoModalOpen}
        onClose={() => setVideoModalOpen(false)}
        videoSrc={selectedVideo.src}
        title={selectedVideo.title}
      />

      <FloatingWhatsApp />
      <Footer />
    </div>
  );
}


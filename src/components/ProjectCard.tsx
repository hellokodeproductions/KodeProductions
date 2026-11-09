"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Play, MapPin } from "lucide-react";
import { ProjectItem } from "@/data/projectsData";
import VideoModal from "./VideoModal";

interface ProjectCardProps {
  project: ProjectItem;
  layout?: "standard" | "featured" | "compact";
}

export default function ProjectCard({ project, layout = "standard" }: ProjectCardProps) {
  const [videoOpen, setVideoOpen] = useState(false);

  return (
    <>
      <div
        className={`group relative rounded-3xl overflow-hidden bg-[#0c0c17] border border-white/[0.08] hover:border-[#703fed]/50 transition-all duration-500 flex flex-col justify-between ${
          layout === "featured" ? "lg:col-span-2" : ""
        }`}
      >
        {/* Media Container */}
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#07070d]">
          <Image
            src={project.coverImage}
            alt={project.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />

          {/* Dark Overlay Gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0c0c17] via-transparent to-black/30" />

          {/* Badges Top Left & Right */}
          <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
            <span className="text-[11px] font-mono uppercase tracking-wider font-semibold px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-white border border-white/10">
              {project.category}
            </span>

            {project.videoSrc && (
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setVideoOpen(true);
                }}
                className="flex items-center space-x-1.5 px-3 py-1 rounded-full bg-[#703fed] hover:bg-[#8352ff] text-white text-[11px] font-semibold transition-all shadow-[0_0_15px_rgba(112,63,237,0.5)]"
              >
                <Play className="w-3 h-3 fill-white" />
                <span>Watch Reel</span>
              </button>
            )}
          </div>

          {/* Location Bottom Right in Image */}
          <div className="absolute bottom-3 right-4 z-10 flex items-center space-x-1 text-xs text-white/90 bg-black/50 backdrop-blur-sm px-2.5 py-1 rounded-full">
            <MapPin className="w-3 h-3 text-[#703fed]" />
            <span>{project.location}</span>
          </div>
        </div>

        {/* Content Container */}
        <div className="p-6 sm:p-7 flex flex-col justify-between flex-1 space-y-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase tracking-wider text-[#bfaeff] font-mono">
                {project.client}
              </span>
              <span className="text-xs text-zinc-500 font-mono">{project.year}</span>
            </div>

            <h3 className="text-xl sm:text-2xl font-bold text-white font-heading group-hover:text-[#bfaeff] transition-colors">
              {project.title}
            </h3>

            <p className="text-xs sm:text-sm text-zinc-400 line-clamp-2 leading-relaxed">
              {project.shortDescription}
            </p>
          </div>

          {/* Services Tags */}
          <div className="pt-2 border-t border-white/[0.06] flex items-center justify-between">
            <div className="flex flex-wrap gap-1.5">
              {project.servicesProvided.slice(0, 2).map((srv) => (
                <span
                  key={srv}
                  className="text-[10px] sm:text-[11px] px-2 py-0.5 rounded bg-white/[0.04] text-zinc-300 border border-white/[0.05]"
                >
                  {srv}
                </span>
              ))}
              {project.servicesProvided.length > 2 && (
                <span className="text-[10px] sm:text-[11px] px-2 py-0.5 rounded bg-white/[0.02] text-zinc-500">
                  +{project.servicesProvided.length - 2} more
                </span>
              )}
            </div>

            <a
              href={`/projects/${project.slug}`}
              className="inline-flex items-center text-xs font-semibold text-[#703fed] group-hover:text-white transition-colors"
            >
              Case Study
              <ArrowUpRight className="w-3.5 h-3.5 ml-1 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>
      </div>

      {project.videoSrc && (
        <VideoModal
          isOpen={videoOpen}
          onClose={() => setVideoOpen(false)}
          videoSrc={project.videoSrc}
          title={`${project.title} — Video Reel`}
        />
      )}
    </>
  );
}


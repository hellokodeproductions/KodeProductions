import React from "react";
import Image from "next/image";
import { ArrowUpRight, Check } from "lucide-react";
import { ServiceItem } from "@/data/servicesData";

interface ServiceCardProps {
  service: ServiceItem;
}

export default function ServiceCard({ service }: ServiceCardProps) {
  return (
    <div className="group relative rounded-3xl overflow-hidden bg-[#0c0c18] border border-white/[0.08] hover:border-[#703fed]/60 transition-all duration-500 flex flex-col justify-between hover:shadow-[0_15px_50px_rgba(112,63,237,0.2)]">
      {/* Background Image / Ambient Header */}
      <div className="relative h-48 w-full overflow-hidden bg-[#07070d]">
        <Image
          src={service.heroImage}
          alt={service.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover opacity-60 group-hover:opacity-85 transition-all duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0c0c18] via-[#0c0c18]/40 to-transparent" />

        {/* Code Badge */}
        <div className="absolute top-4 left-4 z-10">
          <span className="font-mono text-xs font-bold px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-[#bfaeff] border border-white/10">
            {service.code}
          </span>
        </div>

        {/* Subtitle tag */}
        <div className="absolute bottom-3 left-4 right-4 z-10">
          <p className="text-[11px] uppercase tracking-wider text-[#bfaeff] font-mono">
            {service.subtitle}
          </p>
          <h3 className="text-2xl font-bold text-white font-heading tracking-wide">
            {service.title}
          </h3>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 sm:p-7 flex flex-col justify-between flex-1 space-y-5">
        <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
          {service.shortDescription}
        </p>

        {/* Key Deliverables Preview */}
        <div className="space-y-2 py-3 border-y border-white/[0.06]">
          {service.deliverables.slice(0, 3).map((item, idx) => (
            <div key={idx} className="flex items-start text-xs text-zinc-400">
              <Check className="w-3.5 h-3.5 text-[#703fed] shrink-0 mr-2 mt-0.5" />
              <span className="line-clamp-1">{item}</span>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="pt-1">
          <a
            href={`/services/${service.slug}`}
            className="inline-flex items-center justify-between w-full py-3 px-4 rounded-xl bg-white/[0.04] group-hover:bg-[#703fed] text-xs font-semibold text-white transition-all duration-300 border border-white/[0.08] group-hover:border-[#703fed]"
          >
            <span>Explore {service.title}</span>
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </div>
  );
}


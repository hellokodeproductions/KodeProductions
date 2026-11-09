import React from "react";
import Image from "next/image";
import type { Metadata } from "next";
import {
  ArrowUpRight,
  Sparkles,
  Film,
  Target,
  Compass,
  Layers,
  Award,
  CheckCircle2,
  Mail,
  Phone,
  MapPin,
  TrendingUp,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import { founderData, teamMembers } from "@/data/teamData";
import { testimonialsData } from "@/data/testimonialsData";

export const metadata: Metadata = {
  title: "About Us — KODE PRODUCTIONS | The House of Creatives",
  description:
    "We are a creative production and marketing agency bringing ideas, people, and strategy together under one roof. Learn about our story, founder, values, and philosophy.",
};

export default function AboutPage() {
  const values = [
    {
      title: "Creativity",
      desc: "We look beyond ordinary templates. Every frame, script, and visual is custom-crafted to stand out.",
    },
    {
      title: "Innovation",
      desc: "Leveraging 4K cinema cameras, aerial drone mapping, and modern digital platforms to push boundaries.",
    },
    {
      title: "Strategy",
      desc: "Great art is hollow without purpose. Every production is built around measurable commercial goals.",
    },
    {
      title: "Collaboration",
      desc: "We work as an extension of your leadership team, deeply understanding your property and brand DNA.",
    },
    {
      title: "Execution",
      desc: "Obsessive attention to detail in lighting, sound design, color grading, and ad funnel deployment.",
    },
    {
      title: "Growth",
      desc: "Our ultimate metric is your success—increasing inquiries, direct bookings, and business equity.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#07070d] text-white selection:bg-[#703fed] selection:text-white">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-36 pb-20 sm:pt-44 sm:pb-28 overflow-hidden">
        {/* Ambient Glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-3/4 h-80 bg-[#703fed]/15 blur-[140px] pointer-events-none" />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-6">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-[#703fed] animate-pulse" />
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#bfaeff]">
              ABOUT KODE PRODUCTIONS
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-black font-heading tracking-tight text-white leading-tight">
            We Are KODE. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-[#d3c2ff] to-[#703fed]">
              The House of Creatives.
            </span>
          </h1>

          <p className="max-w-2xl mx-auto text-base sm:text-lg text-zinc-300 leading-relaxed">
            We are a creative production and marketing agency bringing ideas, people, and strategy together to create meaningful brand experiences and business growth.
          </p>
        </div>
      </section>

      {/* Behind The Scenes Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="relative aspect-[21/9] w-full rounded-3xl overflow-hidden border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.6)]">
          <Image
            src="/assets/brand/brand-page-3.jpg"
            alt="KODE Productions Filmmaking Environment"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#07070d] via-transparent to-black/30" />
          <div className="absolute bottom-6 left-6 sm:bottom-10 sm:left-10 z-10 space-y-1">
            <p className="text-xs uppercase tracking-widest text-[#bfaeff] font-mono font-semibold">
              Behind The Scenes &bull; Cinema Equipment
            </p>
            <h3 className="text-xl sm:text-3xl font-bold font-heading text-white">
              Where Cinema Meets Commercial Strategy.
            </h3>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 sm:py-28 relative bg-[#090913] border-t border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 space-y-4">
              <span className="text-xs uppercase tracking-widest text-[#703fed] font-mono font-bold">
                Origin & Purpose
              </span>
              <h2 className="text-3xl sm:text-5xl font-black font-heading text-white leading-tight">
                Built Around One Belief: <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-[#bfaeff] to-[#703fed]">
                  Creative Work Must Create Impact.
                </span>
              </h2>
            </div>

            <div className="lg:col-span-7 space-y-6 text-zinc-300 text-sm sm:text-base leading-relaxed">
              <p>
                KODE Productions was established with a clear mandate: to bridge the vast gap between aesthetic filmmaking and commercial business outcomes. Too many creative agencies produce beautiful visuals that fail to generate inquiries, while traditional marketing firms run ads without the compelling visual storytelling required to command attention.
              </p>
              <p>
                We bring together creative thinkers, cinema camera operators, drone pilots, and performance marketing strategists under one roof. From the first conceptual storyboard to the final paid ad conversion campaign, our work is engineered with purpose.
              </p>
              <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/[0.08] flex items-start space-x-4">
                <Sparkles className="w-6 h-6 text-[#703fed] shrink-0 mt-1" />
                <div className="space-y-1">
                  <h4 className="text-sm font-bold text-white font-heading">
                    The Hospitality Specialization
                  </h4>
                  <p className="text-xs text-zinc-400 leading-relaxed">
                    Over the years, we recognized that resorts, luxury retreats, and boutique hotels have unique visual storytelling needs. We specialize in turning mist-covered landscapes, architectural details, and guest moments into booking magnet systems.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Founder Section */}
      <section className="py-24 sm:py-32 relative bg-[#0c0c18] border-t border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Founder Portrait with Editorial Treatment */}
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/5] rounded-3xl overflow-hidden border-2 border-white/10 shadow-[0_20px_50px_rgba(112,63,237,0.2)] group">
                <Image
                  src={founderData.image}
                  alt={founderData.name}
                  fill
                  className="object-cover grayscale contrast-110 group-hover:grayscale-0 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0c0c18] via-transparent to-transparent opacity-80" />
                
                {/* Overlay Badge */}
                <div className="absolute bottom-6 left-6 right-6 z-10">
                  <p className="text-xs font-mono uppercase tracking-wider text-[#bfaeff]">
                    Leadership
                  </p>
                  <h3 className="text-2xl font-bold font-heading text-white">
                    {founderData.name}
                  </h3>
                  <p className="text-xs text-zinc-400 font-mono">
                    {founderData.role}
                  </p>
                </div>
              </div>
            </div>

            {/* Founder Message & Editorial Text */}
            <div className="lg:col-span-7 space-y-6">
              <span className="text-xs uppercase tracking-widest text-[#703fed] font-mono font-bold">
                Founder&apos;s Perspective
              </span>
              <h2 className="text-3xl sm:text-5xl font-black font-heading text-white leading-tight">
                {founderData.headline}
              </h2>
              
              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                {founderData.bio}
              </p>

              <blockquote className="p-6 rounded-2xl bg-white/[0.03] border-l-4 border-[#703fed] text-sm sm:text-base text-zinc-200 italic leading-relaxed">
                &ldquo;{founderData.vision}&rdquo;
              </blockquote>

              <div className="pt-4 flex flex-wrap gap-6 text-xs text-zinc-400 font-mono border-t border-white/[0.08]">
                <div className="flex items-center space-x-2">
                  <Mail className="w-3.5 h-3.5 text-[#703fed]" />
                  <span>{founderData.email}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Phone className="w-3.5 h-3.5 text-[#703fed]" />
                  <span>{founderData.phone}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <MapPin className="w-3.5 h-3.5 text-[#703fed]" />
                  <span>{founderData.location}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Philosophy */}
      <section className="py-24 sm:py-32 relative bg-[#07070d] border-t border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <span className="text-xs uppercase tracking-widest text-[#703fed] font-mono font-bold">
              Our Core Philosophy
            </span>
            <h2 className="text-3xl sm:text-5xl font-black font-heading text-white">
              We Create. We Connect. We Convert.
            </h2>
            <p className="text-sm sm:text-base text-zinc-400">
              The three non-negotiable stages that govern every creative campaign we deliver.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-3xl bg-[#0f0f1e]/80 border border-white/[0.08] space-y-4">
              <span className="font-mono text-3xl font-black text-[#703fed]">01</span>
              <h3 className="text-2xl font-bold font-heading text-white">WE CREATE</h3>
              <p className="text-xs uppercase tracking-wider text-[#bfaeff] font-mono">
                Cinematic Production
              </p>
              <p className="text-sm text-zinc-400 leading-relaxed">
                We craft visual narratives that capture attention instantly. Professional resort and hospitality photography, high-altitude drone passes, room architecture, and films that showcase your property at its absolute best.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-[#0f0f1e]/80 border border-white/[0.08] space-y-4">
              <span className="font-mono text-3xl font-black text-[#8c5ff8]">02</span>
              <h3 className="text-2xl font-bold font-heading text-white">WE CONNECT</h3>
              <p className="text-xs uppercase tracking-wider text-[#bfaeff] font-mono">
                Brand & Community
              </p>
              <p className="text-sm text-zinc-400 leading-relaxed">
                Attention is meaningless if it does not reach the right audience. We build cohesive social media content calendars, aesthetic Instagram feeds, and responsive digital website platforms that build genuine trust.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-[#0f0f1e]/80 border border-white/[0.08] space-y-4">
              <span className="font-mono text-3xl font-black text-[#bfaeff]">03</span>
              <h3 className="text-2xl font-bold font-heading text-white">WE CONVERT</h3>
              <p className="text-xs uppercase tracking-wider text-[#bfaeff] font-mono">
                Performance Growth
              </p>
              <p className="text-sm text-zinc-400 leading-relaxed">
                We turn viewers into paying guests. Through targeted Meta and Google ad funnels, WhatsApp lead generation, and conversion tracking, we generate measurable direct bookings and business revenue.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-24 sm:py-32 relative bg-[#090913] border-t border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <span className="text-xs uppercase tracking-widest text-[#703fed] font-mono font-bold">
              The Guiding Principles
            </span>
            <h2 className="text-3xl sm:text-5xl font-black font-heading text-white">
              Our Core Values.
            </h2>
            <p className="text-sm sm:text-base text-zinc-400">
              The ethical and artistic standards we hold ourselves to every single day.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((v, i) => (
              <div
                key={v.title}
                className="p-6 rounded-2xl bg-white/[0.02] border border-white/[0.06] hover:border-[#703fed]/40 transition-all space-y-2"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold font-heading text-white">
                    {v.title}
                  </h3>
                  <span className="text-xs font-mono text-zinc-600">0{i + 1}</span>
                </div>
                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                  {v.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Client Relationships */}
      <section className="py-24 sm:py-32 relative bg-[#07070d] border-t border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-12">
          <div className="space-y-3 max-w-2xl mx-auto">
            <span className="text-xs uppercase tracking-widest text-[#703fed] font-mono font-bold">
              Verified Client Partners
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-white">
              Trusted by Premier Properties & Businesses
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 items-center">
            <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/[0.06] text-center space-y-1">
              <p className="text-base font-bold text-white font-heading">Amber Resort</p>
              <p className="text-xs text-zinc-500 font-mono">Wayanad, Kerala</p>
            </div>
            <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/[0.06] text-center space-y-1">
              <p className="text-base font-bold text-white font-heading">Silent Slopes</p>
              <p className="text-xs text-zinc-500 font-mono">Western Ghats</p>
            </div>
            <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/[0.06] text-center space-y-1">
              <p className="text-base font-bold text-white font-heading">Terrawoods Living</p>
              <p className="text-xs text-zinc-500 font-mono">Luxury Real Estate</p>
            </div>
            <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/[0.06] text-center space-y-1">
              <p className="text-base font-bold text-white font-heading">Allison Resort</p>
              <p className="text-xs text-zinc-500 font-mono">Hospitality Group</p>
            </div>
          </div>
        </div>
      </section>

      <FloatingWhatsApp />
      <Footer />
    </div>
  );
}


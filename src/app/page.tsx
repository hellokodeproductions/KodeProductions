"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  Play,
  Sparkles,
  ChevronDown,
  Layers,
  Target,
  Compass,
  Film,
  BarChart3,
  CheckCircle2,
  Phone,
  MessageCircle,
  Building2,
  UtensilsCrossed,
  Home,
  Briefcase,
  Star,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import VideoModal from "@/components/VideoModal";
import ProjectCard from "@/components/ProjectCard";
import ServiceCard from "@/components/ServiceCard";
import PricingSection from "@/components/PricingSection";
import HeroSection from "@/components/HeroSection";
import RwHero from "@/components/RwHero";
import RwClients from "@/components/RwClients";
import LogoMarquee from "@/components/LogoMarquee";
import MetricsCounter from "@/components/MetricsCounter";
import BentoGrowthEngine from "@/components/BentoGrowthEngine";
import DirectBookingCalculator from "@/components/DirectBookingCalculator";
import { servicesData } from "@/data/servicesData";
import { projectsData } from "@/data/projectsData";
import { testimonialsData } from "@/data/testimonialsData";

export default function HomePage() {
  const [showreelOpen, setShowreelOpen] = useState(false);
  const [projectFilter, setProjectFilter] = useState("All");

  const industries = [
    {
      number: "01",
      title: "Resorts & Hospitality",
      tagline: "Primary Specialization",
      description:
        "Luxury resort photography, cinematic films, social media content, promotional campaigns and direct lead generation funnels.",
      image: "/assets/projects/amber-resort/DSC07010.jpg",
      href: "/services/resort-hospitality-production",
    },
    {
      number: "02",
      title: "Cafes & Restaurants",
      tagline: "Culinary & Dining",
      description:
        "Artisanal food photography, cafe films, promotional reels, and local performance marketing that drives daily footfall.",
      image: "/assets/projects/cafes/cafe-ambience.jpg",
      href: "/pricing#cafe-production",
    },
    {
      number: "03",
      title: "Real Estate & Property",
      tagline: "Architectural & Drone",
      description:
        "Property photography, 4K drone cinematography, virtual tours, luxury brochures and high-net-worth buyer targeting.",
      image: "/assets/projects/property/terrawoods-1.jpg",
      href: "/projects/terrawoods-estate",
    },
    {
      number: "04",
      title: "Lifestyle & Brands",
      tagline: "Creative Storytelling",
      description:
        "Creative production, brand storytelling, social media campaigns, and digital commerce experiences built for scale.",
      image: "/assets/brand/brand-page-7.jpg",
      href: "/services/branding-creative-strategy",
    },
  ];

  const pillars = [
    {
      number: "01",
      title: "CREATE",
      subtitle: "Creative Production",
      description:
        "Resort photography, cinema-grade 4K films, aerial drone videography, and evocative storytelling that captures attention.",
      icon: Film,
      accent: "#703fed",
    },
    {
      number: "02",
      title: "CONNECT",
      subtitle: "Brand & Digital Presence",
      description:
        "Strategic branding, cohesive visual identities, high-engagement social media management, and custom responsive web platforms.",
      icon: Layers,
      accent: "#8c5ff8",
    },
    {
      number: "03",
      title: "CONVERT",
      subtitle: "Performance Growth",
      description:
        "Meta Ads, Google advertising funnels, conversion tracking, and lead generation systems designed to maximize direct bookings.",
      icon: Target,
      accent: "#bfaeff",
    },
  ];

  const whyKodePoints = [
    {
      number: "01",
      title: "Creative Thinking",
      description:
        "We create visual experiences that make brands memorable, distinct, and impossible to scroll past.",
      icon: Sparkles,
    },
    {
      number: "02",
      title: "Production Excellence",
      description:
        "We produce cinema-grade content with meticulous attention to lighting, sound design, and architectural detail.",
      icon: Film,
    },
    {
      number: "03",
      title: "Marketing Strategy",
      description:
        "We build creative campaigns rooted in hard business objectives, target audience insights, and booking cycles.",
      icon: Compass,
    },
    {
      number: "04",
      title: "Performance Focus",
      description:
        "We focus on real inquiries, verified leads, and measurable sales growth rather than vanity follower metrics.",
      icon: BarChart3,
    },
    {
      number: "05",
      title: "Integrated Execution",
      description:
        "Production, branding, website development, and paid ads all operate seamlessly under one unified creative roof.",
      icon: Layers,
    },
  ];

  const processSteps = [
    {
      step: "01",
      title: "Discover",
      description:
        "We dive deep into your property, guest demographic, unique selling propositions, and business goals.",
    },
    {
      step: "02",
      title: "Strategize",
      description:
        "We construct the visual storyboard, shoot schedule, ad funnel architecture, and distribution plan.",
    },
    {
      step: "03",
      title: "Create",
      description:
        "Our cinema camera crew, drone pilots, and stylists execute high-precision production on location.",
    },
    {
      step: "04",
      title: "Execute",
      description:
        "We roll out color-graded films, social reels, high-converting ad funnels, and digital experiences.",
    },
    {
      step: "05",
      title: "Optimize",
      description:
        "We continuously analyze ad metrics, lead conversion costs, and content engagement to scale results.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#07070d] text-white selection:bg-[#703fed] selection:text-white relative">
      <Navbar />

      {/* THE REACH: INTERACTIVE WEBGL SIGNAL HERO (REACHWISE / FRAMER ARCHITECTURE) */}
      <RwHero
        heading="Get seen by|the *right crowd.*"
        subCopy="KODE Productions is a creative production and marketing agency. We run resort storytelling, cinematic films, and direct performance funnels that bring high-value guests straight to your door."
        eyebrow="Now booking Q1/Q2 2026 · Limited production slots"
        primary="Book a strategy call"
        primaryLink="/contact"
        secondary="Explore Selected Work"
        secondaryLink="/#featured-work"
        counterLabel="Guests reached for clients this month"
        counterStart={1482900}
      />

      {/* CONTINUOUS LOGO MARQUEE (GROWDIO STYLE) */}
      <LogoMarquee />

      {/* 4-COLUMN HIGH-IMPACT METRICS STRIP (GROWDIO & OVERTAKE STYLE) */}
      <MetricsCounter />

      {/* THE RADAR: INTERACTIVE SONAR CLIENT SCOPE (REACHWISE BENCHMARK) */}
      <RwClients
        eyebrow="(02) CLIENT RADAR"
        heading="40+ luxury resorts & brands|*on our radar*."
        line="From luxury pool villas in Wayanad to artisanal cafes and high-net-worth real estate groups. Every one of them partnered with KODE to command attention and capture direct bookings."
        clientsCount="40+"
        ratingLine="★ 4.9 · 140+ verified client reviews"
        clients="Amber Resort, Silent Slopes, Terrawoods, Cafe Mocha, Grand Pavilion, Lumina Studios, Vythiri Woods, Rainforest Villa, Zest Dining, Pepper Trail"
        badges="+340%;+1.4M views;6.8× ROAS;+212%;₹48k/booking;92 leads;+180%;4.2×;+94%;+120k"
        rings="Wayanad;Kerala;South India;National"
        readout="Last ping"
      />

      {/* SECTION 02 — INTRODUCTION / BRAND STATEMENT */}
      <section className="py-24 sm:py-32 relative border-t border-white/[0.06] bg-[#090913]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4 mb-16">
            <span className="text-xs uppercase tracking-widest text-[#703fed] font-mono font-bold">
              Brand Positioning &bull; The KODE Standard
            </span>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight font-heading leading-tight text-white">
              More Than Just Creative. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-[#bfaeff] to-[#703fed]">
                Built for Business Growth.
              </span>
            </h2>
            <p className="text-base sm:text-lg text-zinc-300 leading-relaxed pt-2">
              At KODE Productions, we believe great creative work should do more than capture attention. We bring together production, branding, digital marketing, and performance strategy to help businesses build stronger identities, connect with the right audiences, and turn attention into measurable business opportunities.
            </p>
            <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
              From cinematic resort storytelling to high-return paid lead campaigns, we create systems that move businesses forward.
            </p>
          </div>

          {/* Three Animated Pillars */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {pillars.map((pillar) => {
              const IconComp = pillar.icon;
              return (
                <div
                  key={pillar.number}
                  className="luxury-card group relative p-8 sm:p-9 rounded-[32px] flex flex-col justify-between space-y-6"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-3xl font-black text-white/20 group-hover:text-[#703fed] transition-colors">
                        {pillar.number}
                      </span>
                      <div className="w-12 h-12 rounded-2xl bg-[#703fed]/15 border border-[#703fed]/30 flex items-center justify-center text-[#bfaeff] group-hover:scale-110 transition-transform">
                        <IconComp className="w-6 h-6" />
                      </div>
                    </div>
                    <div className="space-y-1">
                      <h3 className="text-2xl sm:text-3xl font-black text-white font-heading tracking-wide">
                        {pillar.title}
                      </h3>
                      <p className="text-xs uppercase tracking-[0.2em] text-[#bfaeff] font-mono">
                        {pillar.subtitle}
                      </p>
                    </div>
                    <p className="text-sm text-zinc-300 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                  <div className="pt-6 border-t border-white/[0.06] flex items-center text-xs font-semibold text-[#703fed] group-hover:text-white transition-colors">
                    <span>Explore pillar</span>
                    <ArrowUpRight className="w-3.5 h-3.5 ml-1 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* THE VIRAL & GROWTH ENGINE (VIRAL SMA & OVERTAKE HYBRID BENTO) */}
      <BentoGrowthEngine />

      {/* DIRECT BOOKING COMMISSION RECOVERY CALCULATOR */}
      <section className="py-12 relative bg-[#05050a] border-b border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <DirectBookingCalculator />
        </div>
      </section>

      {/* SECTION 03 — FEATURED INDUSTRIES */}
      <section className="py-24 sm:py-32 relative bg-[#07070d] border-t border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="space-y-3 max-w-2xl">
              <span className="text-xs uppercase tracking-widest text-[#703fed] font-mono font-bold">
                Specialized Market Focus
              </span>
              <h2 className="text-3xl sm:text-5xl font-black tracking-tight font-heading text-white">
                Industries We Help Grow.
              </h2>
              <p className="text-sm sm:text-base text-zinc-400">
                Tailored visual storytelling and direct inquiry funnels engineered specifically for your commercial sector.
              </p>
            </div>
            <a
              href="/services"
              className="inline-flex items-center text-xs sm:text-sm font-semibold text-[#bfaeff] hover:text-white transition-colors"
            >
              <span>Explore all service divisions</span>
              <ArrowUpRight className="w-4 h-4 ml-1.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {industries.map((ind) => (
              <a
                key={ind.number}
                href={ind.href}
                className="group relative rounded-3xl overflow-hidden bg-[#0c0c18] border border-white/[0.08] hover:border-[#703fed]/60 transition-all duration-500 flex flex-col justify-between aspect-[3/4] p-6"
              >
                {/* Background Image */}
                <Image
                  src={ind.image}
                  alt={ind.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 25vw"
                  className="object-cover opacity-50 group-hover:opacity-75 transition-all duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#07070d] via-[#07070d]/60 to-black/20" />

                {/* Top Number & Tagline */}
                <div className="relative z-10 flex items-center justify-between">
                  <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-md bg-black/60 backdrop-blur-md text-[#bfaeff] border border-white/10">
                    {ind.number}
                  </span>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-300 bg-white/[0.06] backdrop-blur-md px-2.5 py-1 rounded-full border border-white/10">
                    {ind.tagline}
                  </span>
                </div>

                {/* Bottom Content */}
                <div className="relative z-10 space-y-2">
                  <h3 className="text-xl sm:text-2xl font-bold text-white font-heading group-hover:text-[#bfaeff] transition-colors">
                    {ind.title}
                  </h3>
                  <p className="text-xs text-zinc-300 line-clamp-3 leading-relaxed">
                    {ind.description}
                  </p>
                  <div className="pt-2 flex items-center text-xs font-semibold text-[#703fed] group-hover:text-white transition-colors">
                    <span>View packages</span>
                    <ArrowUpRight className="w-3.5 h-3.5 ml-1 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 04 — OUR SERVICES */}
      <section className="py-24 sm:py-32 relative bg-[#090913] border-t border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <span className="text-xs uppercase tracking-widest text-[#703fed] font-mono font-bold">
              Comprehensive Service Architecture
            </span>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight font-heading text-white">
              Everything Your Brand Needs to Grow.
            </h2>
            <p className="text-sm sm:text-base text-zinc-400">
              Six specialized divisions bringing together cinema production, growth marketing, social community, and digital platforms.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {servicesData.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 05 — FEATURED PROJECTS */}
      <section
        id="featured-work"
        className="py-24 sm:py-32 relative bg-[#07070d] border-t border-white/[0.06]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
            <div className="space-y-3 max-w-2xl">
              <span className="text-xs uppercase tracking-widest text-[#703fed] font-mono font-bold">
                Portfolio Showcase
              </span>
              <h2 className="text-3xl sm:text-5xl font-black tracking-tight font-heading text-white">
                Selected Work. Real Stories.
              </h2>
              <p className="text-sm sm:text-base text-zinc-400">
                Explore our production work for Amber Resort, Silent Slopes, Terrawoods, and premier hospitality destinations.
              </p>
            </div>
            <a
              href="/projects"
              className="inline-flex items-center px-6 py-3 rounded-full bg-white/[0.06] hover:bg-white/[0.12] text-xs sm:text-sm font-semibold text-white border border-white/10 transition-all self-start md:self-end"
            >
              <span>View All Projects</span>
              <ArrowUpRight className="w-4 h-4 ml-1.5 text-[#703fed]" />
            </a>
          </div>

          {/* Interactive Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-2.5 mb-12">
            {[
              { label: "All Works", value: "All" },
              { label: "Resorts & Hospitality", value: "Resorts" },
              { label: "Cafes & Dining", value: "Cafes" },
              { label: "Property & Estates", value: "Property" },
            ].map((cat) => {
              const active = projectFilter === cat.value;
              return (
                <button
                  key={cat.value}
                  type="button"
                  onClick={() => setProjectFilter(cat.value)}
                  className={`px-5 py-2.5 rounded-full text-xs font-semibold tracking-wide transition-all duration-300 font-mono ${
                    active
                      ? "bg-[#703fed] text-white shadow-[0_0_20px_rgba(112,63,237,0.45)] border border-[#8352ff]"
                      : "bg-white/[0.04] text-zinc-400 hover:text-white hover:bg-white/[0.08] border border-white/[0.08]"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
            {projectsData
              .filter((proj) => {
                if (projectFilter === "All") return true;
                if (projectFilter === "Resorts")
                  return proj.category === "Resorts" || proj.category === "Hospitality";
                if (projectFilter === "Cafes")
                  return proj.category === "Cafes & Restaurants";
                if (projectFilter === "Property") return proj.category === "Property";
                return true;
              })
              .slice(0, 4)
              .map((proj, idx) => (
                <ProjectCard
                  key={proj.id}
                  project={proj}
                  layout={idx === 0 ? "featured" : "standard"}
                />
              ))}
          </div>
        </div>
      </section>

      {/* SECTION 06 — WHY KODE? */}
      <section className="py-24 sm:py-32 relative bg-[#0a0a14] border-t border-white/[0.06] overflow-hidden">
        {/* Large Central K Symbol Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] opacity-[0.04] pointer-events-none select-none">
          <Image
            src="/assets/brand/kode-symbol.svg"
            alt=""
            fill
            className="object-contain"
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <span className="text-xs uppercase tracking-widest text-[#703fed] font-mono font-bold">
              The KODE Advantage
            </span>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight font-heading text-white">
              One Creative Partner. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-[#bfaeff] to-[#703fed]">
                Multiple Growth Solutions.
              </span>
            </h2>
            <p className="text-sm sm:text-base text-zinc-400">
              Why leading resort owners, property groups, and entrepreneurs trust KODE Productions to build and scale their brand equity.
            </p>
          </div>

          {/* Asymmetric 3+2 Bento Grid for the 5 Advantages */}
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {whyKodePoints.slice(0, 3).map((item) => {
                const IconComp = item.icon;
                return (
                  <div
                    key={item.number}
                    className="luxury-card rounded-3xl p-7 flex flex-col justify-between space-y-5 group"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="w-11 h-11 rounded-2xl bg-[#703fed]/15 border border-[#703fed]/30 flex items-center justify-center text-[#bfaeff] group-hover:scale-110 transition-transform">
                          <IconComp className="w-5 h-5" />
                        </div>
                        <span className="text-xs font-mono text-zinc-500 font-bold">
                          {item.number}
                        </span>
                      </div>
                      <h3 className="text-xl font-bold text-white font-heading group-hover:text-[#bfaeff] transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {whyKodePoints.slice(3, 5).map((item) => {
                const IconComp = item.icon;
                return (
                  <div
                    key={item.number}
                    className="luxury-card rounded-3xl p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6 group"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center space-x-3">
                        <span className="text-xs font-mono text-[#bfaeff] font-bold">
                          {item.number}
                        </span>
                        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading group-hover:text-[#bfaeff] transition-colors">
                          {item.title}
                        </h3>
                      </div>
                      <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed max-w-lg">
                        {item.description}
                      </p>
                    </div>
                    <div className="w-14 h-14 rounded-2xl bg-[#703fed]/15 border border-[#703fed]/30 flex items-center justify-center text-[#bfaeff] shrink-0 group-hover:scale-110 transition-transform">
                      <IconComp className="w-7 h-7" />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 07 — OUR PROCESS */}
      <section className="py-24 sm:py-32 relative bg-[#07070d] border-t border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <span className="text-xs uppercase tracking-widest text-[#703fed] font-mono font-bold">
              Execution Roadmap
            </span>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight font-heading text-white">
              From First Idea to Real Impact.
            </h2>
            <p className="text-sm sm:text-base text-zinc-400">
              A transparent, 5-step methodology built to ensure zero creative ambiguity and maximum return on investment.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {processSteps.map((p, idx) => (
              <div
                key={p.step}
                className="relative rounded-2xl p-6 bg-white/[0.02] border border-white/[0.06] hover:border-[#703fed]/40 transition-all space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-black font-mono text-[#703fed]">
                    {p.step}
                  </span>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-500">
                    Step {idx + 1}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-white font-heading">
                  {p.title}
                </h3>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  {p.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 08 — RESULTS & CASE STUDIES */}
      <section className="py-24 sm:py-32 relative bg-[#090913] border-t border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4 mb-16">
            <span className="text-xs uppercase tracking-widest text-[#703fed] font-mono font-bold">
              Measurable Business Impact
            </span>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight font-heading text-white">
              Creative Work. Business Impact.
            </h2>
            <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
              We track the metrics that actually matter to hospitality businesses: direct inquiries, calendar occupancy, booking inquiry volume, and reduced OTA commission reliance.
            </p>
          </div>

          {/* Featured Case Study Card: Amber Resort */}
          <div className="rounded-3xl overflow-hidden bg-[#0e0e1a] border border-white/[0.08] grid grid-cols-1 lg:grid-cols-12 shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
            <div className="relative lg:col-span-6 min-h-[360px] lg:min-h-[480px]">
              <Image
                src="/assets/projects/amber-resort/DSC07010.jpg"
                alt="Amber Resort Wayanad Production"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0e0e1a] via-transparent to-transparent lg:hidden" />
              <div className="absolute top-4 left-4 z-10 px-3.5 py-1.5 rounded-full bg-black/60 backdrop-blur-md text-xs font-mono text-[#bfaeff] border border-white/10">
                Flagship Case Study &bull; Wayanad
              </div>
            </div>

            <div className="lg:col-span-6 p-8 sm:p-12 flex flex-col justify-between space-y-8">
              <div className="space-y-4">
                <span className="text-xs uppercase tracking-widest text-[#703fed] font-mono font-bold">
                  Resort & Hospitality Production
                </span>
                <h3 className="text-2xl sm:text-4xl font-black text-white font-heading">
                  Amber Resort — Wayanad
                </h3>
                <p className="text-sm text-zinc-300 leading-relaxed">
                  How a comprehensive 4K drone, villa architecture, and short-form reel campaign transformed guest perception and drove direct booking momentum for an upscale Wayanad eco-resort.
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4 border-t border-white/[0.08]">
                  <div className="space-y-1">
                    <p className="text-[11px] font-mono uppercase text-zinc-500">Deliverables</p>
                    <p className="text-xs sm:text-sm font-bold text-white">90+ Edited Photos</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[11px] font-mono uppercase text-zinc-500">Video Content</p>
                    <p className="text-xs sm:text-sm font-bold text-white">3 Reels + 4K Film</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[11px] font-mono uppercase text-zinc-500">Aerial Survey</p>
                    <p className="text-xs sm:text-sm font-bold text-white">Licensed 4K Drone</p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-4">
                <a
                  href="/projects/amber-resort-wayanad"
                  className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 rounded-full bg-[#703fed] hover:bg-[#8352ff] text-white text-xs sm:text-sm font-semibold transition-all shadow-[0_0_20px_rgba(112,63,237,0.4)]"
                >
                  <span>Read Full Case Study</span>
                  <ArrowUpRight className="w-4 h-4 ml-1.5" />
                </a>
                <button
                  type="button"
                  onClick={() => setShowreelOpen(true)}
                  className="w-full sm:w-auto inline-flex items-center justify-center px-5 py-3 rounded-full bg-white/[0.05] hover:bg-white/[0.1] text-zinc-300 text-xs font-medium border border-white/[0.08] transition-colors"
                >
                  <Play className="w-3.5 h-3.5 mr-2 text-[#703fed]" />
                  Preview Drone & Reel Footage
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 09 — TESTIMONIALS */}
      <section className="py-24 sm:py-32 relative bg-[#07070d] border-t border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <span className="text-xs uppercase tracking-widest text-[#703fed] font-mono font-bold">
              Client Relationships
            </span>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight font-heading text-white">
              Good Work Builds Good Relationships.
            </h2>
            <p className="text-sm sm:text-base text-zinc-400">
              Verified reviews from property owners and hospitality executives who partnered with KODE Productions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {testimonialsData.map((review) => (
              <div
                key={review.id}
                className="luxury-card rounded-[32px] p-8 sm:p-9 flex flex-col justify-between space-y-6 group"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#bfaeff] bg-white/[0.04] px-3 py-1 rounded-full border border-white/10">
                      Verified Client
                    </span>
                    <span className="text-2xl text-[#703fed]/40 font-heading font-black">&ldquo;</span>
                  </div>
                  <p className="text-sm sm:text-base text-zinc-300 leading-relaxed font-normal">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                </div>

                <div className="pt-6 border-t border-white/[0.06] flex items-center justify-between">
                  <div>
                    <h4 className="text-base font-bold text-white font-heading">
                      {review.company}
                    </h4>
                    <p className="text-xs text-zinc-400">{review.role}</p>
                    <p className="text-[11px] text-[#bfaeff] font-mono pt-0.5">{review.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING & PACKAGES PREVIEW SECTION */}
      <section className="py-24 sm:py-32 relative bg-[#090913] border-t border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <PricingSection initialCategoryId="property-production" showTabs={true} />
        </div>
      </section>

      {/* SECTION 10 — FINAL CTA */}
      <section className="py-24 sm:py-32 relative overflow-hidden bg-gradient-to-b from-[#0e0e1f] via-[#120f2e] to-[#07070d] border-t border-white/[0.08]">
        {/* Subtle large K mark watermark */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] opacity-[0.06] pointer-events-none select-none">
          <Image
            src="/assets/brand/kode-symbol.svg"
            alt=""
            fill
            className="object-contain"
          />
        </div>

        {/* Violet Ambient Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-64 bg-[#703fed]/25 blur-[120px] pointer-events-none" />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-8">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-white/[0.06] border border-white/[0.1] backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-[#703fed] animate-ping" />
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#bfaeff]">
              Now Booking Production Dates
            </span>
          </div>

          <h2 className="text-4xl sm:text-6xl md:text-7xl font-black font-heading tracking-tight text-white leading-tight">
            Have a Brand to Build? <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-[#d3c2ff] to-[#703fed]">
              Let&apos;s Make It Happen.
            </span>
          </h2>

          <p className="max-w-2xl mx-auto text-base sm:text-lg text-zinc-300 leading-relaxed">
            Whether you&apos;re launching a luxury resort, growing a hospitality business, or building your next big creative idea, KODE is ready to bring it to life.
          </p>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center px-9 py-4 rounded-full bg-[#703fed] hover:bg-[#8352ff] text-white font-bold text-sm transition-all shadow-[0_0_35px_rgba(112,63,237,0.5)] hover:shadow-[0_0_50px_rgba(112,63,237,0.8)]"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="w-4 h-4 ml-2" />
            </a>

            <a
              href="https://wa.me/919746304568?text=Hello%20KODE%20Productions!%20I%20would%20like%20to%20discuss%20a%20new%20project."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-full bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 hover:text-white font-bold text-sm border border-emerald-500/30 transition-all shadow-[0_0_25px_rgba(16,185,129,0.2)]"
            >
              <MessageCircle className="w-4 h-4 mr-2 text-emerald-400" />
              <span>Direct WhatsApp Channel</span>
            </a>
          </div>

          <div className="pt-8 flex flex-wrap items-center justify-center gap-6 text-xs text-zinc-400 font-mono">
            <span className="flex items-center">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#703fed] mr-1.5" />
              Free Initial Creative Consultation
            </span>
            <span className="flex items-center">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#703fed] mr-1.5" />
              Resort & Hospitality Specialists
            </span>
            <span className="flex items-center">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#703fed] mr-1.5" />
              End-to-End Production & Ads
            </span>
          </div>
        </div>
      </section>

      {/* Floating Elements */}
      <FloatingWhatsApp />

      {/* Showreel Modal */}
      <VideoModal
        isOpen={showreelOpen}
        onClose={() => setShowreelOpen(false)}
        videoSrc="/assets/videos/amber-showreel.mp4"
        title="KODE Productions — Cinematic Hospitality Showreel"
      />

      <Footer />
    </div>
  );
}

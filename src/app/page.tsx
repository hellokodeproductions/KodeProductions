"use client";

import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import RwHero from "@/components/RwHero";
import RwClients from "@/components/RwClients";
import RwIntro from "@/components/RwIntro";
import RwServices from "@/components/RwServices";
import RwCaseStudies from "@/components/RwCaseStudies";
import RwFunnel from "@/components/RwFunnel";
import RwNumbers from "@/components/RwNumbers";
import RwContentGallery from "@/components/RwContentGallery";
import RwTeam from "@/components/RwTeam";
import RwReviews from "@/components/RwReviews";
import RwPricing from "@/components/RwPricing";
import RwFaq from "@/components/RwFaq";
import RwInsights from "@/components/RwInsights";
import RwCta from "@/components/RwCta";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#07070d] text-white selection:bg-[#703fed] selection:text-white relative overflow-x-clip">
      {/* 00. SINGLE UNIFIED HEADER */}
      <Navbar />

      {/* 01. THE HERO: INTERACTIVE WEBGL SIGNAL CROWD CANVAS */}
      <RwHero
        showNav={false}
        heading="Get seen by|the *right crowd.*"
        subCopy="KODE Productions is a creative production and marketing agency. We run resort storytelling, cinematic films, and direct performance funnels that bring high-value guests straight to your door."
        eyebrow="Check availability"
        primary="Start a Project"
        primaryLink="/contact"
        secondary="Explore Selected Work"
        secondaryLink="/#case-studies"
        counterLabel="Guests reached for clients this month"
        counterStart={1482900}
      />

      {/* 02. (00) CLIENT RADAR: INTERACTIVE SONAR CLIENT SCOPE */}
      <RwClients
        eyebrow="(00) CLIENT RADAR"
        heading="40+ luxury resorts & brands|*on our radar*."
        line="From luxury pool villas in Wayanad to artisanal cafes and high-net-worth real estate groups. Every one of them partnered with KODE to command attention and capture direct bookings."
        clientsCount="40+"
        ratingLine="★ 4.9 · 140+ verified client reviews"
        clients="Amber Woods Resort, Silent Slopes, Terrawoods, Sukoon Cafe, Kora Roastery, Allison Resort, Vythiri Conservatory, Rainforest Villa, Zest Dining, Pepper Trail"
        badges="+340%;+1.4M views;6.8× ROAS;+212%;₹48k/booking;92 leads;+180%;4.2×;+94%;+120k"
        rings="Wayanad;Kerala;South India;National"
        readout="Last ping"
      />

      {/* 03. (01) WHY KODE: EDITORIAL INTRO & 1,200 CROWD STARFIELD */}
      <RwIntro
        eyebrow="(01) WHY KODE"
        heading="Everyone is a crowd.|We find *your guests*."
        subtext="Most resorts and boutique hospitality brands aren't invisible. They're simply talking to the wrong audience. We find the luxury travelers, weekend escapists, and high-margin booking decision-makers where they already are — and put you there."
      />

      {/* 04. (02) WHAT WE DELIVER: EXPANDABLE SERVICES ACCORDION */}
      <RwServices />

      {/* 05. (03) CASE STUDIES: TABBED SHOWCASE WITH BEFORE/AFTER COMPARISON SLIDER */}
      <RwCaseStudies />

      {/* 06. (04) HOW WE WORK: DIRECT CONVERSION PROCESS FUNNEL */}
      <RwFunnel
        eyebrow="(04) HOW WE WORK"
        heading="From attention|to *guests*."
        intro="Every retainer runs the same four steps. You see the funnel fill in your transparent telemetry report every week."
      />

      {/* 07. (05) THE NUMBERS: TELEMETRY DASHBOARD & TICKER */}
      <RwNumbers
        eyebrow="(05) THE NUMBERS"
        heading="What our clients|*achieved* in 2025."
        line="Every campaign, video shoot, and ad rupee we spend is tied to transparent hospitality metrics: direct guest inquiries, reduced OTA reliance, and verified revenue."
      />

      {/* 08. (06) SOCIAL CONTENT GALLERY: 9:16 VERTICAL SHORT-FORM REELS */}
      <RwContentGallery />

      {/* 09. (07) CREATIVE CREW: SPECIALISTS, NOT GENERALISTS */}
      <RwTeam />

      {/* 10. (08) VERIFIED REVIEWS: FOUNDERS & RESORT OWNERS */}
      <RwReviews />

      {/* 11. (09) PRICING: SIMPLE MONTHLY / QUARTERLY RETAINERS IN INR */}
      <RwPricing
        eyebrow="(09) PRICING & PACKAGES"
        heading="Simple Monthly|*Retainers*."
        intro="No hidden agency fees. No markups on ad spend. Just high-return production and growth retainers designed to scale your hospitality bookings month after month."
      />

      {/* 12. (10) FAQ: SPLIT CONSULTATION & ACCORDION */}
      <RwFaq
        eyebrow="(10) FAQ"
        heading="Questions &|*answers*."
      />

      {/* 13. (11) EDITORIAL INSIGHTS: JOURNAL ARTICLES */}
      <RwInsights />

      {/* 14. (12) FINAL CONVERSION: DIRECT ENQUIRY & AVAILABILITY CHECK */}
      <RwCta
        eyebrow="(12) CHECK AVAILABILITY"
        heading="Stop losing 22% margin to OTAs.|Check *availability*."
        sub="Tell us about your resort, property, or cafe. We schedule dedicated cinema production teams and performance campaigns around your property calendar."
      />

      {/* 15. LUXURY FOOTER & FLOATING DIRECT CHAT */}
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

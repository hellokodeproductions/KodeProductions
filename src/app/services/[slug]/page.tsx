import React from "react";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  ArrowUpRight,
  Check,
  Sparkles,
  HelpCircle,
  ArrowLeft,
  MessageCircle,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import PricingSection from "@/components/PricingSection";
import Breadcrumbs from "@/components/Breadcrumbs";
import { ServiceSchema } from "@/components/JsonLd";
import { servicesData, ServiceItem } from "@/data/servicesData";
import { testimonialsData } from "@/data/testimonialsData";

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

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service: ServiceItem | undefined = servicesData.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  // Map service slug to relevant pricing category
  const pricingCategoryMap: Record<string, string> = {
    "resort-hospitality-production": "property-production",
    "performance-marketing": "performance-marketing",
    "social-media-marketing": "social-media",
    "website-development": "website-development",
    "branding-creative-strategy": "property-production",
    "photography-videography": "cafe-production",
  };

  const relevantPricingCat = pricingCategoryMap[service.slug] || "property-production";

  return (
    <div className="min-h-screen bg-[#07070d] text-white selection:bg-[#703fed] selection:text-white">
      <Navbar />

      <ServiceSchema
        name={service.title}
        serviceType={service.subtitle}
        description={service.shortDescription}
        url={`https://kodeproductions.in/services/${service.slug}`}
      />

      {/* Hero */}
      <section className="relative pt-36 pb-20 sm:pt-44 sm:pb-28 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src={service.heroImage}
            alt={service.title}
            fill
            className="object-cover opacity-20 filter brightness-75 contrast-125"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#07070d] via-[#07070d]/80 to-[#07070d]/90" />
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-3/4 h-80 bg-[#703fed]/20 blur-[130px] pointer-events-none" />
        </div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-6">
          <Breadcrumbs
            items={[
              { label: "Services", href: "/services" },
              { label: service.title },
            ]}
          />

          <div className="flex items-center justify-center space-x-2">
            <span className="font-mono text-xs font-bold px-3 py-1 rounded-full bg-[#703fed]/20 text-[#bfaeff] border border-[#703fed]/40">
              SERVICE {service.code} &bull; {service.subtitle.toUpperCase()}
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-black font-heading tracking-tight text-white leading-tight">
            {service.title}
          </h1>

          <p className="text-lg sm:text-2xl text-[#bfaeff] font-medium max-w-2xl mx-auto">
            &ldquo;{service.tagline}&rdquo;
          </p>

          <p className="max-w-2xl mx-auto text-sm sm:text-base text-zinc-300 leading-relaxed pt-2">
            {service.shortDescription}
          </p>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#pricing"
              className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-[#703fed] hover:bg-[#8352ff] text-white font-bold text-xs sm:text-sm shadow-[0_0_25px_rgba(112,63,237,0.5)] transition-all"
            >
              Explore Packages & Rates
            </a>
            <a
              href={`/contact?service=${encodeURIComponent(service.title)}`}
              className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-white/[0.06] hover:bg-white/[0.12] text-white font-medium text-xs sm:text-sm border border-white/10 transition-colors"
            >
              Start a Project
            </a>
          </div>
        </div>
      </section>

      {/* Detailed Positioning & Value */}
      <section className="py-20 sm:py-28 relative bg-[#090913] border-t border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="text-xs uppercase tracking-widest text-[#703fed] font-mono font-bold">
                Strategic Scope
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold font-heading text-white">
                How We Deliver Value in {service.title}
              </h2>
              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                {service.fullDescription}
              </p>
            </div>

            <div className="lg:col-span-6 p-8 rounded-3xl bg-[#0f0f1e]/80 border border-white/[0.08] space-y-6">
              <h3 className="text-lg font-bold font-heading text-white flex items-center">
                <Sparkles className="w-5 h-5 text-[#703fed] mr-2" />
                Key Deliverables & Specifications
              </h3>
              <ul className="space-y-3">
                {service.deliverables.map((item, idx) => (
                  <li key={idx} className="flex items-start text-xs sm:text-sm text-zinc-300">
                    <Check className="w-4 h-4 text-[#703fed] shrink-0 mr-3 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 sm:py-28 relative bg-[#07070d] border-t border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
            <span className="text-xs uppercase tracking-widest text-[#703fed] font-mono font-bold">
              Step-by-Step Execution
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-white">
              The {service.title} Workflow
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {service.process.map((step) => (
              <div
                key={step.step}
                className="p-6 rounded-2xl bg-white/[0.02] border border-white/[0.06] space-y-3"
              >
                <span className="text-2xl font-black font-mono text-[#703fed]">
                  {step.step}
                </span>
                <h4 className="text-base font-bold font-heading text-white">
                  {step.title}
                </h4>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Relevant Pricing Section */}
      <section id="pricing" className="py-20 sm:py-28 relative bg-[#090913] border-t border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <PricingSection initialCategoryId={relevantPricingCat} showTabs={false} />
        </div>
      </section>

      {/* FAQs */}
      {service.faqs && service.faqs.length > 0 && (
        <section className="py-20 sm:py-28 relative bg-[#07070d] border-t border-white/[0.06]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="text-center space-y-3">
              <span className="text-xs uppercase tracking-widest text-[#703fed] font-mono font-bold">
                Frequently Asked Questions
              </span>
              <h2 className="text-2xl sm:text-4xl font-bold font-heading text-white">
                Everything You Need to Know
              </h2>
            </div>

            <div className="space-y-4">
              {service.faqs.map((faq, idx) => (
                <div
                  key={idx}
                  className="p-6 rounded-2xl bg-[#0e0e1a]/80 border border-white/[0.06] space-y-2"
                >
                  <h4 className="text-base font-bold text-white font-heading flex items-start">
                    <HelpCircle className="w-4 h-4 text-[#703fed] shrink-0 mr-2.5 mt-1" />
                    <span>{faq.question}</span>
                  </h4>
                  <p className="text-xs sm:text-sm text-zinc-300 pl-6 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Direct CTA */}
      <section className="py-20 relative bg-gradient-to-b from-[#0e0e1f] to-[#07070d] border-t border-white/[0.08] text-center">
        <div className="max-w-3xl mx-auto px-4 space-y-6">
          <h2 className="text-3xl sm:text-4xl font-black font-heading text-white">
            Ready to Commission {service.title}?
          </h2>
          <p className="text-sm text-zinc-300">
            Let&apos;s schedule a creative discovery call or connect directly on WhatsApp to reserve your shoot dates.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={`/contact?service=${encodeURIComponent(service.title)}`}
              className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-[#703fed] hover:bg-[#8352ff] text-white font-bold text-sm shadow-[0_0_25px_rgba(112,63,237,0.5)] transition-all"
            >
              Start Project Inquiry
              <ArrowUpRight className="inline-block w-4 h-4 ml-1.5" />
            </a>
            <a
              href={`https://wa.me/919746304568?text=Hello%20KODE%20Productions!%20I%20would%20like%20to%20discuss%20${encodeURIComponent(
                service.title
              )}.`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-black font-bold text-sm transition-all shadow-[0_4px_15px_rgba(37,211,102,0.3)] flex items-center justify-center"
            >
              <MessageCircle className="w-4 h-4 mr-2" />
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>

      <FloatingWhatsApp />
      <Footer />
    </div>
  );
}


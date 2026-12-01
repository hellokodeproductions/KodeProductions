import React from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ArrowUpRight, Check, Sparkles } from "lucide-react";
import Navbar from "@/components/Navbar";
import RwCta from "@/components/RwCta";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import { teamMembers, founderData } from "@/data/teamData";

export function generateStaticParams() {
  return teamMembers.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const member = teamMembers.find((m) => m.slug === slug);
  if (!member) return { title: "Team Member Not Found" };

  return {
    title: `${member.name} — ${member.title} | KODE PRODUCTIONS`,
    description: member.bio,
  };
}

export default async function TeamMemberPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const member = teamMembers.find((m) => m.slug === slug);

  if (!member) {
    notFound();
  }

  const peers = teamMembers.filter((m) => m.slug !== member.slug).slice(0, 3);

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-[#ECECEB] text-[#0D0E10] selection:bg-[#703fed] selection:text-white">
      <Navbar />

      <main>
        {/* Chalk Profile Hero */}
        <section className="pt-32 sm:pt-40 pb-20 sm:pb-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <Link
              href="/about#team-profiles"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#4a4a52] hover:text-[#703fed] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to About &amp; Crew</span>
            </Link>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <div className="lg:col-span-5">
                <div className="relative aspect-[3/4] rounded-[28px] overflow-hidden bg-zinc-200 border border-black/10 shadow-2xl">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover object-top"
                    priority
                  />
                  <span className="absolute top-4 left-4 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white text-[#0D0E10] font-mono text-[11px] font-bold uppercase tracking-wider shadow">
                    <span className="w-2 h-2 rounded-full bg-[#703fed]" />
                    <span>{member.focus}</span>
                  </span>
                </div>
              </div>

              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#703fed]/12 border border-[#703fed]/30 text-xs font-mono font-bold tracking-[0.14em] uppercase text-[#703fed]">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>
                    Division {member.num} · {member.badge}
                  </span>
                </div>

                <div>
                  <h1 className="text-4xl sm:text-6xl font-black font-heading tracking-tight text-[#0D0E10] leading-[0.98]">
                    {member.name}
                  </h1>
                  <p className="text-lg sm:text-xl font-medium text-[#703fed] mt-2 font-heading">
                    {member.title}
                  </p>
                </div>

                <p className="text-base sm:text-lg text-[#3a3a44] leading-relaxed font-sans max-w-2xl">
                  {member.bio}
                </p>

                <div className="p-6 rounded-2xl bg-white border border-black/10 space-y-3 shadow-sm">
                  <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#68687a]">
                    Key Focus &amp; Deliverables
                  </p>
                  <ul className="space-y-2.5 list-none p-0 m-0">
                    {member.deliverables.map((d) => (
                      <li key={d} className="flex items-start gap-2.5 text-sm text-[#0D0E10]">
                        <span className="w-5 h-5 rounded-full bg-[#703fed]/15 text-[#703fed] flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="w-3 h-3" strokeWidth={2.5} />
                        </span>
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-2 flex flex-wrap gap-3">
                  <Link
                    href={`/contact?service=${encodeURIComponent(member.focus)}`}
                    className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#0D0E10] hover:bg-[#703fed] text-white font-semibold text-sm shadow-lg transition-all"
                  >
                    <span>Work with {member.name.split(" ")[0]}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                  <a
                    href={`mailto:${founderData.email}`}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-black/20 hover:bg-black/5 text-[#0D0E10] font-semibold text-sm transition-all"
                  >
                    <span>{founderData.email}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Other Crew Members (Dark Surface) */}
        <section className="bg-[#07070D] text-white py-20 border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <h2 className="text-2xl sm:text-4xl font-black font-heading text-white">
                More of The House of Creatives
              </h2>
              <Link
                href="/about#team-profiles"
                className="font-mono text-xs uppercase tracking-wider text-[#bfaeff] hover:text-white transition-colors"
              >
                All 06 Specialists →
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {peers.map((peer) => (
                <Link
                  key={peer.slug}
                  href={`/team/${peer.slug}`}
                  className="group rounded-2xl bg-[#121122] border border-white/10 hover:border-[#8c5ff8]/50 p-5 flex items-center gap-4 transition-all"
                >
                  <div className="relative w-16 h-20 rounded-xl overflow-hidden shrink-0">
                    <Image
                      src={peer.image}
                      alt={peer.name}
                      fill
                      sizes="80px"
                      className="object-cover object-top"
                    />
                  </div>
                  <div className="min-w-0 flex-1 space-y-1">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#bfaeff]">
                      {peer.num} · {peer.focus}
                    </span>
                    <h3 className="font-heading text-base font-bold text-white truncate group-hover:text-[#d3c2ff]">
                      {peer.name}
                    </h3>
                    <p className="text-xs text-zinc-400 truncate">{peer.title}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <RwCta
          eyebrow="(12) CHECK AVAILABILITY"
          heading="Ready to plan|your *production*?"
          sub="Connect with KODE Productions in Kerala & South India to align shoot dates and campaign goals."
        />
      </main>

      <FloatingWhatsApp />
      <Footer />
    </div>
  );
}

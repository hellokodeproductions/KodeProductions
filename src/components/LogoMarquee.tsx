import React from "react";

export default function LogoMarquee() {
  const clients = [
    { name: "AMBER RESORT", location: "Wayanad", tag: "Luxury Resort & Spa" },
    { name: "SILENT SLOPES", location: "Western Ghats", tag: "Eco Luxury Retreat" },
    { name: "TERRAWOODS", location: "Kerala", tag: "Private Living Estate" },
    { name: "ALLISON RESORTS", location: "South India", tag: "Hospitality Group" },
    { name: "SUKOON CAFE", location: "Calicut", tag: "Artisanal Specialty Bistro" },
    { name: "M TREE", location: "Kerala", tag: "Commercial Infrastructure" },
  ];

  const duplicated = [...clients, ...clients, ...clients];

  return (
    <section className="py-14 relative overflow-hidden border-y border-white/[0.06] bg-[#07070d]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-7 text-center">
        <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.25em] font-mono text-zinc-400 font-semibold">
          Trusted by Premier Resorts, Luxury Retreats & Growing Hospitality Brands
        </p>
      </div>

      <div className="relative w-full overflow-hidden mask-radial-edges">
        <div className="animate-marquee flex items-center space-x-12 sm:space-x-16">
          {duplicated.map((client, idx) => (
            <div
              key={idx}
              className="flex items-center space-x-4 opacity-40 hover:opacity-100 transition-all duration-300 shrink-0 cursor-default group"
            >
              <div className="w-1.5 h-1.5 rounded-full bg-[#703fed] opacity-60 group-hover:opacity-100 group-hover:scale-125 transition-all" />
              <div>
                <p className="text-base sm:text-lg font-black tracking-wider text-white font-heading group-hover:text-[#d3c2ff] transition-colors">
                  {client.name}
                </p>
                <p className="text-[9px] sm:text-[10px] font-mono text-zinc-500 uppercase tracking-[0.18em]">
                  {client.location} &bull; {client.tag}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

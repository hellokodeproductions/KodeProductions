import React from "react";

export default function LogoMarquee() {
  const clients = [
    { name: "Amber Resort", location: "Wayanad", tag: "Resort & Villas" },
    { name: "Silent Slopes", location: "Western Ghats", tag: "Eco Luxury Retreat" },
    { name: "Terrawoods Living", location: "Kerala", tag: "Luxury Real Estate" },
    { name: "Allison Resort", location: "Kerala", tag: "Hospitality Group" },
    { name: "Sukoon Artisanal Cafe", location: "Calicut", tag: "Specialty Bistro" },
    { name: "M Tree Equipments", location: "Kerala", tag: "Commercial & Industrial" },
  ];

  const duplicated = [...clients, ...clients, ...clients];

  return (
    <section className="py-12 relative overflow-hidden border-y border-white/[0.06] bg-[#07070d]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6 text-center">
        <p className="text-[11px] uppercase tracking-widest font-mono text-zinc-400 font-semibold">
          Trusted by Premier Resorts, Luxury Retreats & Growing Hospitality Brands
        </p>
      </div>

      <div className="relative w-full overflow-hidden mask-radial-edges">
        <div className="animate-marquee flex items-center space-x-6 sm:space-x-10">
          {duplicated.map((client, idx) => (
            <div
              key={idx}
              className="flex items-center space-x-3 px-6 py-3 rounded-2xl bg-white/[0.02] border border-white/[0.06] hover:border-[#703fed]/40 transition-colors shrink-0 group"
            >
              <span className="w-2 h-2 rounded-full bg-[#703fed] opacity-60 group-hover:opacity-100 group-hover:scale-125 transition-all" />
              <div>
                <p className="text-sm font-bold text-zinc-300 group-hover:text-white transition-colors font-heading">
                  {client.name}
                </p>
                <p className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider">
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

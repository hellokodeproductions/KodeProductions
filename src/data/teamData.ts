export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
  linkedin?: string;
  instagram?: string;
}

export const founderData = {
  name: "Muhammed Abdulla",
  role: "Founder & Creative Director",
  headline: "Building Something Beyond Ordinary.",
  bio: "With a background rooted in cinematic filmmaking, visual arts, and performance-driven brand strategy, Muhammed founded KODE Productions with a singular focus: to unite the visceral power of cinema with data-backed business growth.",
  vision:
    "We believe resorts, hospitality brands, and modern businesses don't just need more content—they need visual systems that command attention and drive direct bookings. At KODE, every frame has purpose, and every campaign is built for measurable ROI.",
  image: "/assets/brand/founder-portrait.jpg",
  email: "hello@kodeproductions.in",
  phone: "+91 9746 304 568",
  location: "Kerala, India",
};

export const teamMembers: TeamMember[] = [
  {
    id: "muhammed-abdulla",
    name: "Muhammed Abdulla",
    role: "Founder & Creative Director",
    bio: "Guiding the creative vision, cinema direction, and strategic marketing architecture across all KODE flagship productions.",
    image: "/assets/brand/founder-portrait.jpg",
  },
  {
    id: "lead-cinematographer",
    name: "Director of Photography",
    role: "Lead Cinematographer & Drone Pilot",
    bio: "Specializing in high-altitude 4K aerial mapping, low-light architectural interiors, and cinematic motion camera rigs.",
    image: "/assets/brand/brand-page-3.jpg",
  },
  {
    id: "performance-strategist",
    name: "Growth & Media Director",
    role: "Performance Marketing Lead",
    bio: "Orchestrating Meta Ads, Google Ads funnels, conversion tracking, and high-ROI direct booking campaigns.",
    image: "/assets/brand/brand-page-7.jpg",
  },
];


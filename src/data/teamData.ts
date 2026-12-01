export interface TeamMember {
  id: string;
  slug: string;
  num: string;
  focus: string;
  roleLabel: string;
  name: string;
  title: string;
  role: string;
  bio: string;
  image: string;
  badge: string;
  deliverables: string[];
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
  location: "Wayanad & Calicut, Kerala",
};

export const teamMembers: TeamMember[] = [
  {
    id: "muhammed-abdulla",
    slug: "muhammed-abdulla",
    num: "01",
    focus: "Direction",
    roleLabel: "STRATEGY & DIRECTION",
    name: "Muhammed Abdulla",
    title: "Founder & Creative Director",
    role: "Founder & Creative Director",
    bio: "Guiding the creative vision, cinema direction, and strategic marketing architecture across every KODE hospitality and luxury resort production.",
    image: "/assets/brand/founder-portrait.jpg",
    badge: "FOUNDER",
    deliverables: [
      "Property Creative Direction & Storyboarding",
      "Direct Booking Funnel Architecture",
      "Luxury Brand Positioning & Campaign Audits",
    ],
    instagram: "https://instagram.com/kodeproductions",
  },
  {
    id: "cinema-camera-crew",
    slug: "cinema-camera-crew",
    num: "02",
    focus: "Cinema",
    roleLabel: "CINEMATOGRAPHY",
    name: "Cinema Camera Crew",
    title: "Director of Photography & Lighting",
    role: "Director of Photography & Lighting",
    bio: "Cinema-grade optics, Sony FX camera systems, and golden-hour architectural lighting designed to make resorts and villas unforgettable.",
    image: "/assets/projects/amber-resort/DSC07015.jpg",
    badge: "SONY FX CINEMA",
    deliverables: [
      "4K 10-Bit Log Property Walkthrough Films",
      "Golden Hour & Twilight Villa Stills",
      "Macro Culinary & Texture Cinematography",
    ],
  },
  {
    id: "aerial-drone-specialist",
    slug: "aerial-drone-specialist",
    num: "03",
    focus: "Aerial 4K",
    roleLabel: "AERIAL REVEALS",
    name: "Aerial Drone Specialist",
    title: "Licensed DGCA Commercial Pilot",
    role: "Licensed DGCA Commercial Pilot",
    bio: "Capturing mountain valleys, private estates, and infinity pool villas with stabilized 4K sweeps and compliant commercial airspace clearances.",
    image: "/assets/projects/property/terrawoods-1.jpg",
    badge: "DGCA CERTIFIED",
    deliverables: [
      "DGCA-Compliant Commercial Aerial Filming",
      "Topographic & Estate Horizon Sweeps",
      "Low-Light Twilight Drone Pullbacks",
    ],
  },
  {
    id: "growth-ad-strategist",
    slug: "growth-ad-strategist",
    num: "04",
    focus: "Paid Ads",
    roleLabel: "PERFORMANCE ADS",
    name: "Growth & Ad Strategist",
    title: "Head of Performance Marketing",
    role: "Head of Performance Marketing",
    bio: "Architecting Meta and Google search funnels paired with WhatsApp reservation workflows to eliminate heavy OTA commissions.",
    image: "/assets/projects/silent-slopes/DSC07115.jpg",
    badge: "6.8× ROAS BENCHMARK",
    deliverables: [
      "Meta & Google Direct Booking Funnels",
      "Audience Segmentation (Bengaluru, Kochi, UAE)",
      "Weekly Conversion & Revenue Telemetry",
    ],
  },
  {
    id: "post-production-lead",
    slug: "post-production-lead",
    num: "05",
    focus: "Post & Sound",
    roleLabel: "COLOR & SOUND",
    name: "Post-Production Lead",
    title: "Senior Colorist & Sound Designer",
    role: "Senior Colorist & Sound Designer",
    bio: "Film color grading in DaVinci Resolve and tactile spatial sound design that immerse prospective guests before they arrive on property.",
    image: "/assets/projects/cafes/cafe-dining.jpg",
    badge: "PRORES 422 HQ",
    deliverables: [
      "Custom Film Color Grading & LUT Design",
      "Sensory ASMR & Ambience Soundscapes",
      "Multi-Aspect Reel & Web Master Exports",
    ],
  },
  {
    id: "brand-digital-architect",
    slug: "brand-digital-architect",
    num: "06",
    focus: "Web & Brand",
    roleLabel: "BRAND IDENTITY",
    name: "Brand & Digital Architect",
    title: "Hospitality Identity Designer",
    role: "Hospitality Identity Designer",
    bio: "Crafting bespoke monograms, editorial typography systems, and high-speed Next.js booking sites engineered to command premium nightly rates.",
    image: "/assets/brand/brand-guide-preview.jpg",
    badge: "BESPOKE DESIGN",
    deliverables: [
      "Visual Identity, Monograms & Keycards",
      "High-Speed Next.js Resort Websites",
      "Direct Booking & Availability Interfaces",
    ],
  },
];

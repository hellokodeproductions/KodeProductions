export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  client: string;
  category: "Resorts" | "Hospitality" | "Cafes & Restaurants" | "Property" | "Commercial Production" | "Branding";
  location: string;
  year: string;
  servicesProvided: string[];
  shortDescription: string;
  overview: string;
  creativeDirection: string;
  challenge: string;
  solution: string;
  resultsPlaceholder?: string;
  coverImage: string;
  gallery: string[];
  videoSrc?: string;
  featured?: boolean;
}

export const projectsData: ProjectItem[] = [
  {
    id: "amber-resort-wayanad",
    slug: "amber-resort-wayanad",
    title: "Amber Resort — Wayanad",
    client: "Amber Resort & Hospitality",
    category: "Resorts",
    location: "Wayanad, Kerala",
    year: "2026",
    servicesProvided: [
      "Cinematic 4K Video Production",
      "Resort Architectural Photography",
      "High-Altitude Drone Cinematography",
      "Instagram Reels & Vertical Shorts",
      "Digital Marketing Visual Suite",
    ],
    shortDescription:
      "A flagship resort production capturing mist-veiled mountain views, infinity pool reflections, and luxury private villas in the Western Ghats.",
    overview:
      "Amber Resort is nestled in the emerald hills of Wayanad, offering guests an intimate escape into nature without sacrificing modern luxury. KODE Productions was commissioned to capture the full property experience: from dawn mist rolling across the valley to twilight ambient lighting across the private cottages and infinity pool.",
    creativeDirection:
      "Our creative focus was on organic warmth and cinematic pacing. Using natural morning golden hour rays and subtle violet-blue evening hues, we emphasized tranquility, seclusion, and architectural harmony with the surrounding hillside.",
    challenge:
      "The resort's previous imagery was fragmented and failed to convey the premium secluded atmosphere and high-end finishes of the newly renovated private villas.",
    solution:
      "We executed a 2-day multi-camera production featuring cinema cameras, prime portrait glass, and 4K drone passes during peak golden hour and morning fog. We delivered over 90 high-resolution editorial photos, 3 vertical social reels, and an evocative property showcase film.",
    resultsPlaceholder:
      "Creative assets deployed across official booking channels, Instagram, and regional advertising campaigns. Verified performance data pending client reporting cycle.",
    coverImage: "/assets/projects/amber-resort/DSC07010.jpg",
    videoSrc: "/assets/videos/hero-cinematic.mp4",
    featured: true,
    gallery: [
      "/assets/projects/amber-resort/DSC07010.jpg",
      "/assets/projects/amber-resort/DSC07015.jpg",
      "/assets/projects/amber-resort/DSC07022.jpg",
      "/assets/projects/amber-resort/DSC07028.jpg",
      "/assets/projects/amber-resort/DSC07034.jpg",
      "/assets/projects/amber-resort/DSC07040.jpg",
      "/assets/projects/amber-resort/DSC07047.jpg",
      "/assets/projects/amber-resort/DSC07058.jpg",
      "/assets/projects/amber-resort/DSC07073.jpg",
      "/assets/projects/amber-resort/DSC07080.jpg",
      "/assets/projects/amber-resort/DSC07096.jpg",
      "/assets/projects/amber-resort/DSC07102.jpg",
    ],
  },
  {
    id: "silent-slopes-resort",
    slug: "silent-slopes-resort",
    title: "Silent Slopes Resort",
    client: "Silent Slopes Retreats",
    category: "Hospitality",
    location: "Western Ghats, Kerala",
    year: "2026",
    servicesProvided: [
      "Property Production Suite",
      "Drone Cinematography",
      "Villa & Interior Photography",
      "Social Media Reels",
    ],
    shortDescription:
      "Capturing the serene quietude, mountain vistas, and architectural elegance of an eco-luxury hilltop sanctuary.",
    overview:
      "Silent Slopes Resort is an eco-conscious luxury getaway built along cascading tea garden slopes. The property is designed for travelers who seek silence, fresh mountain breezes, and panoramic balcony views.",
    creativeDirection:
      "Editorial, contemplative, and cinematic. We highlighted the natural interplay between modern wood and stone architecture and the raw greenery of the surrounding slopes.",
    challenge:
      "Capturing the true scale of the sloped topography and the panoramic sightlines from private balconies without lens distortion.",
    solution:
      "Utilizing aerial drone grid mapping combined with wide tilt-shift architectural perspectives, we showcased the uninterrupted horizon and private plunge pools.",
    resultsPlaceholder:
      "Content published to high client praise and featured in regional tourism editorial feeds.",
    coverImage: "/assets/projects/silent-slopes/DSC07110.jpg",
    featured: true,
    gallery: [
      "/assets/projects/silent-slopes/DSC07110.jpg",
      "/assets/projects/silent-slopes/DSC07115.jpg",
      "/assets/projects/silent-slopes/DSC07120.jpg",
      "/assets/projects/silent-slopes/DSC07125.jpg",
      "/assets/projects/silent-slopes/DSC07130.jpg",
      "/assets/projects/silent-slopes/DSC07138.jpg",
      "/assets/projects/silent-slopes/DSC07140.jpg",
      "/assets/projects/silent-slopes/DSC07141.jpg",
    ],
  },
  {
    id: "terrawoods-estate",
    slug: "terrawoods-estate",
    title: "Terrawoods Luxury Living",
    client: "Terrawoods Real Estate",
    category: "Property",
    location: "Kerala",
    year: "2025",
    servicesProvided: [
      "Architectural Photography",
      "4K Aerial Drone Surveys",
      "Villa Walkthrough Production",
      "Print & Digital Brochure Design",
    ],
    shortDescription:
      "A high-end property showcase capturing expansive villas, private landscapes, and premium contemporary finishes.",
    overview:
      "Terrawoods represents a signature gated enclave of bespoke residential villas. Our team documented the immaculate finishes, double-height ceilings, landscaped gardens, and clubhouse amenities.",
    creativeDirection:
      "Clean geometric lines, crisp daylight exposures, and luxury editorial framing that communicates prestige, security, and refined living.",
    challenge:
      "Balancing exterior harsh afternoon tropical sunlight with shaded interior living areas.",
    solution:
      "Multi-bracketed strobe-assisted architectural imaging ensuring uniform dynamic range and true-to-life surface textures.",
    resultsPlaceholder:
      "Brochures and interactive digital walk-throughs integrated into the developer sales center.",
    coverImage: "/assets/projects/property/terrawoods-1.jpg",
    featured: true,
    gallery: [
      "/assets/projects/property/terrawoods-1.jpg",
      "/assets/projects/property/terrawoods-2.jpg",
      "/assets/projects/property/terrawoods-3.jpg",
      "/assets/projects/property/terrawoods-4.jpg",
      "/assets/projects/property/terrawoods-5.jpg",
      "/assets/projects/property/property-drone-01.jpg",
      "/assets/projects/property/property-drone-02.jpg",
      "/assets/projects/property/property-drone-03.jpg",
    ],
  },
  {
    id: "sukoon-cafe-bistro",
    slug: "sukoon-cafe-bistro",
    title: "Sukoon Artisanal Cafe & Bistro",
    client: "Sukoon Hospitality",
    category: "Cafes & Restaurants",
    location: "Calicut, Kerala",
    year: "2025",
    servicesProvided: [
      "Culinary Photography",
      "Barista & Coffee Craft Reels",
      "Interior Ambiance Capture",
      "Social Media Campaign Assets",
    ],
    shortDescription:
      "Mouth-watering culinary visuals, specialty coffee brewing, and warm cafe ambiance designed to ignite viral local cravings.",
    overview:
      "Sukoon is a contemporary specialty cafe known for single-origin roasts, handcrafted sourdough pizzas, and cozy minimalist interiors.",
    creativeDirection:
      "Macro culinary focus, steam and texture details, warm amber lighting, and fast-paced sensory social reels.",
    challenge:
      "Standing out in a competitive urban cafe district with distinctive visual brand identity.",
    solution:
      "High-frame-rate 120fps macro food shots, latte art pours, and customer lifestyle moments optimized for Instagram engagement.",
    resultsPlaceholder:
      "Reel campaign generated high local footfall and organic viral distribution.",
    coverImage: "/assets/projects/cafes/cafe-ambience.jpg",
    featured: true,
    gallery: [
      "/assets/projects/cafes/cafe-ambience.jpg",
      "/assets/projects/cafes/cafe-coffee.jpg",
      "/assets/projects/cafes/cafe-dining.jpg",
      "/assets/projects/cafes/DSC07044.jpg",
      "/assets/projects/cafes/DSC07045.jpg",
      "/assets/projects/cafes/DSC07046.jpg",
    ],
  },
  {
    id: "allison-resort",
    slug: "allison-resort",
    title: "Allison Resort",
    client: "Allison Hospitality",
    category: "Resorts",
    location: "Kerala",
    year: "2025",
    servicesProvided: [
      "Resort Photography",
      "Promotional Video Clips",
      "Marketing Collateral",
    ],
    shortDescription:
      "Visual production capturing family getaways, water-view cottages, and tranquil resort experiences.",
    overview:
      "Allison Resort is a family-first vacation destination offering serene waterside cottages and lush nature walks.",
    creativeDirection:
      "Vibrant, natural, and welcoming aesthetic highlighting leisure and relaxation.",
    challenge: "Creating cohesive digital visual standards across online travel agencies and direct platforms.",
    solution: "Delivered a comprehensive photo library and short-form promotional teasers.",
    resultsPlaceholder: "Verified production delivered as per contracted deliverables.",
    coverImage: "/assets/projects/amber-resort/DSC07034.jpg",
    gallery: [
      "/assets/projects/amber-resort/DSC07034.jpg",
      "/assets/projects/amber-resort/DSC07040.jpg",
      "/assets/projects/amber-resort/DSC07028.jpg",
    ],
  },
  {
    id: "m-tree-equipments",
    slug: "m-tree-equipments",
    title: "M Tree Equipments",
    client: "M Tree Equipments",
    category: "Commercial Production",
    location: "Kerala",
    year: "2025",
    servicesProvided: [
      "Commercial Equipment Photography",
      "Corporate Film",
      "Product Catalog Imagery",
    ],
    shortDescription:
      "Clean industrial filmmaking and commercial photography showcasing engineering precision and corporate scale.",
    overview:
      "A commercial production project documenting state-of-the-art machinery and manufacturing capabilities for corporate branding.",
    creativeDirection:
      "High-contrast commercial lighting highlighting metallic textures and industrial craftsmanship.",
    challenge: "Showcasing heavy machinery in working factory conditions with studio-grade polish.",
    solution: "Used directional LED lighting rigs and slow cinematic slider movements.",
    resultsPlaceholder: "Project successfully finalized and incorporated into corporate presentation portfolios.",
    coverImage: "/assets/brand/brand-page-18.jpg",
    gallery: [
      "/assets/brand/brand-page-18.jpg",
      "/assets/brand/brand-page-20.jpg",
      "/assets/brand/brand-page-3.jpg",
    ],
  },
];


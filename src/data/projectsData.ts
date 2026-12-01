export interface ProjectVideoItem {
  id: string;
  title: string;
  format: string;
  duration: string;
  posterImage: string;
  videoUrl: string;
  aspect: "landscape" | "vertical";
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  client: string;
  category:
    | "Resorts"
    | "Hospitality"
    | "Cafes & Restaurants"
    | "Property"
    | "Commercial Production"
    | "Branding";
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
  videos: ProjectVideoItem[];
  videoSrc?: string;
  featured?: boolean;
}

export const projectsData: ProjectItem[] = [
  {
    id: "amber-woods-resort",
    slug: "amber-woods-resort",
    title: "Amber Woods Resort — Wayanad",
    client: "Amber Woods Resort & Private Pool Villas",
    category: "Resorts",
    location: "Wayanad, Kerala",
    year: "2026",
    servicesProvided: [
      "Cinematic 4K Resort Master Film",
      "Luxury Villa Architectural Photography",
      "High-Altitude Mist Drone Cinematography",
      "Vertical 9:16 Direct-Booking Reels",
      "Sanity CMS Digital Visual Library",
    ],
    shortDescription:
      "Flagship resort production for Amber Woods capturing mist-veiled forest villas, heated infinity pools, and golden-hour dining suites across Wayanad.",
    overview:
      "Amber Woods Resort sits tucked inside dense Western Ghats forest canopies in Wayanad. KODE Productions led a multi-day visual production capturing both architectural stillness and immersive motion — showcasing misty valley mornings, timber-and-stone private pool suites, and twilight lanterns.",
    creativeDirection:
      "We built an intimate, tactile cinema grammar using anamorphic lens flares at dawn, diffused softbox interior lighting across teak woodwork, and stabilized FPV/drone reveals drifting above the infinity deck.",
    challenge:
      "Online travelers scrolling booking platforms could not distinguish Amber Woods' private forested plunge villas from standard budget homestays.",
    solution:
      "We produced 6 editorial property photography suites alongside 3 dedicated video deliverables (a 4K horizontal flagship resort film, a 9:16 vertical villa reel, and an aerial mist drone pass) ready for website hero embeds, OTA galleries, and paid Meta direct-booking funnels.",
    resultsPlaceholder:
      "Equipped Amber Woods Resort with a complete Sanity-ready visual library of stills and multi-aspect property films engineered to win direct weekend villa reservations.",
    coverImage: "/placeholders/resort-cover.svg",
    gallery: [
      "/placeholders/resort-photo-1.svg",
      "/placeholders/resort-photo-2.svg",
      "/placeholders/resort-photo-3.svg",
      "/placeholders/resort-photo-4.svg",
      "/placeholders/resort-photo-5.svg",
      "/placeholders/resort-photo-6.svg",
    ],
    videos: [
      {
        id: "amber-woods-master-film",
        title: "Amber Woods Flagship Resort Film",
        format: "4K Anamorphic · 16:9",
        duration: "02:15",
        posterImage: "/placeholders/video-poster-film.svg",
        videoUrl: "/assets/videos/amber-showreel.mp4",
        aspect: "landscape",
      },
      {
        id: "amber-woods-villa-reel",
        title: "Private Pool Villa Dawn Walkthrough",
        format: "Social Vertical Reel · 9:16",
        duration: "00:34",
        posterImage: "/placeholders/video-poster-reel.svg",
        videoUrl: "/assets/videos/hero-cinematic.mp4",
        aspect: "vertical",
      },
      {
        id: "amber-woods-drone-pass",
        title: "Wayanad Canopy & Infinity Deck Drone Pass",
        format: "DGCA Aerial Cinema · 4K 60fps",
        duration: "00:52",
        posterImage: "/placeholders/video-poster-drone.svg",
        videoUrl: "/assets/videos/amber-showreel.mp4",
        aspect: "landscape",
      },
    ],
    videoSrc: "/assets/videos/amber-showreel.mp4",
    featured: true,
  },
  {
    id: "silent-slopes-resort",
    slug: "silent-slopes-resort",
    title: "Silent Slopes Eco Resort",
    client: "Silent Slopes Retreats",
    category: "Resorts",
    location: "Western Ghats, Kerala",
    year: "2026",
    servicesProvided: [
      "Eco-Resort Editorial Photography",
      "Hillside Chalet Aerial Cinematography",
      "Sound-Designed Monsoon Mood Films",
      "OTA & Website Hero Visuals",
    ],
    shortDescription:
      "Elevated hillside cottage stills and atmospheric ridge-line films crafted for a sustainable retreat perched above cloud-covered valleys.",
    overview:
      "Silent Slopes Eco Resort focuses on slow living amidst spice plantations and cloud decks. KODE captured every timber cabin, cliffside tea lounge, and walking trail across golden hour and monsoon mist.",
    creativeDirection:
      "Zero harsh artificial strobes — relying on diffused morning skylight, tactile organic shadows, and gentle gimbal tracking shots that let guests feel the mountain breeze.",
    challenge:
      "Outdated daytime phone snapshots flattened the dramatic elevation drops and failed to attract higher-ticket experiential travelers.",
    solution:
      "Shot multi-bracketed architectural stills paired with slow-shutter cliffside drone reveals and immersive nature ASMR reels built for direct Instagram and web bookings.",
    resultsPlaceholder:
      "Replaced fragmented snapshot listings with cohesive architectural stills and moody ridge-line films driving premium direct stay inquiries.",
    coverImage: "/placeholders/resort-photo-2.svg",
    gallery: [
      "/placeholders/resort-photo-1.svg",
      "/placeholders/resort-photo-2.svg",
      "/placeholders/resort-photo-3.svg",
      "/placeholders/resort-photo-4.svg",
      "/placeholders/resort-photo-5.svg",
      "/placeholders/resort-photo-6.svg",
    ],
    videos: [
      {
        id: "silent-slopes-hero-film",
        title: "Silent Slopes Hillside Mood Film",
        format: "4K Cinema Grade · 16:9",
        duration: "01:48",
        posterImage: "/placeholders/video-poster-film.svg",
        videoUrl: "/assets/videos/hero-cinematic.mp4",
        aspect: "landscape",
      },
      {
        id: "silent-slopes-reel",
        title: "Cloud Deck Morning Pour Reel",
        format: "Vertical Story Cut · 9:16",
        duration: "00:28",
        posterImage: "/placeholders/video-poster-reel.svg",
        videoUrl: "/assets/videos/amber-showreel.mp4",
        aspect: "vertical",
      },
      {
        id: "silent-slopes-drone",
        title: "Western Ghats Ridge Flyover",
        format: "4K Aerial Mapping · 16:9",
        duration: "00:46",
        posterImage: "/placeholders/video-poster-drone.svg",
        videoUrl: "/assets/videos/hero-cinematic.mp4",
        aspect: "landscape",
      },
    ],
    videoSrc: "/assets/videos/hero-cinematic.mp4",
    featured: true,
  },
  {
    id: "allison-resort",
    slug: "allison-resort",
    title: "Allison Lakefront Resort",
    client: "Allison Hospitality Group",
    category: "Resorts",
    location: "Kerala Backwaters",
    year: "2026",
    servicesProvided: [
      "Hospitality Suite Photography",
      "Golden Hour Sunset Teaser Videos",
      "Guest Experience & Dining Visuals",
      "Direct Booking Ad Creative Kit",
    ],
    shortDescription:
      "Boutique waterfront resort photography and twilight hospitality motion capturing lakeside decks, tranquil suites, and curated evening dining.",
    overview:
      "Allison Lakefront Resort needed a refined digital facelift ahead of peak holiday travel. KODE Productions stepped in to unify exterior waterfront architecture, interior rooms, and curated guest rituals.",
    creativeDirection:
      "Warm tungsten candlelight balanced against serene indigo dusk skies along the waterline, delivering calm visual rhythm across every still and reel.",
    challenge:
      "Inconsistent third-party imagery across OTAs and social channels diluted trust for family groups and honeymoon bookers.",
    solution:
      "Delivered calibrated suite interiors, twilight exterior frames, and fast-paced hospitality teaser videos standardized for web and paid social funnels.",
    resultsPlaceholder:
      "Standardized OTA and direct website conversion visuals with synchronized property photography and waterfront motion reels.",
    coverImage: "/placeholders/resort-photo-4.svg",
    gallery: [
      "/placeholders/resort-photo-3.svg",
      "/placeholders/resort-photo-4.svg",
      "/placeholders/resort-photo-5.svg",
      "/placeholders/resort-photo-6.svg",
      "/placeholders/resort-cover.svg",
    ],
    videos: [
      {
        id: "allison-twilight-showcase",
        title: "Allison Waterfront & Suite Film",
        format: "4K Brand Cut · 16:9",
        duration: "01:32",
        posterImage: "/placeholders/video-poster-film.svg",
        videoUrl: "/assets/videos/amber-showreel.mp4",
        aspect: "landscape",
      },
      {
        id: "allison-dining-reel",
        title: "Lakeside Sunset Dinner Reel",
        format: "Vertical Ad Reel · 9:16",
        duration: "00:30",
        posterImage: "/placeholders/video-poster-reel.svg",
        videoUrl: "/assets/videos/hero-cinematic.mp4",
        aspect: "vertical",
      },
    ],
    videoSrc: "/assets/videos/amber-showreel.mp4",
    featured: true,
  },
  {
    id: "sukoon-cafe-bistro",
    slug: "sukoon-cafe-bistro",
    title: "Sukoon Artisanal Cafe & Bistro",
    client: "Sukoon Culinary Spaces",
    category: "Cafes & Restaurants",
    location: "Calicut, Kerala",
    year: "2026",
    servicesProvided: [
      "Macro Culinary & Pour-Over Photography",
      "120fps Kitchen & Espresso Slow Motion",
      "Architectural Cafe Interior Stills",
      "Sound-Designed Instagram Food Reels",
    ],
    shortDescription:
      "Sensory-first cafe storytelling blending steaming pour-over macros, artisan sourdough plating, and warm terrazzo dining ambiance.",
    overview:
      "Sukoon Artisanal Cafe & Bistro redefines neighborhood specialty coffee in Calicut. KODE produced their flagship visual library capturing crema swirls, pastry lamination, and sunlit courtyard conversations.",
    creativeDirection:
      "Macro 120fps slow motion paired with directional morning window light and crisp ASMR espresso SFX designed to halt social scrollers on mobile.",
    challenge:
      "Needed signature menu visuals and high-retention short-form video loops capable of pulling young coffee enthusiasts and weekend diners from geo-fenced ads.",
    solution:
      "Shot a full menu photography deck plus 3 rhythmic vertical and widescreen cafe reels tailored for Instagram growth and Google Maps menu listings.",
    resultsPlaceholder:
      "Drove measurable organic reel saves and consistent weekend walk-in tables from geo-targeted local launch campaigns.",
    coverImage: "/placeholders/cafe-cover.svg",
    gallery: [
      "/placeholders/cafe-photo-1.svg",
      "/placeholders/cafe-photo-2.svg",
      "/placeholders/cafe-photo-3.svg",
      "/placeholders/cafe-photo-4.svg",
      "/placeholders/cafe-photo-5.svg",
    ],
    videos: [
      {
        id: "sukoon-espresso-film",
        title: "Sukoon Roast & Bistro Ambience Film",
        format: "120fps Cinema Cut · 16:9",
        duration: "01:18",
        posterImage: "/placeholders/video-poster-film.svg",
        videoUrl: "/assets/videos/hero-cinematic.mp4",
        aspect: "landscape",
      },
      {
        id: "sukoon-pour-over-reel",
        title: "ASMR Espresso & Croissant Loop",
        format: "Viral Vertical Reel · 9:16",
        duration: "00:24",
        posterImage: "/placeholders/video-poster-reel.svg",
        videoUrl: "/assets/videos/amber-showreel.mp4",
        aspect: "vertical",
      },
      {
        id: "sukoon-evening-tour",
        title: "Courtyard Twilight Service Walkthrough",
        format: "Storytelling Reel · 9:16",
        duration: "00:36",
        posterImage: "/placeholders/video-poster-drone.svg",
        videoUrl: "/assets/videos/hero-cinematic.mp4",
        aspect: "vertical",
      },
    ],
    videoSrc: "/assets/videos/hero-cinematic.mp4",
    featured: true,
  },
  {
    id: "kora-roastery-cafe",
    slug: "kora-roastery-cafe",
    title: "Kora Specialty Coffee & Roastery",
    client: "Kora Coffee Co.",
    category: "Cafes & Restaurants",
    location: "Kochi, Kerala",
    year: "2026",
    servicesProvided: [
      "Roastery Interior & Bar Photography",
      "Barista Craft & Latte Art Reels",
      "Specialty Beverage Campaign Ads",
      "Seasonal Menu Visual Refresh",
    ],
    shortDescription:
      "Industrial-minimalist specialty roastery stills and high-energy barista workflow reels engineered for daily urban cafe footfall.",
    overview:
      "Kora Specialty Coffee & Roastery combines small-batch bean roasting with an open-bar tasting counter in Kochi. KODE captured both the tactile machinery and calm morning customer rituals.",
    creativeDirection:
      "Clean geometric compositions highlighting brushed steel grinders, matte ceramic cups, and fast whip-pan cuts synced to percussive acoustic audio.",
    challenge:
      "Launching a new urban flagship space in a competitive neighborhood required an unmistakable visual aesthetic across billboards, Instagram, and delivery apps.",
    solution:
      "Created an adaptable photo-and-video launch bank showcasing signature cold brews, single-origin bags, and barista craft in crisp detail.",
    resultsPlaceholder:
      "Positioned Kora as a design-forward neighborhood staple with cohesive menu photography and scroll-stopping launch reels.",
    coverImage: "/placeholders/cafe-photo-2.svg",
    gallery: [
      "/placeholders/cafe-photo-1.svg",
      "/placeholders/cafe-photo-2.svg",
      "/placeholders/cafe-photo-3.svg",
      "/placeholders/cafe-photo-4.svg",
      "/placeholders/cafe-cover.svg",
    ],
    videos: [
      {
        id: "kora-roastery-reel",
        title: "Kora Small-Batch Roast & Brew Film",
        format: "4K Studio Edit · 16:9",
        duration: "01:12",
        posterImage: "/placeholders/video-poster-film.svg",
        videoUrl: "/assets/videos/amber-showreel.mp4",
        aspect: "landscape",
      },
      {
        id: "kora-barista-shorts",
        title: "Iced Matcha & Espresso Bar Cut",
        format: "Vertical Feed Reel · 9:16",
        duration: "00:22",
        posterImage: "/placeholders/video-poster-reel.svg",
        videoUrl: "/assets/videos/hero-cinematic.mp4",
        aspect: "vertical",
      },
    ],
    videoSrc: "/assets/videos/amber-showreel.mp4",
    featured: true,
  },
  {
    id: "vythiri-botanical-cafe",
    slug: "vythiri-botanical-cafe",
    title: "Vythiri Conservatory & Brunch Cafe",
    client: "Vythiri Conservatory Hospitality",
    category: "Cafes & Restaurants",
    location: "Wayanad, Kerala",
    year: "2026",
    servicesProvided: [
      "Glasshouse Architecture Photography",
      "Farm-to-Table Brunch Film Series",
      "Lifestyle Dining Campaigns",
      "Social Carousel & Pin Photography",
    ],
    shortDescription:
      "Sun-drenched conservatory dining visuals pairing lush rainforest glasshouse interiors with plated artisanal brunch campaigns.",
    overview:
      "Situated on an estate trail in Wayanad, Vythiri Conservatory serves weekend brunch amidst tropical botanical foliage. KODE documented every table setting, glass roof light shaft, and pastry spread.",
    creativeDirection:
      "Natural diffused canopy greenery contrasted with crisp linen tablescapes, shallow depth-of-field close-ups, and smooth slider sweeps.",
    challenge:
      "Tourists travelling through Wayanad rarely discovered the off-highway conservatory without visual destination storytelling.",
    solution:
      "Delivered destination-driven stills and serene brunch reels framed around morning mountain light to convert highway travelers into planned cafe stops.",
    resultsPlaceholder:
      "Turned a hidden estate conservatory into a top-saved Wayanad brunch landmark with rich stills and atmospheric cafe videos.",
    coverImage: "/placeholders/cafe-photo-4.svg",
    gallery: [
      "/placeholders/cafe-photo-2.svg",
      "/placeholders/cafe-photo-3.svg",
      "/placeholders/cafe-photo-4.svg",
      "/placeholders/cafe-photo-5.svg",
      "/placeholders/cafe-cover.svg",
    ],
    videos: [
      {
        id: "vythiri-glasshouse-film",
        title: "Vythiri Conservatory Morning Light Film",
        format: "4K Lifestyle Film · 16:9",
        duration: "01:26",
        posterImage: "/placeholders/video-poster-film.svg",
        videoUrl: "/assets/videos/hero-cinematic.mp4",
        aspect: "landscape",
      },
      {
        id: "vythiri-brunch-reel",
        title: "Glasshouse Brunch Spread Reel",
        format: "Instagram Vertical · 9:16",
        duration: "00:26",
        posterImage: "/placeholders/video-poster-reel.svg",
        videoUrl: "/assets/videos/amber-showreel.mp4",
        aspect: "vertical",
      },
    ],
    videoSrc: "/assets/videos/hero-cinematic.mp4",
    featured: false,
  },
  {
    id: "terrawoods-estate",
    slug: "terrawoods-estate",
    title: "Terrawoods Luxury Living",
    client: "Terrawoods Real Estate & Estates",
    category: "Property",
    location: "Kerala",
    year: "2026",
    servicesProvided: [
      "Architectural Exterior & Interior Stills",
      "Masterplan Drone Boundary Cinematography",
      "Luxury Villa Walkthrough Films",
      "Real Estate Brochure & Digital Deck Assets",
    ],
    shortDescription:
      "Architectural visuals, landscape drone mapping, and investor walkthrough films engineered for luxury villa developments.",
    overview:
      "Terrawoods Luxury Living comprises bespoke gated estates crafted with natural stone, sweeping timber eaves, and private pools. KODE produced their high-resolution buyer showcase library.",
    creativeDirection:
      "Vertical distortion-free tilt-shift compositions paired with sweeping dusk drone passes displaying full estate topography and plot scale.",
    challenge:
      "NRI buyers evaluating off-plan and completed luxury villas remotely needed realistic depth, materiality, and architectural confidence.",
    solution:
      "Captured bracketed interior exposure photography plus stabilized architectural walkthrough films and masterplan aerial videos.",
    resultsPlaceholder:
      "Empowered Terrawoods sales teams with investor-ready architectural stills and site walkthrough videos accelerating remote inquiries.",
    coverImage: "/placeholders/property-cover.svg",
    gallery: [
      "/placeholders/property-photo-1.svg",
      "/placeholders/property-photo-2.svg",
      "/placeholders/property-photo-3.svg",
      "/placeholders/property-photo-4.svg",
      "/placeholders/property-cover.svg",
    ],
    videos: [
      {
        id: "terrawoods-walkthrough",
        title: "Terrawoods Model Villa Architectural Tour",
        format: "4K Gimbal Tour · 16:9",
        duration: "02:05",
        posterImage: "/placeholders/video-poster-film.svg",
        videoUrl: "/assets/videos/amber-showreel.mp4",
        aspect: "landscape",
      },
      {
        id: "terrawoods-drone-map",
        title: "Estate Topography & Skyline Aerials",
        format: "DGCA 4K Drone · 16:9",
        duration: "01:02",
        posterImage: "/placeholders/video-poster-drone.svg",
        videoUrl: "/assets/videos/hero-cinematic.mp4",
        aspect: "landscape",
      },
    ],
    videoSrc: "/assets/videos/amber-showreel.mp4",
    featured: true,
  },
  {
    id: "m-tree-equipments",
    slug: "m-tree-equipments",
    title: "M Tree Equipments",
    client: "M Tree Commercial Machinery",
    category: "Commercial Production",
    location: "Kerala & South India",
    year: "2026",
    servicesProvided: [
      "Commercial Product Stills",
      "Brand Showreel & Machinery Motion",
      "Technical Studio Lighting",
      "B2B Catalog Visual Standardization",
    ],
    shortDescription:
      "Crisp industrial lighting, precision commercial product stills, and kinetic brand films for M Tree Equipments' B2B rollout.",
    overview:
      "M Tree Equipments sought to elevate an industrial machinery line with authoritative B2B visual storytelling. KODE built controlled studio lighting setups highlighting build quality and hardware finishes.",
    creativeDirection:
      "Bold geometric framing, metallic rim highlights, and dynamic motorized slider shots demonstrating reliability and precision.",
    challenge:
      "Needed uniform, high-contrast commercial imagery across digital catalogs, exhibition booths, and LinkedIn campaigns.",
    solution:
      "Produced commercial studio photography alongside a punchy B2B product film engineered for distributor pitch decks and web headers.",
    resultsPlaceholder:
      "Transformed industrial catalog assets into a bold, cohesive commercial photo and video suite built for B2B buyers.",
    coverImage: "/placeholders/commercial-cover.svg",
    gallery: [
      "/placeholders/commercial-photo-1.svg",
      "/placeholders/commercial-photo-2.svg",
      "/placeholders/commercial-photo-3.svg",
      "/placeholders/commercial-cover.svg",
    ],
    videos: [
      {
        id: "m-tree-brand-film",
        title: "M Tree Precision Machinery Showcase",
        format: "4K Commercial Cut · 16:9",
        duration: "01:15",
        posterImage: "/placeholders/video-poster-film.svg",
        videoUrl: "/assets/videos/hero-cinematic.mp4",
        aspect: "landscape",
      },
      {
        id: "m-tree-slider-reel",
        title: "Studio Lighting Detail Teaser",
        format: "Vertical B2B Reel · 9:16",
        duration: "00:25",
        posterImage: "/placeholders/video-poster-reel.svg",
        videoUrl: "/assets/videos/amber-showreel.mp4",
        aspect: "vertical",
      },
    ],
    videoSrc: "/assets/videos/hero-cinematic.mp4",
    featured: false,
  },
];

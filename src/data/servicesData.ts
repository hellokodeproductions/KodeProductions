export interface ServiceItem {
  id: string;
  slug: string;
  code: string;
  title: string;
  subtitle: string;
  tagline: string;
  shortDescription: string;
  fullDescription: string;
  heroImage: string;
  deliverables: string[];
  process: { step: string; title: string; description: string }[];
  faqs: { question: string; answer: string }[];
  accentColor: string;
  seoKeywords: string[];
}

export const servicesData: ServiceItem[] = [
  {
    id: "stay-stories",
    slug: "resort-hospitality-production",
    code: "01",
    title: "Stay Stories",
    subtitle: "Resort & Hospitality Production",
    tagline: "Cinematic visuals that turn vacation seekers into confirmed bookings.",
    shortDescription:
      "Full-scale cinematic production for luxury resorts, boutique villas, and hotels. Combining architectural photography, 4K aerial drone filmmaking, room lighting, and social reels.",
    fullDescription:
      "As a premier Resort Marketing Agency in Kerala, we know resort marketing begins with emotion. Travelers don't book rooms—they book feelings: morning mist rolling over the Wayanad hills, infinity pool sunsets, and serene private retreats. At KODE Productions, we specialize in high-end resort photography, 4K aerial drone filmmaking, interior styling, and short-form social reels that showcase the soul of your hospitality brand.",
    heroImage: "/assets/projects/amber-resort/DSC07010.jpg",
    accentColor: "#703fed",
    seoKeywords: [
      "Resort Marketing Agency in Kerala",
      "Resort Photography in Kerala",
      "Hospitality Marketing Agency",
      "Luxury Resort Production Kerala",
    ],
    deliverables: [
      "Full resort and architectural photography covering all exteriors and landscapes",
      "Room, villa, and suite interior styling and ambient lighting captures",
      "Cinematic 4K property showcase films with custom sound design",
      "High-altitude 4K drone videography and panoramic aerial photography",
      "Bespoke dining, signature cuisine, and pool ambience production",
      "High-converting Instagram reels and vertical TikTok/YouTube Shorts",
      "360° virtual property walk-through tours",
      "Social media grid cover designs and mini property brochures",
    ],
    process: [
      {
        step: "01",
        title: "On-Site Reconnaissance & Lighting Timing",
        description:
          "We analyze golden hours, sunrise mist, architectural highlights, and unique property experiences before rolling camera.",
      },
      {
        step: "02",
        title: "High-Production Shoot Day",
        description:
          "Full cinema rig cameras, prime lenses, stabilized gimbals, and licensed drone pilots capture every angle in 4K.",
      },
      {
        step: "03",
        title: "Editorial Post-Production",
        description:
          "Film-grade color grading, licensed emotional sound design, soundscapes of nature, and precise reel editing.",
      },
      {
        step: "04",
        title: "Multi-Format Delivery",
        description:
          "High-res client gallery for print/website, RAW archives, and formatted vertical social assets ready to publish.",
      },
    ],
    faqs: [
      {
        question: "How long does a resort production shoot take?",
        answer:
          "A standard resort shoot typically takes 1 to 2 full production days to capture morning golden hour, midday architectural lines, evening mood lighting, and twilight shots.",
      },
      {
        question: "Do you provide drone permits and licensed pilots?",
        answer:
          "Yes, all drone operations are conducted by experienced drone operators following regional flight regulations.",
      },
      {
        question: "How many edited photos and videos do we receive?",
        answer:
          "Depending on the package (Starter, Growth, or Performance), packages range from 30 to over 100 high-res color-graded photos, 1 to 5 social reels, and full highlight films.",
      },
    ],
  },
  {
    id: "resort-photo-video",
    slug: "resort-photography-videography",
    code: "02",
    title: "Resort Photography & Videography",
    subtitle: "Cinema Visuals for Hospitality",
    tagline: "Magazine-grade photography and films engineered for direct bookings.",
    shortDescription:
      "Premier resort photography in Kerala. We document villa architecture, infinity pools, dining atmospheres, and sunrise vistas with high dynamic range cameras and cinema primes.",
    fullDescription:
      "Capturing a resort requires an eye for natural light, spatial balance, and emotional connection. As Kerala's specialized resort photography and videography studio, KODE Productions delivers imagery that stands out on OTAs, social media, and luxury travel publications. We banish flat, distorted wide-angle shots in favor of rich, depth-filled frames that command premium room rates.",
    heroImage: "/assets/projects/amber-resort/DSC07015.jpg",
    accentColor: "#703fed",
    seoKeywords: [
      "Resort Photography in Kerala",
      "Resort Videography Kerala",
      "Hotel Photography Wayanad",
      "Hospitality Videographer Kerala",
    ],
    deliverables: [
      "High Dynamic Range (HDR) architectural exterior & landscape photography",
      "Interior room, cottage, and presidential suite editorial captures",
      "4K 60fps / 120fps slow-motion property highlight film",
      "Licensed aerial drone photography and fly-through videos",
      "Dining, cocktail, and culinary lifestyle sessions",
      "Curated digital client gallery with instant RAW download rights",
    ],
    process: [
      {
        step: "01",
        title: "Property Walkthrough",
        description: "Mapping angle priorities, sun orientation, and signature architectural details.",
      },
      {
        step: "02",
        title: "Golden Hour Capture",
        description: "Executing dawn and twilight shoots for glowing exterior and pool reflections.",
      },
      {
        step: "03",
        title: "Interior Staging",
        description: "Precision room dressing, curtain styling, and balanced interior lighting.",
      },
      {
        step: "04",
        title: "Master Color Grade",
        description: "DaVinci Resolve film color science providing warm, inviting tones.",
      },
    ],
    faqs: [
      {
        question: "Do you travel across all districts in Kerala?",
        answer:
          "Yes, we regularly shoot throughout Wayanad, Munnar, Thekkady, Varkala, Kovalam, Kochi, and Vagamon.",
      },
    ],
  },
  {
    id: "cafe-photography-production",
    slug: "cafe-photography-production",
    code: "03",
    title: "Cafe Photography & Production",
    subtitle: "Artisanal Food, Beverage & Ambiance",
    tagline: "Mouth-watering culinary visuals that pack tables every weekend.",
    shortDescription:
      "Specialized cafe photography in Kerala. High-energy food reels, barista action captures, interior dining moods, and signature dish spotlights designed for viral local reach.",
    fullDescription:
      "Modern cafes and bistros win on visual appetite appeal. At KODE Productions, we capture the steam rising from freshly pulled espresso, the glisten of artisanal sourdough pizzas, and the vibrant social atmosphere of your cafe. Our culinary productions are crafted to stop Instagram scrollers in their tracks and convert cravings into foot traffic.",
    heroImage: "/assets/projects/cafes/cafe-ambience.jpg",
    accentColor: "#703fed",
    seoKeywords: [
      "Cafe Photography in Kerala",
      "Food Photography Calicut",
      "Restaurant Videography Kerala",
      "Cafe Social Media Reels",
    ],
    deliverables: [
      "Food and beverage tabletop styling and macro photography",
      "Signature dishes, seasonal menus, and cocktail specials",
      "Barista craft, kitchen prep, and dynamic plating reels",
      "Interior architectural styling, counter design, and seating ambience",
      "Social media grid cover creatives and promo video edits",
      "High-resolution files formatted for Zomato, Swiggy, and Google Maps",
    ],
    process: [
      {
        step: "01",
        title: "Menu & Dish Curation",
        description: "Selecting 8-15 hero dishes and signature beverages for optimal visual presentation.",
      },
      {
        step: "02",
        title: "Macro Culinary Shoot",
        description: "Using specialized directional lighting and macro lenses to highlight textures.",
      },
      {
        step: "03",
        title: "Dynamic Reel Production",
        description: "Shooting high-frame-rate pulls, pours, slices, and customer lifestyle moments.",
      },
      {
        step: "04",
        title: "Social Assets Delivery",
        description: "Exporting 9:16 vertical reels with trending sound suggestions.",
      },
    ],
    faqs: [
      {
        question: "Do you provide food styling props?",
        answer:
          "We bring professional lighting, diffusers, and reflectors. We collaborate with your head chef or barista for garnish and plating.",
      },
    ],
  },
  {
    id: "property-photo-video",
    slug: "property-photography-videography",
    code: "04",
    title: "Property Photography & Videography",
    subtitle: "Luxury Real Estate & Villa Architecture",
    tagline: "Prestige visuals that justify multi-crore property valuations.",
    shortDescription:
      "High-end architectural photography, 4K drone surveys, virtual walkthroughs, and developer sales brochures for gated villas, estates, and commercial real estate.",
    fullDescription:
      "Selling luxury real estate requires communicating craftsmanship, prestige, and spatial elegance. KODE Productions provides architectural imaging that respects geometric lines without distortion, combined with panoramic drone videography that illustrates surrounding greenery, accessibility, and neighborhood value.",
    heroImage: "/assets/projects/property/terrawoods-1.jpg",
    accentColor: "#703fed",
    seoKeywords: [
      "Property Photography in Kerala",
      "Real Estate Drone Kerala",
      "Architectural Photography Kerala",
      "Villa Marketing Wayanad",
    ],
    deliverables: [
      "Perspective-controlled architectural photography",
      "4K aerial drone mapping and cinematic flyovers",
      "Walkthrough films capturing flow, scale, and luxury finishes",
      "Digital sales brochures and print-ready floor plan guides",
      "360° interactive virtual tours for remote investors",
      "Social media ad creative packages for NRI buyer targeting",
    ],
    process: [
      {
        step: "01",
        title: "Site Survey",
        description: "Analyzing sunlight angles across elevations and drone flight corridors.",
      },
      {
        step: "02",
        title: "Architectural Shoot",
        description: "Multi-bracketed strobe-assisted imaging for balanced window views.",
      },
      {
        step: "03",
        title: "Aerial Sweep",
        description: "Cinematic drone orbits showcasing property boundaries and connectivity.",
      },
      {
        step: "04",
        title: "Brochure Master",
        description: "High-resolution delivery ready for print, hoardings, and digital campaigns.",
      },
    ],
    faqs: [
      {
        question: "Can these assets be used for hoardings and large billboards?",
        answer:
          "Yes! We deliver ultra-high-resolution RAW-processed files suitable for multi-meter hoardings and print publications.",
      },
    ],
  },
  {
    id: "growth-engine",
    slug: "performance-marketing",
    code: "05",
    title: "Growth Engine",
    subtitle: "Performance Marketing Agency in Kerala",
    tagline: "High-return paid advertising that fills resort rooms and drives sales.",
    shortDescription:
      "Targeted Meta Ads (Instagram/Facebook) and Google Ads campaigns built specifically for hospitality, resorts, and growing businesses seeking direct booking conversions.",
    fullDescription:
      "As a data-driven Performance Marketing Agency in Kerala, KODE Productions combines cinema-grade visual creatives with ruthless ad optimization. We build multi-tiered booking funnels that target weekend vacationers, family holidaymakers, and corporate groups, generating qualified WhatsApp leads and direct reservations without exorbitant OTA fees.",
    heroImage: "/assets/brand/brand-page-14.jpg",
    accentColor: "#703fed",
    seoKeywords: [
      "Performance Marketing Agency in Kerala",
      "Digital Marketing Agency in Kerala",
      "Resort Lead Generation Kerala",
      "Meta Ads for Hotels Kerala",
    ],
    deliverables: [
      "Meta Ads & Google Ads campaign architecture and account setup",
      "Audience targeting (high-income travelers, weekend getaways, couples)",
      "High-converting video ad creatives utilizing KODE production footage",
      "Persuasive direct-response ad copy and conversion messaging",
      "Custom WhatsApp click-to-chat funnels and lead verification",
      "Conversion tracking, Meta Pixel, and Google Tag Manager integration",
      "Continuous A/B split testing of hooks, audiences, and offers",
      "Transparent monthly ROI and lead cost reporting",
    ],
    process: [
      {
        step: "01",
        title: "Audience Audit",
        description: "Analyzing booking cycles, customer demographics, and competitive price positioning.",
      },
      {
        step: "02",
        title: "Funnel Build",
        description: "Creating top-of-funnel video hooks down to bottom-of-funnel WhatsApp booking prompts.",
      },
      {
        step: "03",
        title: "Launch & Optimize",
        description: "Active daily bid management, audience exclusions, and creative rotation.",
      },
      {
        step: "04",
        title: "Scale Profitable Ads",
        description: "Increasing budgets on winning creatives while maintaining low cost per qualified booking.",
      },
    ],
    faqs: [
      {
        question: "How does this compare to paying OTA commissions?",
        answer:
          "OTA commissions typically consume 18–25% of total booking value. A well-optimized direct ad funnel usually achieves a customer acquisition cost of 3–6%, preserving your profit margins.",
      },
    ],
  },
  {
    id: "lead-generation-services",
    slug: "lead-generation-services",
    code: "06",
    title: "Lead Generation Services",
    subtitle: "Qualified Inquiries & Booking Funnels",
    tagline: "Turn online attention into predictable, qualified customer inquiries.",
    shortDescription:
      "Direct-response lead generation for resorts, property developers, and service businesses. High-intent lead forms, direct WhatsApp booking pipelines, and CRM integration.",
    fullDescription:
      "Attracting clicks is easy; attracting qualified buyers who can afford your premium rates is where most marketing agencies fail. Our Lead Generation Services focus strictly on customer quality: verified phone numbers, pre-qualified travel dates, and seamless WhatsApp automation that connects ready-to-book clients directly to your front desk.",
    heroImage: "/assets/brand/brand-page-7.jpg",
    accentColor: "#703fed",
    seoKeywords: [
      "Lead Generation Services Kerala",
      "Hotel Booking Lead Funnels",
      "Direct Booking Agency Kerala",
      "Real Estate Lead Generation Kerala",
    ],
    deliverables: [
      "Custom high-converting lead capture landing pages",
      "Direct WhatsApp Business API and chat routing funnels",
      "Pre-qualification form fields (budget, guest count, preferred dates)",
      "Automated lead delivery directly to your sales team's phone",
      "Retargeting funnels for abandoned website inquiries",
      "Weekly inquiry audits and sales conversion coaching",
    ],
    process: [
      {
        step: "01",
        title: "Qualification Framework",
        description: "Defining minimum budget and booking parameters to filter out unqualified inquiries.",
      },
      {
        step: "02",
        title: "Frictionless Funnel",
        description: "Integrating one-tap WhatsApp pre-filled messaging for high mobile conversion.",
      },
      {
        step: "03",
        title: "Traffic Activation",
        description: "Driving targeted high-intent traffic via search ads and targeted social reels.",
      },
      {
        step: "04",
        title: "Conversion Tracking",
        description: "Monitoring which specific creatives generated the highest closing reservations.",
      },
    ],
    faqs: [
      {
        question: "Can you integrate leads into our existing PMS or CRM?",
        answer:
          "Yes! We can connect leads directly to WhatsApp, Google Sheets, email alerts, or hospitality CRM systems.",
      },
    ],
  },
  {
    id: "social-presence",
    slug: "social-media-marketing",
    code: "07",
    title: "Social Presence",
    subtitle: "Social Media Marketing Agency",
    tagline: "Build a brand that commands attention and inspires a loyal community.",
    shortDescription:
      "End-to-end Instagram and social media management for resorts and lifestyle brands. Cinematic reels, aesthetic feeds, scheduled publishing, and community engagement.",
    fullDescription:
      "Your Instagram feed is your brand's modern digital lobby. For hospitality destinations and premium cafes, an inconsistent or low-resolution profile damages perceived value. KODE manages your entire social presence with cohesive visual design, trending audio curation, storytelling captions, and purposeful content designed to drive saves, shares, and inquiries.",
    heroImage: "/assets/brand/brand-page-7.jpg",
    accentColor: "#703fed",
    seoKeywords: [
      "Digital Marketing Agency in Kerala",
      "Social Media Agency Wayanad",
      "Hospitality Social Media Kerala",
      "Instagram Marketing for Resorts",
    ],
    deliverables: [
      "Monthly content calendar with planned themes, dates, and campaign hooks",
      "8 to 16 aesthetic static posts and carousel designs per month",
      "2 to 8 high-engagement cinematic Instagram reels and short-form edits",
      "10 to 25 engaging story sequences with interactive polls and stickers",
      "High-converting caption copywriting and targeted niche hashtag research",
      "Active comment and direct message (DM) monitoring and lead redirection",
      "Competitor benchmarking and monthly analytics reporting",
      "Special festival, holiday, and weekend promotional campaigns",
    ],
    process: [
      {
        step: "01",
        title: "Brand Aesthetic Alignment",
        description: "Establishing your visual grid style, color palette, and tone of voice.",
      },
      {
        step: "02",
        title: "Content Batching & Scheduling",
        description: "Monthly posts and reels are edited, captioned, and scheduled ahead for consistency.",
      },
      {
        step: "03",
        title: "Community & Story Engagement",
        description: "Daily stories and prompt DM responses keep your audience actively engaged.",
      },
      {
        step: "04",
        title: "Growth Optimization",
        description: "Monthly review analyzing reach, profile visits, follower velocity, and inquiries.",
      },
    ],
    faqs: [
      {
        question: "Do you shoot new footage every month?",
        answer:
          "Our standard social packages edit client-provided footage or assets from our production shoots. On-location shoot days can be added or bundled with our Stay Stories packages.",
      },
    ],
  },
  {
    id: "digital-experiences",
    slug: "website-development",
    code: "08",
    title: "Digital Experiences",
    subtitle: "Website Development Company in Kerala",
    tagline: "Fast, immersive, conversion-first websites crafted for modern luxury brands.",
    shortDescription:
      "Custom, mobile-optimized, ultra-responsive websites engineered for resorts, hospitality groups, and growing businesses. Built with Next.js, sub-second speed, and direct booking funnels.",
    fullDescription:
      "Your website should be as breathtaking as your physical destination. As a specialized Website Development Company in Kerala, we engineer bespoke web experiences that load instantly, feature cinematic video hero sections, showcase room galleries with intuitive room details, and seamlessly convert visitors through integrated WhatsApp booking, direct phone links, or custom inquiry forms.",
    heroImage: "/assets/brand/brand-page-15.jpg",
    accentColor: "#703fed",
    seoKeywords: [
      "Website Development Company in Kerala",
      "Resort Website Design Kerala",
      "Hospitality Web Development",
      "Custom Next.js Agency Kerala",
    ],
    deliverables: [
      "Custom UI/UX design tailored specifically to your brand identity",
      "100% responsive fluid design across desktop, laptop, tablet, and mobile",
      "Cinematic video backgrounds and micro-interactions",
      "Room, amenity, and dining showcase galleries",
      "Instant WhatsApp booking buttons and conversion-focused enquiry forms",
      "Technical SEO architecture, semantic HTML5, and Schema.org markup",
      "Core Web Vitals optimization for sub-second page loading speed",
      "Google Analytics 4 and Google Search Console integration",
      "Full SSL security, robots.txt, and automated XML sitemap generation",
    ],
    process: [
      {
        step: "01",
        title: "Information Architecture",
        description: "Mapping out user journeys, room booking paths, and high-conversion touchpoints.",
      },
      {
        step: "02",
        title: "High-Fidelity Visual Design",
        description: "Crafting editorial typography, dark themes, and interactive prototypes.",
      },
      {
        step: "03",
        title: "Modern Next.js Implementation",
        description: "Clean TypeScript and Tailwind CSS with fluid animations and responsive optimization.",
      },
      {
        step: "04",
        title: "Testing, SEO & Launch",
        description: "Speed testing, analytics verification, and smooth domain deployment.",
      },
    ],
    faqs: [
      {
        question: "How long does a website project take?",
        answer:
          "Starter websites typically take 7 to 10 days, while custom multi-page Growth and Premium resort platforms take 2 to 3 weeks.",
      },
    ],
  },
  {
    id: "visual-identity",
    slug: "branding-creative-strategy",
    code: "09",
    title: "Visual Identity",
    subtitle: "Creative Production Agency in Kerala",
    tagline: "Timeless brand identities that command premium positioning.",
    shortDescription:
      "From bespoke logomarks and distinct typography to color psychology, brand guidelines, stationery, and creative direction that sets your property apart in crowded markets.",
    fullDescription:
      "A great brand is more than just a logo—it is the unspoken feeling that lingers in every interaction. We define complete brand identity systems for hospitality groups, boutique retreats, cafes, and forward-thinking businesses. We build the visual guidelines, typography rules, color palettes, and brand collateral that make your business instantly recognizable and respected.",
    heroImage: "/assets/brand/brand-page-18.jpg",
    accentColor: "#703fed",
    seoKeywords: [
      "Creative Production Agency in Kerala",
      "Brand Identity Design Kerala",
      "Hospitality Branding Agency",
      "Logo Design & Brand Guidelines",
    ],
    deliverables: [
      "Comprehensive Brand Identity & Strategy Document",
      "Primary, secondary, and sub-mark vector logo suites",
      "Curated brand color palette (Primary, Accents, Neutrals, Digital Dark/Light)",
      "Bespoke typography hierarchy and web-ready font licenses",
      "Brand stationery: business cards, letterheads, invoice templates, folders",
      "Signage, billboard, and exterior architectural mockups",
      "Social media template system (Stories, Carousels, Covers)",
      "Digital brand guidelines PDF for internal and agency use",
    ],
    process: [
      {
        step: "01",
        title: "Brand Discovery & Positioning",
        description: "Uncovering your property's heritage, market differentiators, and target guest demographic.",
      },
      {
        step: "02",
        title: "Concept Exploration",
        description: "Presenting distinct visual directions with moodboards, logo marks, and typography pairings.",
      },
      {
        step: "03",
        title: "Refinement & Identity Expansion",
        description: "Finalizing the chosen concept and expanding it across stationery, signage, and digital collateral.",
      },
      {
        step: "04",
        title: "Master File Delivery",
        description: "Exporting vector AI, SVG, EPS, high-res PNG, and a comprehensive Brand Guideline PDF.",
      },
    ],
    faqs: [
      {
        question: "What files do we receive upon brand completion?",
        answer:
          "You receive full vector files (AI, SVG, PDF), transparent PNGs for light and dark backgrounds, print-ready files, and the official Brand Guideline manual.",
      },
    ],
  },
];

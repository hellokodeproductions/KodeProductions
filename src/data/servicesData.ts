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
      "Full-scale cinematic production for luxury resorts, hotels, and boutique stays. From drone sweeps of mist-covered mountains to intimate villa lighting, we craft stories that inspire travel.",
    fullDescription:
      "Resort marketing begins with emotion. Travelers don't book rooms—they book feelings, mornings with misty mountain views, infinity pool sunsets, and serene retreats. At KODE Productions, we specialize in high-end resort photography, 4K aerial drone filmmaking, room architectural visuals, dining experiences, and short-form social reels that showcase the soul of your hospitality brand.",
    heroImage: "/assets/projects/amber-resort/DSC07010.jpg",
    accentColor: "#703fed",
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
    id: "growth-engine",
    slug: "performance-marketing",
    code: "02",
    title: "Growth Engine",
    subtitle: "Performance Marketing & Lead Generation",
    tagline: "Targeted campaigns built to fill resort calendars and drive direct bookings.",
    shortDescription:
      "High-return paid advertising across Meta (Instagram & Facebook) and Google. We turn high-performing creative production into predictable customer acquisition and qualified inquiries.",
    fullDescription:
      "Creativity without distribution is just art. At KODE Productions, we connect creative storytelling with data-backed performance marketing. We build targeted Meta and Google ad funnels tailored specifically for hospitality, real estate, and lifestyle brands, targeting travelers, families, corporate groups, and weekend getaways with laser-focused conversion campaigns.",
    heroImage: "/assets/brand/brand-page-14.jpg",
    accentColor: "#703fed",
    deliverables: [
      "Multi-platform campaign setup across Meta Ads (Instagram/Facebook) and Google Ads",
      "Laser-targeted audience segmentation (vacationers, couples, weekend travelers, high-intent searches)",
      "High-converting ad creatives utilizing custom KODE video footage and photography",
      "Persuasive ad copy and conversion-focused call-to-actions",
      "Custom lead generation forms and direct WhatsApp click-to-chat funnels",
      "Meta Pixel, Google Tag Manager, and conversion API tracking integration",
      "Continuous A/B testing of hooks, angles, and creatives",
      "Transparent monthly ROI and performance reports",
    ],
    process: [
      {
        step: "01",
        title: "Audience & Competitor Audit",
        description: "We identify your ideal customer profile, booking cycles, pricing sweet spots, and competing offerings.",
      },
      {
        step: "02",
        title: "Funnel & Creative Architecture",
        description: "We map out top-of-funnel awareness reels down to bottom-of-funnel retargeting with booking incentives.",
      },
      {
        step: "03",
        title: "Launch & Daily Optimization",
        description: "Campaigns go live with strict budget controls, cost-per-lead optimization, and ad fatigue monitoring.",
      },
      {
        step: "04",
        title: "Weekly Review & Scale",
        description: "Double down on winning creatives, refine lead qualification, and scale budgets profitably.",
      },
    ],
    faqs: [
      {
        question: "Is ad spend included in the package price?",
        answer:
          "No, the management fee covers strategy, creative production, ad copy, setup, and optimization. Ad spend is paid directly to Meta or Google.",
      },
      {
        question: "How quickly do we start seeing inquiries?",
        answer:
          "Lead campaigns typically begin generating WhatsApp inquiries and bookings within 48 to 72 hours of campaign launch.",
      },
    ],
  },
  {
    id: "social-presence",
    slug: "social-media-marketing",
    code: "03",
    title: "Social Presence",
    subtitle: "Social Media Marketing",
    tagline: "Build a brand that commands attention and inspires a loyal community.",
    shortDescription:
      "End-to-end social media management with cinematic reels, aesthetic static carousels, strategic publishing schedules, and authentic engagement that turns passive scrollers into passionate advocates.",
    fullDescription:
      "Your social profile is your brand's modern flagship store. For resorts, cafes, and luxury brands, an inactive or low-quality feed hurts credibility. KODE manages your entire Instagram and digital presence with cohesive visual aesthetics, trending audio integration, storytelling captions, and purposeful content designed to drive saves, shares, and inquiries.",
    heroImage: "/assets/brand/brand-page-7.jpg",
    accentColor: "#703fed",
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
        description: "We establish your visual grid style, color palette, typography guidelines, and tone of voice.",
      },
      {
        step: "02",
        title: "Content Batching & Scheduling",
        description: "Monthly posts and reels are edited, captioned, and scheduled ahead for seamless consistency.",
      },
      {
        step: "03",
        title: "Community & Story Engagement",
        description: "Daily stories, interactive elements, and prompt DM responses keep your audience engaged.",
      },
      {
        step: "04",
        title: "Growth Optimization",
        description: "Monthly performance review analyzing reach, profile visits, follower velocity, and inquiry volume.",
      },
    ],
    faqs: [
      {
        question: "Do you shoot new footage every month for social media?",
        answer:
          "Our standard social packages edit client-provided footage or assets from our production shoots. On-location shoot days can be added or bundled with our Stay Stories packages.",
      },
    ],
  },
  {
    id: "digital-experiences",
    slug: "website-development",
    code: "04",
    title: "Digital Experiences",
    subtitle: "Website Design & Development",
    tagline: "Fast, immersive, conversion-first websites crafted for modern luxury brands.",
    shortDescription:
      "Custom, mobile-optimized, ultra-responsive websites engineered for resorts, hospitality groups, and growing businesses. Built with clean code, lightning performance, and built-in booking/lead funnels.",
    fullDescription:
      "Your website should be as breathtaking as your physical destination. We engineer bespoke web experiences that load instantly, feature cinematic video hero sections, showcase room galleries with intuitive room details, and seamlessly convert visitors through integrated WhatsApp booking, direct phone links, or custom inquiry forms.",
    heroImage: "/assets/brand/brand-page-15.jpg",
    accentColor: "#703fed",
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
        title: "Information Architecture & Wireframing",
        description: "Mapping out user journeys, room booking paths, and high-conversion touchpoints.",
      },
      {
        step: "02",
        title: "High-Fidelity Visual Design",
        description: "Crafting editorial typography, dark/light themes, and interactive prototypes.",
      },
      {
        step: "03",
        title: "Modern Full-Stack Development",
        description: "Clean Next.js / React implementation with fluid animations and responsive optimization.",
      },
      {
        step: "04",
        title: "Testing, SEO & Launch",
        description: "Cross-browser validation, speed testing, analytics verification, and smooth domain deployment.",
      },
    ],
    faqs: [
      {
        question: "How long does a website project take?",
        answer:
          "Starter websites typically take 7 to 10 days, while custom multi-page Growth and Premium resort platforms take 2 to 3 weeks.",
      },
      {
        question: "Can we manage content ourselves after launch?",
        answer:
          "Yes, we can provide CMS integration (like Sanity or headless WordPress) or maintain the website under our support packages.",
      },
    ],
  },
  {
    id: "visual-identity",
    slug: "branding-creative-strategy",
    code: "05",
    title: "Visual Identity",
    subtitle: "Branding & Creative Strategy",
    tagline: "Timeless brand identities that command premium positioning.",
    shortDescription:
      "From bespoke logomarks and distinct typography to color psychology, brand guidelines, stationery, and creative direction that sets your property apart in crowded markets.",
    fullDescription:
      "A great brand is more than just a logo—it is the unspoken feeling that lingers in every interaction. We define complete brand identity systems for hospitality groups, boutique retreats, cafes, and forward-thinking businesses. We build the visual guidelines, typography rules, color palettes, and brand collateral that make your business instantly recognizable and respected.",
    heroImage: "/assets/brand/brand-page-18.jpg",
    accentColor: "#703fed",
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
  {
    id: "production-house",
    slug: "photography-videography",
    code: "06",
    title: "Production House",
    subtitle: "Professional Photography & Videography",
    tagline: "Cinema-grade commercial production for brands that refuse to look ordinary.",
    shortDescription:
      "Commercial photography, corporate films, product showcases, event coverage, and creative brand films. Equipped with high-end cinema cameras, cinema glass, and masterful post-production.",
    fullDescription:
      "Whether you're unveiling a landmark property, launching a new flagship product, capturing a high-profile hospitality event, or producing a national commercial film, our production team delivers pristine cinematic visuals. We blend narrative storytelling with technical perfection in lighting, sound, and color.",
    heroImage: "/assets/brand/brand-page-3.jpg",
    accentColor: "#703fed",
    deliverables: [
      "Cinema-grade 4K/6K commercial video production",
      "High-resolution commercial, lifestyle, and architectural photography",
      "Corporate brand documentary and founder story films",
      "Specialized drone aerial cinema and FPV fly-throughs",
      "Event and experiential launch coverage",
      "Color grading in DaVinci Resolve with film emulation LUTs",
      "Professional voiceover recording, foley, and licensed score soundtracks",
      "Deliveries formatted for digital, OTT, broadcast, and vertical social formats",
    ],
    process: [
      {
        step: "01",
        title: "Pre-Production & Storyboarding",
        description: "Concept development, scriptwriting, mood boards, call sheets, and gear planning.",
      },
      {
        step: "02",
        title: "Production Shoot",
        description: "Director, DP, lighting technician, sound engineer, and drone operators on set.",
      },
      {
        step: "03",
        title: "Post-Production Crafting",
        description: "Rough cut editing, fine cut, sound design, DaVinci Resolve color grading, and titles.",
      },
      {
        step: "04",
        title: "Master Export & Archiving",
        description: "ProRes 422HQ masters, web-compressed MP4s, and full project archive backup.",
      },
    ],
    faqs: [
      {
        question: "Do you handle shoots outside Kerala?",
        answer:
          "Yes! We regularly travel for hospitality and commercial shoots across South India, Lakshadweep, and international destinations.",
      },
    ],
  },
];

import React from "react";

interface OrganizationSchemaProps {
  url?: string;
  name?: string;
  logo?: string;
  description?: string;
}

export function OrganizationSchema({
  url = "https://kodeproductions.in",
  name = "KODE Productions",
  logo = "https://kodeproductions.in/assets/brand/kode-logo-white.svg",
  description = "Creative production and marketing agency specializing in visual storytelling, resort and hospitality marketing, lead generation, and business growth.",
}: OrganizationSchemaProps) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name,
    alternateName: "KODE Productions — The House of Creatives",
    url,
    logo,
    description,
    founder: {
      "@type": "Person",
      name: "Muhammed Abdulla",
      jobTitle: "Founder & Creative Director",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+91-9746-304-568",
      contactType: "customer service",
      areaServed: "IN",
      availableLanguage: ["en", "ml", "hi"],
    },
    sameAs: [
      "https://instagram.com/kodeproductions",
      "https://wa.me/919746304568",
      "https://linkedin.com",
      "https://youtube.com",
      "https://facebook.com",
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function LocalBusinessSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "KODE Productions",
    image: "https://kodeproductions.in/assets/brand/brand-page-3.jpg",
    "@id": "https://kodeproductions.in/#localbusiness",
    url: "https://kodeproductions.in",
    telephone: "+91-9746-304-568",
    priceRange: "₹₹₹",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Wayanad",
      addressRegion: "Kerala",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: "11.6854",
      longitude: "76.1320",
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ],
      opens: "09:00",
      closes: "19:00",
    },
    areaServed: [
      "Kerala",
      "Wayanad",
      "Calicut",
      "Kochi",
      "Munnar",
      "Karnataka",
      "Tamil Nadu",
      "India",
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function ServiceSchema({
  name,
  description,
  serviceType,
  url,
}: {
  name: string;
  description: string;
  serviceType: string;
  url: string;
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    serviceType,
    description,
    provider: {
      "@type": "Organization",
      name: "KODE Productions",
      url: "https://kodeproductions.in",
    },
    areaServed: {
      "@type": "Country",
      name: "India",
    },
    url,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function BreadcrumbSchema({
  items,
}: {
  items: { name: string; url: string }[];
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function BlogPostSchema({
  title,
  headline,
  description,
  datePublished,
  dateModified,
  image,
  author = "Muhammed Abdulla",
  url,
}: {
  title: string;
  headline: string;
  description: string;
  datePublished: string;
  dateModified?: string;
  image: string;
  author?: string;
  url: string;
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    headline,
    name: title,
    description,
    image: [image],
    datePublished,
    dateModified: dateModified || datePublished,
    author: {
      "@type": "Person",
      name: author,
      jobTitle: "Founder & Creative Director",
      url: "https://kodeproductions.in/about",
    },
    publisher: {
      "@type": "Organization",
      name: "KODE Productions",
      logo: {
        "@type": "ImageObject",
        url: "https://kodeproductions.in/assets/brand/kode-logo-white.svg",
      },
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}


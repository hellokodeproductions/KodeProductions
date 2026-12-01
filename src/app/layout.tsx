import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { OrganizationSchema, LocalBusinessSchema } from "@/components/JsonLd";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import SiteMotionProvider from "@/components/SiteMotionProvider";

const magnetik = localFont({
  src: [
    {
      path: "../fonts/Magnetik-ExtraLight.otf",
      weight: "200",
      style: "normal",
    },
    {
      path: "../fonts/Magnetik-Regular.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../fonts/Magnetik-Medium.otf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../fonts/Magnetik-Bold.otf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-magnetik",
  display: "swap",
});

const montserrat = localFont({
  src: [
    {
      path: "../fonts/Montserrat-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../fonts/Montserrat-SemiBold.ttf",
      weight: "600",
      style: "normal",
    },
  ],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://kodeproductions.in"),
  title: "KODE PRODUCTIONS — The House of Creatives | Resorts & Hospitality Marketing",
  description:
    "Creative production and marketing agency specializing in visual storytelling, resort and hospitality photography, cinematic video production, performance marketing, and business growth.",
  keywords: [
    "KODE Productions",
    "Creative production agency in Kerala",
    "Resort marketing agency in Kerala",
    "Resort photography and videography",
    "Hospitality marketing agency",
    "Performance marketing agency in Kerala",
    "Cafe photography and marketing",
    "Property photography and videography",
    "Website development agency in Kerala",
  ],
  icons: {
    icon: "/assets/brand/kode-symbol.svg",
    apple: "/assets/brand/kode-symbol.svg",
  },
  openGraph: {
    title: "KODE PRODUCTIONS — The House of Creatives",
    description: "We create. We connect. We convert. Creative production and marketing under one roof.",
    url: "https://kodeproductions.in",
    siteName: "KODE Productions",
    images: [
      {
        url: "/assets/brand/brand-page-3.jpg",
        width: 1200,
        height: 630,
        alt: "KODE Productions — The House of Creatives",
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${magnetik.variable} ${montserrat.variable} dark`}>
      <body className="min-h-screen bg-[#07070d] text-white flex flex-col font-sans antialiased selection:bg-[#703fed] selection:text-white">
        <GoogleAnalytics />
        <OrganizationSchema />
        <LocalBusinessSchema />
        <SiteMotionProvider>{children}</SiteMotionProvider>
      </body>
    </html>
  );
}

import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import MotionProvider from "./components/MotionProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://kairotiers.com";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "KairoTiers — Minecraft PvP Tier List & Rankings",
    template: "%s | KairoTiers",
  },
  description:
    "KairoTiers (KTL) is a Minecraft PvP tier list and ranking platform. View player rankings, tiers and leaderboards across Sword, Axe, Mace, NethPot, DiaPot, SMP, UHC and Crystal gamemodes.",
  keywords: [
    "KairoTiers",
    "KTL",
    "Kairo Tiers",
    "KairoTiers Minecraft",
    "Minecraft PvP Tiers",
    "Minecraft PvP Rankings",
    "Minecraft Tier List",
    "Minecraft PvP Tier List",
    "PvP rankings",
    "Minecraft leaderboards",
  ],
  applicationName: "KairoTiers",
  authors: [{ name: "KairoTiers" }],
  creator: "KairoTiers",
  publisher: "KairoTiers",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "KairoTiers",
    title: "KairoTiers — Minecraft PvP Tier List & Rankings",
    description:
      "KairoTiers (KTL) is a Minecraft PvP tier list and ranking platform. View player rankings, tiers and leaderboards across every gamemode.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "KairoTiers — Minecraft PvP Tier List & Rankings",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "KairoTiers — Minecraft PvP Tier List & Rankings",
    description:
      "KairoTiers (KTL) is a Minecraft PvP tier list and ranking platform. View player rankings, tiers and leaderboards across every gamemode.",
    images: ["/og-image.png"],
  },
  icons: {
    icon: [
      { url: "/logo.png", type: "image/png", sizes: "128x128" },
      { url: "/favicon.ico" },
    ],
    shortcut: ["/logo.png"],
    apple: [{ url: "/apple-icon.png", sizes: "128x128", type: "image/png" }],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
    : undefined,
  category: "gaming",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#050505",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "KairoTiers",
      alternateName: ["KTL", "Kairo Tiers"],
      description:
        "KairoTiers is a Minecraft PvP tier list and ranking platform.",
      inLanguage: "en",
    },
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "KairoTiers",
      url: siteUrl,
      logo: {
        "@type": "ImageObject",
        url: `${siteUrl}/logo.png`,
        width: 128,
        height: 128,
      },
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body>
        <div className="grid-overlay"></div>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}

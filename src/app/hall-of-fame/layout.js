export const metadata = {
  title: "Hall Of Fame",
  description:
    "The KairoTiers Hall Of Fame — players who have made their mark in Minecraft PvP rankings.",
  keywords: [
    "KairoTiers Hall Of Fame",
    "Minecraft PvP Hall Of Fame",
    "KairoTiers inductees",
  ],
  alternates: {
    canonical: "/hall-of-fame",
  },
  openGraph: {
    title: "Hall Of Fame | KairoTiers",
    description:
      "The KairoTiers Hall Of Fame — players who have made their mark in Minecraft PvP rankings.",
    url: "/hall-of-fame",
    images: ["/og-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hall Of Fame | KairoTiers",
    description:
      "The KairoTiers Hall Of Fame — players who have made their mark in Minecraft PvP rankings.",
    images: ["/og-image.png"],
  },
};

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://kairotiers.com";

const breadcrumb = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: siteUrl + "/",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Hall Of Fame",
      item: siteUrl + "/hall-of-fame",
    },
  ],
};

export default function HallOfFameLayout({ children }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      {children}
    </>
  );
}

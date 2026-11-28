export const metadata = {
  title: "Minecraft PvP Rankings & Tier List",
  description:
    "Browse the KairoTiers Minecraft PvP rankings and tier list. Compare players across Overall, Sword, Axe, Mace, NethPot, DiaPot, SMP, UHC and Crystal gamemodes.",
  keywords: [
    "Minecraft PvP Rankings",
    "Minecraft Tier List",
    "Minecraft PvP Tiers",
    "KairoTiers rankings",
    "KTL leaderboard",
    "Minecraft PvP leaderboard",
  ],
  alternates: {
    canonical: "/ranking",
  },
  openGraph: {
    title: "Minecraft PvP Rankings & Tier List | KairoTiers",
    description:
      "Browse the KairoTiers Minecraft PvP rankings and tier list across every gamemode.",
    url: "/ranking",
    images: ["/og-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Minecraft PvP Rankings & Tier List | KairoTiers",
    description:
      "Browse the KairoTiers Minecraft PvP rankings and tier list across every gamemode.",
    images: ["/og-image.png"],
  },
};

const breadcrumb = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item:
        (process.env.NEXT_PUBLIC_SITE_URL || "https://kairotiers.com") + "/",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Minecraft PvP Rankings",
      item:
        (process.env.NEXT_PUBLIC_SITE_URL || "https://kairotiers.com") +
        "/ranking",
    },
  ],
};

export default function RankingLayout({ children }) {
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

export const metadata = {
  title: "Hosting",
  description:
    "Hosting for Minecraft servers, Discord bots, game servers and upcoming VPS plans with ZeyronCloud. AMD EPYC 9 hardware, NVMe storage, DDoS protection and five global locations.",
  keywords: [
    "Minecraft hosting",
    "Discord bot hosting",
    "Game server hosting",
    "VPS hosting",
    "ZeyronCloud",
    "KairoTiers hosting",
    "Pterodactyl hosting",
  ],
  alternates: {
    canonical: "/hosting",
  },
  openGraph: {
    title: "Hosting | KairoTiers",
    description:
      "Minecraft, Discord bot, game server and upcoming VPS hosting with ZeyronCloud.",
    url: "/hosting",
    images: ["/og-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hosting | KairoTiers",
    description:
      "Minecraft, Discord bot, game server and upcoming VPS hosting with ZeyronCloud.",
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
      name: "Hosting",
      item: siteUrl + "/hosting",
    },
  ],
};

export default function HostingLayout({ children }) {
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

export const metadata = {
  title: "Team",
  description:
    "Meet the KairoTiers team — owners, administrators, moderators, helpers and testers who keep the community running.",
  keywords: [
    "KairoTiers Team",
    "KairoTiers Staff",
    "KairoTiers Moderators",
    "Minecraft PvP Staff Team",
  ],
  alternates: {
    canonical: "/team",
  },
  openGraph: {
    title: "Team | KairoTiers",
    description:
      "Meet the KairoTiers team — owners, administrators, moderators, helpers and testers.",
    url: "/team",
    images: ["/og-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Team | KairoTiers",
    description:
      "Meet the KairoTiers team — owners, administrators, moderators, helpers and testers.",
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
      name: "Team",
      item: siteUrl + "/team",
    },
  ],
};

export default function TeamLayout({ children }) {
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

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";

import Navbar from "./components/Navbar";
import { getPlayers } from "../lib/playerService";

const services = [
  {
    title: "Minecraft Hosting",
    description:
      "Host Minecraft Java and Bedrock servers with support for plugins, mods, and modpacks. Premium hardware and1Gbps network connectivity included.",
    icon: "/icons/server.svg",
  },
  {
    title: "Discord Bot Hosting",
    description:
      "Keep your Discord bots online 24/7 with support for Node.js, Python, Java, and Go. Low-latency nodes and automatic scaling.",
    icon: "/icons/discord.svg",
  },
  {
    title: "Game Server Hosting",
    description:
      "Hosting solutions for games such as FiveM, Counter-Strike 2, Rust, ARK, and Palworld, subject to availability. High-performance hardware and DDoS protection.",
    icon: "/icons/game.svg",
  },
  {
    title: "VPS Hosting",
    description:
      "VPS hosting is coming soon. Powerful virtual servers for developers who need full control and root access.",
    icon: "/icons/vps.svg",
    comingSoon: true,
  },
];

const features = [
  { title: "AMD EPYC 9 Hardware", description: "Latest-generation AMD processors for maximum performance" },
  { title: "NVMe SSD Storage", description: "Fast storage with high IOPS for quick server boot and load times" },
  { title: "DDoS Protection", description: "Enterprise-grade DDoS mitigation to keep your server online" },
  { title: "Daily Off-site Backups", description: "Automated daily backups stored in a separate location" },
  { title: "99.9% Uptime Claim", description: "Reliable infrastructure designed for maximum availability" },
  { title: "Global Server Locations", description: "Multiple data centers worldwide to reduce latency" },
  { title: "24/7 Human Support", description: "Knowledgeable support team available around the clock" },
  { title: "Pterodactyl Control Panel", description: "Modern, intuitive panel for server management" },
];

const locations = [
  { name: "Mumbai, India", flag: "🇮🇳" },
  { name: "Dubai, UAE", flag: "🇦🇪" },
  { name: "Riyadh, Saudi Arabia", flag: "🇸🇦" },
  { name: "Singapore", flag: "🇸🇬" },
  { name: "Frankfurt, Germany", flag: "🇩🇪" },
];

export default function HostingPage() {
  const [players, setPlayers] = useState([]);

  useEffect(() => {
    async function loadPlayers() {
      try {
        const playersData = await getPlayers();
        setPlayers(playersData || []);
      } catch (error) {
        console.error("Failed to load players:", error);
      }
    }

    loadPlayers();
  }, []);

  return (
    <div className="min-h-screen bg-background text-white">
      <Navbar />

      <main className="flex-1">
        {/* HERO */}

        <section className="border-b border-line-soft">
          <div className="mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-8">
            <div className="relative py-24 sm:py-32 lg:py-40">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="max-w-[820px] mx-auto text-center"
              >
                <h1 className="text-[4xl] sm:text-[5xl] lg:text-[6xl] font-bold leading-[0.95] tracking-[-0.065em] mb-6 text-white">
                  Power Your Server with ZeyronCloud
                </h1>

                <p className="text-[16px] sm:text-[18px] leading-relaxed text-[#A1A1AA] mb-8 max-w-xl mx-auto">
                  Looking for reliable, high-performance hosting for your Minecraft server or Discord bot? ZeyronCloud provides powerful hosting solutions with high-performance hardware, low-latency locations, and reliable infrastructure.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link
                    href="https://zeyroncloud.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-12 items-center justify-center rounded-[9px] bg-[#DC2626] px-8 py-3 text-[15px] font-semibold text-white transition-colors duration-200 hover:bg-[#B91C1C]"
                  >
                    Explore ZeyronCloud
                  </Link>

                  <a
                    href="https://zeyroncloud.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-12 items-center justify-center rounded-[9px] border border-[#DC2626] px-8 py-3 text-[15px] font-semibold text-[#DC2626] transition-colors duration-200 hover:bg-[#F8F1EB] hover:text-[#B91C1C]"
                  >
                    Learn More
                  </a>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* HOSTING SERVICES */}

        <section className="border-b border-line-soft">
          <div className="mx-auto w-full max-w-[1320px] px-4 py-16 sm:px-6 lg:px-8">
            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-[28px] font-semibold tracking-[-0.035em] text-white sm:text-[32px] mb-12 text-center"
            >
              Choose Your Hosting Solution
            </motion.h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map((service, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="group rounded-[20px] border border-line bg-[[0.07,0.07,0.07]] overflow-hidden hover:border-red-500/20 transition-all duration-300"
                >
                  <div className="p-6 flex flex-col gap-4 flex-1">
                    <div className="w-12 h-12 rounded-[12px] bg-surface-elevated flex items-center justify-center mb-4">
                      <svg
                        className="h-6 w-6"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          className="stroke-current"
                          d="M2 3a1 1 0 011-1h14a1 1 0 011 1v16a1 1 0 01-1 1H3a1 1 0 01-1-1V3ZM5 6a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2v-6a2 2 0 00-2-2H5Zm10 5a2 2 0 01-2 2H7a2 2 0 01-2-2v-6a2 2 0 012-2h4a2 2 0 012 2z"
                        />
                      </svg>
                    </div>

                    <h3 className="text-[17px] font-semibold text-white">{service.title}</h3>

                    {service.comingSoon ? (
                      <p className="mt-2 text-[12px] font-medium text-[#6F6F78]">
                        Coming soon
                      </p>
                    ) : (
                      <p className="text-[14px] leading-relaxed text-[#C0C0C0]">{service.description}</p>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* WHY ZEYRONCLOUD */}

        <section className="border-b border-line-soft">
          <div className="mx-auto w-full max-w-[1320px] px-4 py-16 sm:px-6 lg:px-8">
            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-[28px] font-semibold tracking-[-0.035em] text-white sm:text-[32px] mb-12 text-center"
            >
              Why ZeyronCloud?
            </motion.h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  className="flex items-start gap-3"
                >
                  <div className="w-10 h-10 rounded-[10px] bg-surface-elevated flex items-center justify-center flex-shrink-0 mt-1">
                    <svg
                      className="h-5 w-5 text-[#DC2626]"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        className="stroke-current"
                        d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"
                      />
                    </svg>
                  </div>

                  <div>
                    <h3 className="text-[16px] font-semibold text-white">{feature.title}</h3>
                    <p className="mt-1 text-[13px] text-[#8B8B94]">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* GLOBAL LOCATIONS */}

        <section className="border-b border-line-soft">
          <div className="mx-auto w-full max-w-[1320px] px-4 py-16 sm:px-6 lg:px-8">
            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-[28px] font-semibold tracking-[-0.035em] text-white sm:text-[32px] mb-12 text-center"
            >
              Global Server Locations
            </motion.h2>

            <p className="text-[15px] text-[#6F6F78] mb-12 text-center sm:text-[16px]">
              Choose your nearest data center for the lowest latency.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {locations.map((location, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  className="flex flex-col items-center rounded-[16px] border border-line bg-[[0.07,0.07,0.07]] py-8 px-4 hover:border-[#DC2626]/20 transition-all duration-300"
                >
                  <div className="w-14 h-14 rounded-[14px] bg-surface-elevated flex items-center justify-center mb-4 flex-shrink-0">
                    <span className="text-[24px]">{location.flag}</span>
                  </div>

                  <h3 className="text-[16px] font-semibold text-white mb-1">{location.name}</h3>
                  <p className="text-[12px] text-[#6F6F78]">Low latency · Premium hardware</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* FINAL CTA */}

        <section className="border-b border-line-soft">
          <div className="mx-auto w-full max-w-[1320px] px-4 py-16 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="max-w-[820px] mx-auto text-center"
            >
              <h2 className="text-[32px] sm:text-[36px] lg:text-[40px] font-bold leading-[0.95] tracking-[-0.065em] mb-4 text-white">
                Ready to Launch Your Server?
              </h2>

              <p className="text-[16px] sm:text-[18px] leading-relaxed text-[#A1A1AA] mb-8 max-w-xl mx-auto">
                Get started with ZeyronCloud and explore hosting plans built for gaming communities and developers.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="https://zeyroncloud.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center justify-center rounded-[9px] bg-[#DC2626] px-8 py-3 text-[15px] font-semibold text-white transition-colors duration-200 hover:bg-[#B91C1C]"
                >
                  Visit ZeyronCloud
                </Link>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      {/* FOOTER */}

      <footer>
        <div className="mx-auto w-full max-w-[1320px] px-4 py-10 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
            <div className="max-w-xs">
              <Link
                href="/"
                aria-label="KairoTiers home"
                className="inline-flex items-center gap-2.5"
              >
                <img
                  src="/logo.png"
                  alt="KairoTiers logo"
                  className="h-6 w-6 object-contain"
                />
                <span className="text-[16px] font-semibold tracking-[-0.03em] text-white">
                  Kairo<span className="text-[#E05252]">Tiers</span>
                </span>
              </Link>

              <p className="mt-3.5 text-[13px] leading-relaxed text-[#6F6F78]">
                Competitive Minecraft rankings across every gamemode.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-10 sm:gap-16">
              <div>
                <p className="text-[12px] font-semibold text-white">
                  Explore
                </p>
                <div className="mt-3 flex flex-col gap-2 text-[13px]">
                  <Link
                    href="/"
                    className="text-[#A1A1AA] transition-colors hover:text-white"
                  >
                    Home
                  </Link>
                  <Link
                    href="/ranking"
                    className="text-[#A1A1AA] transition-colors hover:text-white"
                  >
                    Ranking
                  </Link>
                  <Link
                    href="/hall-of-fame"
                    className="text-[#A1A1AA] transition-colors hover:text-white"
                  >
                    Hall Of Fame
                  </Link>
                  <Link
                    href="/hosting"
                    className="text-[#A1A1AA] transition-colors hover:text-white"
                  >
                    Hosting
                  </Link>
                </div>
              </div>

              <div>
                <p className="text-[12px] font-semibold text-white">
                  Community
                </p>
                <div className="mt-3 flex flex-col gap-2 text-[13px]">
                  <a
                    href="https://discord.gg/EX7ZAaUyVt"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#A1A1AA] transition-colors hover:text-white"
                  >
                    Discord
                  </a>
                  <span className="code text-[12px] text-[#8B8B94]">
                    play.swiftmc.fun
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-2 border-t border-line-soft pt-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[12px] text-[#4A4A52]">
              © {new Date().getFullYear()} KairoTiers
            </p>
            <p className="text-[12px] text-[#4A4A52]">
              Built for competitive Minecraft PvP.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
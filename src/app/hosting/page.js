<<<<<<< HEAD
import Navbar from "../components/Navbar";
import { Reveal, RevealItem, RevealList } from "../components/Reveal";
import { ArrowUpRightIcon, ChevronRightIcon } from "../components/CodeIcons";

import HostingHeroVisual from "./HostingHeroVisual";
import { HostIcon } from "./HostingIcons";

const ZEYRON_URL = "https://zeyroncloud.com/";

const heroFacts = ["AMD EPYC 9", "NVMe SSD", "DDoS protected", "5 locations"];

const services = [
  {
    key: "minecraft",
    icon: "minecraft",
    title: "Minecraft Hosting",
    description:
      "Host Minecraft Java and Bedrock servers with support for plugins, mods, and modpacks.",
    meta: ["Java & Bedrock", "Plugins · mods · modpacks"],
    href: "https://zeyroncloud.com/minecraft",
    cta: "View Minecraft plans",
    span: "lg:col-span-7",
  },
  {
    key: "discord",
    icon: "bot",
    title: "Discord Bot Hosting",
    description:
      "Keep your Discord bots online 24/7 with support for Node.js, Python, Java, and Go.",
    meta: ["Node.js · Python · Java · Go", "24/7 auto-restart"],
    href: "https://zeyroncloud.com/discord-bot",
    cta: "View bot plans",
    span: "lg:col-span-5",
  },
  {
    key: "games",
    icon: "gamepad",
    title: "Game Server Hosting",
    description:
      "Hosting solutions for games such as FiveM, Counter-Strike 2, Rust, ARK, and Palworld, subject to availability.",
    meta: ["FiveM · CS2 · Rust · ARK · Palworld", "Set up on request"],
    href: "https://zeyroncloud.com/games",
    cta: "View game servers",
    span: "lg:col-span-5",
  },
  {
    key: "vps",
    icon: "vps",
    title: "VPS Hosting",
    description:
      "VPS hosting is coming soon. KVM virtual servers with full root access will run on the same EPYC hardware.",
    meta: ["KVM · full root access", "Waitlist open"],
    href: "https://zeyroncloud.com/vps",
    cta: "Join the VPS waitlist",
    badge: "Coming soon",
    muted: true,
    span: "lg:col-span-7",
=======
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
>>>>>>> 90102760f19e2ce786467ba6114d44bd30d874d7
  },
];

const features = [
<<<<<<< HEAD
  {
    icon: "cpu",
    title: "AMD EPYC 9 hardware",
    text: "Zen 4 cores with high single-core clocks for a steady Minecraft tick rate.",
  },
  {
    icon: "nvme",
    title: "NVMe SSD storage",
    text: "Over 6,500 MB/s reads so terrain and worlds load fast.",
  },
  {
    icon: "shield",
    title: "DDoS protection",
    text: "Always-on filtering with up to 3.2 Tbps of mitigation capacity.",
  },
  {
    icon: "backup",
    title: "Daily off-site backups",
    text: "Backups run every day and are stored off-site.",
  },
  {
    icon: "uptime",
    title: "99.9% uptime claim",
    text: "Node uptime target backed by ZeyronCloud's SLA.",
  },
  {
    icon: "globe",
    title: "Multiple global locations",
    text: "Five regions across Asia, the Middle East and Europe.",
  },
  {
    icon: "support",
    title: "24/7 human support",
    text: "Real people on Discord and WhatsApp, whatever your time zone.",
  },
  {
    icon: "panel",
    title: "Pterodactyl control panel",
    text: "File manager, SFTP, live console and scheduled restarts.",
  },
];

const stats = [
  { value: "99.9%", label: "Uptime target" },
  { value: "5", label: "Locations" },
  { value: "3.2 Tbps", label: "DDoS mitigation" },
];

const locations = [
  {
    city: "Mumbai",
    country: "India",
    region: "South Asia",
    ping: "~8–15 ms",
    coords: "19.07° N, 72.87° E",
    span: "lg:col-span-3",
  },
  {
    city: "Dubai",
    country: "UAE",
    region: "Middle East",
    ping: "~2–12 ms",
    coords: "25.20° N, 55.27° E",
    span: "lg:col-span-3",
  },
  {
    city: "Riyadh",
    country: "Saudi Arabia",
    region: "Middle East",
    ping: "~2–10 ms",
    coords: "24.71° N, 46.67° E",
    span: "lg:col-span-2",
  },
  {
    city: "Singapore",
    country: "Singapore",
    region: "Southeast Asia",
    ping: "~5–20 ms",
    coords: "1.35° N, 103.82° E",
    span: "lg:col-span-2",
  },
  {
    city: "Frankfurt",
    country: "Germany",
    region: "Europe",
    ping: "~8–15 ms",
    coords: "50.11° N, 8.68° E",
    span: "lg:col-span-2",
  },
];

const mapNodes = [
  { top: "24%", left: "30%" },
  { top: "44%", left: "40%" },
  { top: "58%", left: "37%" },
  { top: "48%", left: "58%" },
  { top: "70%", left: "76%" },
];

export default function HostingPage() {
=======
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

>>>>>>> 90102760f19e2ce786467ba6114d44bd30d874d7
  return (
    <div className="min-h-screen bg-background text-white">
      <Navbar />

<<<<<<< HEAD
      <main>
        {/* ================= HERO ================= */}

        <section className="relative overflow-hidden border-b border-line-soft">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(60% 60% at 78% 18%, rgba(220,38,38,0.14), transparent 70%), radial-gradient(48% 48% at 12% 0%, rgba(220,38,38,0.07), transparent 72%)",
            }}
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-40"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.045) 1px, transparent 1px)",
              backgroundSize: "56px 56px",
              maskImage:
                "radial-gradient(ellipse at 50% 0%, black, transparent 74%)",
              WebkitMaskImage:
                "radial-gradient(ellipse at 50% 0%, black, transparent 74%)",
            }}
          />

          <div className="relative mx-auto grid w-full max-w-[1320px] items-center gap-12 px-4 py-14 sm:px-6 sm:py-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:px-8 lg:py-20">
            <div>
              <Reveal>
                <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1.5 text-[12px] font-medium text-[#D4D4D8]">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#DC2626] opacity-75" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#DC2626]" />
                  </span>
                  Hosting spotlight
                </span>
              </Reveal>

              <Reveal delay={0.04}>
                <h1 className="mt-5 max-w-[16ch] text-[clamp(2.35rem,5.4vw,3.9rem)] font-bold leading-[0.98] tracking-[-0.055em] text-white">
                  Power Your Server with{" "}
                  <span className="bg-gradient-to-r from-[#F87171] via-[#DC2626] to-[#991B1B] bg-clip-text text-transparent">
                    ZeyronCloud
                  </span>
                </h1>
              </Reveal>

              <Reveal delay={0.08}>
                <p className="mt-5 max-w-xl text-[14.5px] leading-relaxed text-[#A1A1AA] sm:text-[15.5px]">
                  Looking for reliable, high-performance hosting for your
                  Minecraft server or Discord bot? ZeyronCloud provides powerful
                  hosting solutions with high-performance hardware, low-latency
                  locations, and reliable infrastructure.
                </p>
              </Reveal>

              <Reveal delay={0.12}>
                <div className="mt-7 flex flex-col gap-2.5 sm:flex-row">
                  <a
                    href={ZEYRON_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex h-11 items-center justify-center gap-2 rounded-[9px] bg-[#DC2626] px-5 text-[14px] font-semibold text-white shadow-[0_0_0_1px_rgba(220,38,38,0.35),0_14px_40px_-14px_rgba(220,38,38,0.8)] transition-all duration-200 hover:bg-[#B91C1C] hover:shadow-[0_0_0_1px_rgba(220,38,38,0.5),0_18px_50px_-14px_rgba(220,38,38,0.9)]"
                  >
                    Explore ZeyronCloud
                    <ArrowUpRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>

                  <a
                    href="#services"
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-[9px] border border-line bg-surface px-5 text-[14px] font-semibold text-[#D4D4D8] transition-colors duration-200 hover:border-line-red hover:bg-surface-hover hover:text-white"
                  >
                    Browse hosting services
                    <ChevronRightIcon className="h-4 w-4" />
                  </a>
                </div>
              </Reveal>

              <Reveal delay={0.16}>
                <ul className="mt-7 flex flex-wrap gap-x-5 gap-y-2.5">
                  {heroFacts.map((fact) => (
                    <li
                      key={fact}
                      className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#8B8B94]"
                    >
                      <HostIcon
                        name="check"
                        className="h-3.5 w-3.5 text-[#E05252]"
                      />
                      {fact}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>

            <Reveal delay={0.1} className="lg:justify-self-end">
              <HostingHeroVisual />
            </Reveal>
          </div>
        </section>

        {/* ================= SERVICES ================= */}

        <section id="services" className="scroll-mt-20 border-b border-line-soft">
          <div className="mx-auto w-full max-w-[1320px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
            <Reveal>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div className="max-w-2xl">
                  <p className="text-[12px] font-semibold text-[#E05252]">
                    Hosting services
                  </p>
                  <h2 className="mt-2 text-[26px] font-semibold tracking-[-0.035em] text-white sm:text-[30px]">
                    Every server your community needs
                  </h2>
                  <p className="mt-2 text-[14px] leading-relaxed text-[#8B8B94]">
                    Minecraft worlds, always-on Discord bots, game servers and
                    upcoming VPS hosting from ZeyronCloud.
                  </p>
                </div>

                <a
                  href={ZEYRON_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-1.5 pb-1 text-[13px] font-semibold text-[#A1A1AA] transition-colors duration-200 hover:text-white"
                >
                  All plans on ZeyronCloud
                  <ArrowUpRightIcon className="h-4 w-4" />
                </a>
              </div>
            </Reveal>

            <RevealList
              className="mt-7 grid gap-3 lg:grid-cols-12"
              stagger={0.06}
            >
              {services.map((service, index) => (
                <RevealItem key={service.key} className={service.span}>
                  <a
                    href={service.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`group relative flex h-full flex-col overflow-hidden rounded-[12px] border bg-surface p-5 transition-all duration-200 hover:-translate-y-0.5 sm:p-6 ${
                      service.muted
                        ? "border-dashed border-line hover:border-line-red"
                        : "border-line hover:border-line-red hover:bg-surface-hover"
                    }`}
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                      style={{
                        background:
                          "radial-gradient(120% 100% at 100% 0%, rgba(220,38,38,0.12), transparent 60%)",
                      }}
                    />

                    <div className="relative flex items-start justify-between gap-3">
                      <span
                        className={`flex h-11 w-11 items-center justify-center rounded-[10px] border border-line bg-[#100C0C] transition-colors duration-200 group-hover:border-line-red ${
                          service.muted ? "text-[#8B8B94]" : "text-[#E05252]"
                        }`}
                      >
                        <HostIcon
                          name={service.icon}
                          className="h-[22px] w-[22px]"
                        />
                      </span>

                      <div className="flex items-center gap-2">
                        {service.badge && (
                          <span className="rounded-full border border-line bg-[#0A0A0A] px-2.5 py-1 text-[10.5px] font-semibold text-[#A1A1AA]">
                            {service.badge}
                          </span>
                        )}
                        <span className="text-[11px] font-medium tabular-nums text-[#4A4A52]">
                          0{index + 1}
                        </span>
                      </div>
                    </div>

                    <h3 className="relative mt-5 text-[19px] font-semibold tracking-[-0.025em] text-white sm:text-[21px]">
                      {service.title}
                    </h3>

                    <p className="relative mt-2 max-w-[52ch] text-[13px] leading-relaxed text-[#A1A1AA] sm:text-[14px]">
                      {service.description}
                    </p>

                    <ul className="relative mt-4 flex flex-wrap gap-1.5">
                      {service.meta.map((item) => (
                        <li
                          key={item}
                          className="rounded-full border border-line bg-[#0A0A0A] px-2.5 py-1 text-[11px] font-medium text-[#8B8B94]"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>

                    <div className="relative mt-auto flex items-center gap-1.5 pt-5 text-[12.5px] font-semibold text-[#D4D4D8] transition-colors duration-200 group-hover:text-white">
                      {service.cta}
                      <ArrowUpRightIcon className="h-3.5 w-3.5 text-[#6F6F78] transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#E05252]" />
                    </div>
                  </a>
                </RevealItem>
              ))}
            </RevealList>
          </div>
        </section>

        {/* ================= WHY ZEYRONCLOUD ================= */}

        <section className="border-b border-line-soft">
          <div className="mx-auto w-full max-w-[1320px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
            <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
              <Reveal>
                <div className="lg:sticky lg:top-24">
                  <p className="text-[12px] font-semibold text-[#E05252]">
                    Why ZeyronCloud?
                  </p>
                  <h2 className="mt-2 text-[26px] font-semibold tracking-[-0.035em] text-white sm:text-[30px]">
                    Hardware and support that keep you online
                  </h2>
                  <p className="mt-3 max-w-md text-[14px] leading-relaxed text-[#8B8B94]">
                    Fast disks, high-clock CPUs, filtered networking and people
                    who answer — the pieces that matter when your community is
                    waiting to play.
                  </p>

                  <dl className="mt-7 grid grid-cols-3 gap-2.5">
                    {stats.map((stat) => (
                      <div
                        key={stat.label}
                        className="rounded-[10px] border border-line bg-surface px-3 py-3"
                      >
                        <dt className="text-[10.5px] font-medium leading-tight text-[#6F6F78]">
                          {stat.label}
                        </dt>
                        <dd className="mt-1 text-[18px] font-semibold tracking-[-0.03em] text-white sm:text-[20px]">
                          {stat.value}
                        </dd>
                      </div>
                    ))}
                  </dl>

                  <div className="mt-3 flex items-center gap-3 rounded-[10px] border border-line bg-surface p-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[8px] bg-[#151111] text-[#E05252]">
                      <HostIcon name="cpu" className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[13px] font-semibold text-white">
                        AMD EPYC 9 series
                      </p>
                      <p className="truncate text-[11.5px] text-[#6F6F78]">
                        Zen 4 cores · NVMe storage · 10 Gbps uplinks
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.08}>
                <div className="grid overflow-hidden rounded-[12px] border border-line bg-surface sm:grid-cols-2">
                  {features.map((feature, index) => {
                    const isLast = index === features.length - 1;
                    const isLastRow = index >= features.length - 2;

                    return (
                      <div
                        key={feature.title}
                        className={`group relative p-5 transition-colors duration-200 hover:bg-surface-hover ${
                          isLast
                            ? "border-b-0"
                            : isLastRow
                              ? "border-b border-line-soft sm:border-b-0"
                              : "border-b border-line-soft"
                        } ${index % 2 === 0 ? "sm:border-r sm:border-line-soft" : ""}`}
                      >
                        <div className="flex items-center gap-2.5">
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px] border border-line bg-[#0A0A0A] text-[#E05252] transition-colors duration-200 group-hover:border-line-red group-hover:text-[#F87171]">
                            <HostIcon
                              name={feature.icon}
                              className="h-4 w-4"
                            />
                          </span>
                          <h3 className="text-[14px] font-semibold text-white">
                            {feature.title}
                          </h3>
                        </div>

                        <p className="mt-2 pl-[42px] text-[12.5px] leading-relaxed text-[#8B8B94]">
                          {feature.text}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </Reveal>
=======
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
>>>>>>> 90102760f19e2ce786467ba6114d44bd30d874d7
            </div>
          </div>
        </section>

<<<<<<< HEAD
        {/* ================= LOCATIONS ================= */}

        <section className="border-b border-line-soft">
          <div className="mx-auto w-full max-w-[1320px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
            <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
              <Reveal className="lg:col-span-4">
                <div className="lg:sticky lg:top-24">
                  <p className="text-[12px] font-semibold text-[#E05252]">
                    Global locations
                  </p>
                  <h2 className="mt-2 text-[26px] font-semibold tracking-[-0.035em] text-white sm:text-[30px]">
                    Close to your players, wherever they are
                  </h2>
                  <p className="mt-3 max-w-md text-[14px] leading-relaxed text-[#8B8B94]">
                    Five regions across South Asia, the Middle East, Southeast
                    Asia and Europe.
                  </p>

                  <div className="relative mt-6 overflow-hidden rounded-[12px] border border-line bg-surface">
                    <div
                      aria-hidden="true"
                      className="absolute inset-0"
                      style={{
                        backgroundImage:
                          "radial-gradient(circle, rgba(255,255,255,0.06) 1px, transparent 1px)",
                        backgroundSize: "18px 18px",
                      }}
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0"
                      style={{
                        background:
                          "radial-gradient(80% 80% at 50% 50%, rgba(220,38,38,0.1), transparent 70%)",
                      }}
                    />

                    <div className="relative flex aspect-[4/3] items-center justify-center">
                      <div className="relative h-[62%] w-[62%] max-h-[190px] max-w-[190px]">
                        <span className="absolute inset-0 rounded-full border border-line" />
                        <span className="absolute inset-[16%] rounded-full border border-line" />
                        <span className="absolute inset-[32%] rounded-full border border-line-red" />
                        <span
                          className="absolute inset-0 rounded-full"
                          style={{
                            background:
                              "radial-gradient(circle, rgba(220,38,38,0.16), transparent 62%)",
                          }}
                        />
                        <span
                          className="absolute inset-0 rounded-full"
                          style={{
                            background:
                              "conic-gradient(from 0deg, rgba(220,38,38,0.22), transparent 32%)",
                          }}
                        />

                        {mapNodes.map((node, index) => (
                          <span
                            key={index}
                            className="absolute h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#DC2626] shadow-[0_0_10px_2px_rgba(220,38,38,0.45)]"
                            style={node}
                          />
                        ))}

                        <span className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_16px_5px_rgba(220,38,38,0.55)]" />
                      </div>
                    </div>

                    <div className="relative flex items-center justify-between border-t border-line-soft px-4 py-2.5 text-[10.5px] font-medium text-[#6F6F78]">
                      <span>5 regions</span>
                      <span>Asia · Europe</span>
                    </div>
                  </div>

                  <p className="mt-3 text-[11.5px] leading-relaxed text-[#6F6F78]">
                    Ping figures are typical estimates from nearby cities.
                    Actual latency depends on your connection.
                  </p>
                </div>
              </Reveal>

              <div className="lg:col-span-8">
                <RevealList
                  className="grid gap-3 sm:grid-cols-2 lg:grid-cols-6"
                  stagger={0.05}
                >
                  {locations.map((location, index) => (
                    <RevealItem key={location.city} className={location.span}>
                      <div className="group relative flex h-full flex-col overflow-hidden rounded-[12px] border border-line bg-surface p-4 transition-colors duration-200 hover:border-line-red sm:p-5">
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                          style={{
                            background:
                              "radial-gradient(120% 120% at 100% 0%, rgba(220,38,38,0.14), transparent 60%)",
                          }}
                        />

                        <div className="relative flex items-start justify-between gap-3">
                          <span className="flex h-8 w-8 items-center justify-center rounded-[8px] bg-[#151111] text-[#E05252]">
                            <HostIcon name="pin" className="h-4 w-4" />
                          </span>
                          <span className="text-[10.5px] font-medium tabular-nums text-[#4A4A52]">
                            0{index + 1}
                          </span>
                        </div>

                        <h3 className="relative mt-4 text-[18px] font-semibold tracking-[-0.025em] text-white">
                          {location.city}
                        </h3>
                        <p className="relative text-[12px] text-[#8B8B94]">
                          {location.country} · {location.region}
                        </p>

                        <div className="relative mt-4 flex items-center justify-between gap-3 border-t border-line-soft pt-3 text-[11px]">
                          <span className="inline-flex items-center gap-1.5 text-[#A1A1AA]">
                            <HostIcon
                              name="uptime"
                              className="h-3.5 w-3.5 text-[#E05252]"
                            />
                            {location.ping}
                          </span>
                          <span className="code text-[10.5px] text-[#4A4A52]">
                            {location.coords}
                          </span>
                        </div>
                      </div>
                    </RevealItem>
                  ))}
                </RevealList>
              </div>
=======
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
>>>>>>> 90102760f19e2ce786467ba6114d44bd30d874d7
            </div>
          </div>
        </section>

<<<<<<< HEAD
        {/* ================= FINAL CTA ================= */}

        <section className="border-b border-line-soft">
          <div className="mx-auto w-full max-w-[1320px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
            <Reveal>
              <div className="relative overflow-hidden rounded-[14px] border border-line bg-surface">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "radial-gradient(70% 120% at 85% 0%, rgba(220,38,38,0.18), transparent 62%), radial-gradient(50% 80% at 0% 100%, rgba(220,38,38,0.08), transparent 70%)",
                  }}
                />

                <HostIcon
                  name="cloud"
                  className="pointer-events-none absolute -right-8 -top-8 h-48 w-48 text-[#DC2626]/[0.06]"
                />

                <div className="relative grid gap-7 p-6 sm:p-9 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-12 lg:p-12">
                  <div>
                    <p className="text-[12px] font-semibold text-[#E05252]">
                      ZeyronCloud hosting
                    </p>
                    <h2 className="mt-2 text-[28px] font-semibold leading-[1.05] tracking-[-0.04em] text-white sm:text-[36px]">
                      Ready to Launch Your Server?
                    </h2>
                    <p className="mt-3 max-w-xl text-[14px] leading-relaxed text-[#A1A1AA] sm:text-[15px]">
                      Get started with ZeyronCloud and explore hosting plans
                      built for gaming communities and developers.
                    </p>
                  </div>

                  <div className="flex flex-col gap-2.5 sm:flex-row lg:flex-col">
                    <a
                      href={ZEYRON_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex h-11 items-center justify-center gap-2 rounded-[9px] bg-[#DC2626] px-5 text-[14px] font-semibold text-white shadow-[0_0_0_1px_rgba(220,38,38,0.35),0_14px_40px_-14px_rgba(220,38,38,0.8)] transition-all duration-200 hover:bg-[#B91C1C]"
                    >
                      Visit ZeyronCloud
                      <ArrowUpRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </a>

                    <a
                      href="https://zeyroncloud.com/locations"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-11 items-center justify-center gap-2 rounded-[9px] border border-line bg-[#0A0A0A] px-5 text-[14px] font-semibold text-[#D4D4D8] transition-colors duration-200 hover:border-line-red hover:bg-surface-hover hover:text-white"
                    >
                      View locations
                      <ChevronRightIcon className="h-4 w-4" />
                    </a>
                  </div>
                </div>

                <div className="relative border-t border-line-soft px-6 py-3.5 sm:px-9 lg:px-12">
                  <p className="text-[11.5px] leading-relaxed text-[#4A4A52]">
                    Hosting services are provided by ZeyronCloud. KairoTiers
                    does not operate these servers.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
    </div>
  );
}
=======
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
>>>>>>> 90102760f19e2ce786467ba6114d44bd30d874d7

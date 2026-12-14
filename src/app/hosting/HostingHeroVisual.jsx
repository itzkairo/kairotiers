"use client";

import { motion } from "framer-motion";

import { HostIcon } from "./HostingIcons";

const units = [
  {
    icon: "cpu",
    title: "AMD EPYC 9",
    detail: "Zen 4 · high clock speed",
  },
  {
    icon: "nvme",
    title: "NVMe SSD",
    detail: "6,500+ MB/s storage",
  },
  {
    icon: "shield",
    title: "DDoS protection",
    detail: "Up to 3.2 Tbps mitigation",
  },
  {
    icon: "backup",
    title: "Daily backups",
    detail: "Off-site · every day",
  },
];

const float = (delay = 0) => ({
  animate: { y: [0, -7, 0] },
  transition: {
    duration: 6,
    delay,
    repeat: Infinity,
    ease: "easeInOut",
  },
});

/**
 * Decorative hardware/control-panel visual for the hosting hero. All values
 * shown are facts taken from zeyroncloud.com; nothing here is live telemetry.
 */
export default function HostingHeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[470px]" aria-hidden="true">
      <div className="absolute -inset-6 rounded-[30px] bg-[radial-gradient(closest-side,rgba(220,38,38,0.2),transparent)] blur-2xl" />

      <div className="relative">
        <motion.div
          {...float(0)}
          className="relative overflow-hidden rounded-[16px] border border-line bg-[#080808] shadow-[0_30px_80px_-30px_rgba(0,0,0,0.95)]"
        >
          {/* Panel header */}
          <div className="flex items-center justify-between gap-3 border-b border-line-soft px-4 py-3">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#3A2020]" />
              <span className="h-2 w-2 rounded-full bg-[#3A2020]" />
              <span className="h-2 w-2 rounded-full bg-[#DC2626]/70" />
            </div>

            <span className="code text-[10.5px] text-[#6F6F78]">
              zeyron-node
            </span>

            <span className="inline-flex items-center gap-1.5 text-[10.5px] font-medium text-[#A1A1AA]">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
              </span>
              5 regions
            </span>
          </div>

          {/* Hardware units */}
          <div className="space-y-2.5 p-3.5 sm:p-4">
            {units.map((unit) => (
              <div
                key={unit.title}
                className="flex items-center gap-3 rounded-[10px] border border-line bg-[#0B0B0B] p-2.5"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[7px] bg-[#151111] text-[#E05252]">
                  <HostIcon name={unit.icon} className="h-4 w-4" />
                </span>

                <div className="min-w-0 flex-1">
                  <p className="truncate text-[12px] font-semibold text-white">
                    {unit.title}
                  </p>
                  <p className="truncate text-[10.5px] text-[#6F6F78]">
                    {unit.detail}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#DC2626]" />
                  <span className="h-1.5 w-1.5 rounded-full bg-[#3A2020]" />
                  <span className="h-1.5 w-1.5 rounded-full bg-[#3A2020]" />
                </div>
              </div>
            ))}

            {/* Control panel strip */}
            <div className="rounded-[10px] border border-line bg-[#050505] p-3">
              <div className="flex items-center gap-2 text-[10px] text-[#6F6F78]">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                <span className="code">Pterodactyl panel</span>
                <span className="code ml-auto text-[#3F3F46]">console</span>
              </div>

              <div className="mt-2 space-y-1.5">
                <div className="h-1 w-3/4 rounded-full bg-[#1F1F1F]" />
                <div className="h-1 w-1/2 rounded-full bg-[#1A1A1A]" />
                <div className="h-1 w-2/3 rounded-full bg-[#151515]" />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Floating facts */}
        <motion.div
          {...float(1.1)}
          className="absolute -right-2 top-14 rounded-[9px] border border-line bg-[#0A0A0A] px-3 py-2 shadow-[0_16px_40px_-16px_rgba(0,0,0,0.9)] sm:-right-5"
        >
          <p className="flex items-center gap-1.5 text-[11px] font-semibold text-white">
            <HostIcon name="uptime" className="h-3.5 w-3.5 text-[#E05252]" />
            99.9% uptime
          </p>
          <p className="mt-0.5 text-[10px] text-[#6F6F78]">SLA-backed nodes</p>
        </motion.div>

        <motion.div
          {...float(2.2)}
          className="absolute -bottom-4 -left-2 rounded-[9px] border border-line bg-[#0A0A0A] px-3 py-2 shadow-[0_16px_40px_-16px_rgba(0,0,0,0.9)] sm:-left-5"
        >
          <p className="flex items-center gap-1.5 text-[11px] font-semibold text-white">
            <HostIcon name="globe" className="h-3.5 w-3.5 text-[#E05252]" />
            5 global locations
          </p>
          <p className="mt-0.5 text-[10px] text-[#6F6F78]">
            Asia · Middle East · Europe
          </p>
        </motion.div>
      </div>
    </div>
  );
}

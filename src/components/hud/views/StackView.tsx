"use client";

import { motion } from "framer-motion";
import { Cpu, Database, Layout, Server } from "lucide-react";
import { STACK_QUADRANTS, type StackItem } from "@/data/systemData";

const QUADRANT_ICONS = [Server, Layout, Database, Cpu];

const TIER_STYLES: Record<StackItem["tier"], string> = {
  BASE: "border-[#E84A4A]/50 bg-[#E84A4A]/15 text-[#E84A4A]",
  PROD: "border-[#34D399]/50 bg-[#34D399]/15 text-[#34D399]",
  LAB: "border-[#FBBF24]/50 bg-[#FBBF24]/15 text-[#FBBF24]",
};

export function StackView() {
  return (
    <motion.div
      key="view-stack"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.28 }}
      className="flex h-full flex-col gap-3 px-4 py-4 sm:px-8"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#A1A1AA]">
          ARSENAL // 4 CUADRANTES
        </span>
        <p className="font-mono text-xs uppercase tracking-[0.26em] text-zinc-200">
          MATRIZ DE STACK Y HARDWARE
        </p>
        <div className="flex items-center gap-2.5 font-mono text-[9.5px] uppercase tracking-[0.16em]">
          <span className="text-[#E84A4A]">BASE</span>
          <span className="text-[#34D399]">PROD</span>
          <span className="text-[#FBBF24]">LAB</span>
        </div>
      </div>

      <div className="hud-scrollbar mx-auto grid w-full max-w-5xl flex-1 grid-cols-1 gap-3 overflow-y-auto pr-0.5 md:grid-cols-2">
        {STACK_QUADRANTS.map((quadrant, index) => {
          const Icon = QUADRANT_ICONS[index % QUADRANT_ICONS.length];
          return (
            <div
              key={quadrant.id}
              className="flex flex-col justify-between border border-white/10 bg-[#0D0C0E]/85 p-3.5"
            >
              <div>
                <div className="mb-3 flex items-start justify-between gap-2 border-b border-white/10 pb-2">
                  <div>
                    <span className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-[#E84A4A]">
                      {quadrant.code}
                    </span>
                    <h3 className="font-display text-sm font-bold uppercase tracking-[0.14em] text-white">
                      {quadrant.title}
                    </h3>
                    <p className="mt-0.5 font-mono text-[9.5px] uppercase tracking-[0.06em] text-[#A1A1AA]">
                      {quadrant.subtitle}
                    </p>
                  </div>
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center border border-[#E84A4A]/40 bg-[#070709] text-[#E84A4A]">
                    <Icon className="h-4 w-4" />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                  {quadrant.items.map((item) => (
                    <div
                      key={item.name}
                      className="border border-white/10 bg-[#070709]/95 px-2.5 py-2 transition-colors hover:border-[#E84A4A]/50"
                    >
                      <div className="flex items-center justify-between gap-1.5">
                        <span className="truncate font-mono text-[11px] font-semibold text-zinc-100">
                          {item.name}
                        </span>
                        <span
                          className={`shrink-0 border px-1.5 py-0.5 font-mono text-[8.5px] font-bold uppercase tracking-[0.12em] ${
                            TIER_STYLES[item.tier]
                          }`}
                        >
                          {item.tier}
                        </span>
                      </div>
                      <div className="mt-1.5 flex items-center gap-2">
                        <div className="h-1 flex-1 bg-white/10">
                          <div
                            className="h-full bg-[#E84A4A]"
                            style={{ width: `${item.level}%` }}
                          />
                        </div>
                        <span className="font-mono text-[9px] tabular-nums text-[#A1A1AA]">
                          {item.level}%
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
}

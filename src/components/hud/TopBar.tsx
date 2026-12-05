"use client";

import { useEffect, useState } from "react";
import { OPERATOR_PROFILE } from "@/data/systemData";

export function TopBar() {
  const [localTime, setLocalTime] = useState<string>("--:--:--");

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setLocalTime(
        now.toLocaleTimeString("es-CO", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        })
      );
    };

    updateClock();
    const interval = window.setInterval(updateClock, 1000);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <header className="relative z-20 flex flex-wrap items-center justify-between gap-3 px-4 pt-3 pb-2 lg:px-6">
      <div className="flex flex-wrap items-center gap-4 sm:gap-6">
        <div className="flex items-baseline gap-1.5">
          <span className="font-display text-xl font-bold leading-none text-[#34D399] sm:text-2xl">
            {OPERATOR_PROFILE.level}
          </span>
          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#A1A1AA]">
            NIVEL
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="flex h-5 w-5 items-center justify-center border border-[#E84A4A]/50 bg-[#0D0C0E] font-mono text-xs font-bold text-[#E84A4A]">
            +
          </span>
          <span className="font-display text-sm font-bold tracking-[0.06em] text-[#34D399] sm:text-base">
            14,250
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#A1A1AA]">
            COMMITS &amp; XP
          </span>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-4 font-mono text-[10px] uppercase tracking-[0.18em] text-[#A1A1AA] sm:gap-6">
        <span className="text-zinc-200">{OPERATOR_PROFILE.nodeLocation}</span>
        <span className="flex items-center gap-1.5 text-[#34D399]">
          <span className="h-1.5 w-1.5 animate-pulse bg-[#34D399]" />
          ESTADO: EN LÍNEA
        </span>
        <span className="text-[#A1A1AA]">
          HORA LOCAL:{" "}
          <strong className="font-semibold text-white tabular-nums">
            {localTime}
          </strong>
        </span>
      </div>
    </header>
  );
}

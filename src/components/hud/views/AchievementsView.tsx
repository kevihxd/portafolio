"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Award, Cpu, Network, ShieldCheck } from "lucide-react";
import {
  ACHIEVEMENTS,
  ACHIEVEMENTS_SUMMARY,
  type AchievementItem,
  type AchievementRarity,
} from "@/data/systemData";
import { soundEngine } from "@/lib/soundEngine";

interface AchievementsViewProps {
  onChallengeMe: () => void;
}

const RARITY_VISUALS: Record<
  AchievementRarity,
  {
    cardBg: string;
    cardBorder: string;
    stripBg: string;
    titleColor: string;
    iconColor: string;
  }
> = {
  LEGENDARIO: {
    cardBg: "from-[#FBBF24]/22 via-[#FBBF24]/8 to-transparent",
    cardBorder: "border-[#FBBF24]/45",
    stripBg: "bg-[#FBBF24] text-[#050507]",
    titleColor: "text-[#FBBF24]",
    iconColor: "text-[#FBBF24]",
  },
  ÉPICO: {
    cardBg: "from-[#E84A4A]/22 via-[#E84A4A]/8 to-transparent",
    cardBorder: "border-[#E84A4A]/45",
    stripBg: "bg-[#E84A4A] text-[#050507]",
    titleColor: "text-[#E84A4A]",
    iconColor: "text-[#E84A4A]",
  },
  RARO: {
    cardBg: "from-[#34D399]/18 via-[#34D399]/6 to-transparent",
    cardBorder: "border-[#34D399]/40",
    stripBg: "bg-[#34D399] text-[#050507]",
    titleColor: "text-[#34D399]",
    iconColor: "text-[#34D399]",
  },
};

function AchievementCard({
  item,
  index,
}: {
  item: AchievementItem;
  index: number;
}) {
  const style = RARITY_VISUALS[item.rarity];
  const icons = [Award, Network, Cpu, ShieldCheck];
  const Icon = icons[index % icons.length];

  return (
    <div
      className={`flex overflow-hidden border ${style.cardBorder} bg-gradient-to-r ${style.cardBg}`}
    >
      <div className="flex w-24 shrink-0 flex-col border-r border-white/10 bg-[#070709]/90 sm:w-28">
        <div className="flex flex-1 items-center justify-center p-3">
          <Icon className={`h-8 w-8 ${style.iconColor}`} />
        </div>
        <div
          className={`px-1.5 py-1 text-center font-display text-[9px] font-bold uppercase tracking-[0.14em] ${style.stripBg}`}
        >
          {item.rarity}
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between p-3">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3
              className={`font-display text-sm font-bold uppercase tracking-[0.08em] ${style.titleColor}`}
            >
              {item.title}
            </h3>
            <span className="font-mono text-[10px] font-semibold text-[#34D399]">
              {item.xpReward}
            </span>
          </div>
          <p className="mt-1 font-mono text-[10.5px] leading-relaxed text-zinc-300">
            {item.description}
          </p>
        </div>

        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-1.5 font-mono text-[9.5px] uppercase tracking-[0.16em] text-[#A1A1AA]">
          <span>
            {item.status === "DESBLOQUEADO"
              ? `LOGRADO: ${item.date}`
              : `EN PROGRESO // ${item.progressPct}%`}
          </span>
          <span>{item.sector}</span>
        </div>
      </div>
    </div>
  );
}

export function AchievementsView({ onChallengeMe }: AchievementsViewProps) {
  const [showAchieved, setShowAchieved] = useState(true);
  const [showInProgress, setShowInProgress] = useState(true);

  const unlockedItems = ACHIEVEMENTS.filter(
    (item) => item.status === "DESBLOQUEADO"
  );
  const inProgressItems = ACHIEVEMENTS.filter(
    (item) => item.status === "EN PROGRESO"
  );

  const radius = 44;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset =
    circumference *
    (1 - ACHIEVEMENTS_SUMMARY.unlocked / ACHIEVEMENTS_SUMMARY.total);

  return (
    <motion.div
      key="view-achievements"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.28 }}
      className="flex h-full flex-col gap-4 px-4 py-4 sm:px-8"
    >
      <div className="text-center">
        <p className="font-mono text-xs uppercase tracking-[0.28em] text-zinc-200">
          LOGROS
        </p>
      </div>

      <div className="mx-auto grid w-full max-w-5xl flex-1 grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="flex flex-col justify-start gap-4 lg:col-span-3">
          <div className="flex flex-col items-center justify-center border border-white/10 bg-[#0D0C0E]/80 p-5">
            <div className="relative flex h-28 w-28 items-center justify-center">
              <svg viewBox="0 0 112 112" className="h-full w-full -rotate-90">
                <circle
                  cx="56"
                  cy="56"
                  r={radius}
                  fill="none"
                  stroke="rgba(255,255,255,0.1)"
                  strokeWidth="5"
                />
                <motion.circle
                  cx="56"
                  cy="56"
                  r={radius}
                  fill="none"
                  stroke="#E84A4A"
                  strokeWidth="5"
                  strokeLinecap="butt"
                  strokeDasharray={circumference}
                  initial={{ strokeDashoffset: circumference }}
                  animate={{ strokeDashoffset }}
                  transition={{ duration: 0.85, ease: "easeOut" }}
                />
              </svg>
              <span className="absolute font-display text-xl font-bold tracking-[0.06em] text-[#E84A4A]">
                {ACHIEVEMENTS_SUMMARY.unlocked}/{ACHIEVEMENTS_SUMMARY.total}
              </span>
            </div>
            <span className="mt-2 font-mono text-[10px] uppercase tracking-[0.22em] text-[#A1A1AA]">
              PROGRESO
            </span>
          </div>

          <p className="font-mono text-[10px] leading-relaxed uppercase tracking-[0.07em] text-[#A1A1AA]">
            HITOS DE INGENIERÍA DESPLEGADOS EN SOFTWARE EMPRESARIAL, REDES
            MULTI-WAN, DOCENCIA TÉCNICA Y FORMACIÓN PROFESIONAL.
          </p>

          <button
            type="button"
            onClick={() => {
              soundEngine.playModalOpen();
              onChallengeMe();
            }}
            onMouseEnter={() => soundEngine.playHover()}
            className="w-full cursor-pointer border border-[#E84A4A] bg-transparent px-4 py-2.5 font-display text-xs font-bold uppercase tracking-[0.2em] text-[#E84A4A] transition-all hover:bg-[#E84A4A] hover:text-[#050507] hover:shadow-[0_0_20px_rgba(232,74,74,0.4)]"
          >
            RÉTAME
          </button>
        </div>

        <div className="hud-scrollbar flex flex-col gap-4 overflow-y-auto pr-1 lg:col-span-7">
          {showAchieved && (
            <div className="space-y-2.5">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#A1A1AA]">
                DESBLOQUEADOS
              </p>
              {unlockedItems.map((item, idx) => (
                <AchievementCard key={item.id} item={item} index={idx} />
              ))}
            </div>
          )}

          {showInProgress && (
            <div className="space-y-2.5 pt-1">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#A1A1AA]">
                POR COMPLETAR // EN PROGRESO
              </p>
              {inProgressItems.map((item, idx) => (
                <AchievementCard
                  key={item.id}
                  item={item}
                  index={unlockedItems.length + idx}
                />
              ))}
            </div>
          )}

          {!showAchieved && !showInProgress && (
            <div className="border border-white/10 bg-[#0D0C0E]/80 p-6 text-center font-mono text-xs uppercase tracking-[0.18em] text-[#A1A1AA]">
              ACTIVA UN FILTRO PARA VER LOS LOGROS.
            </div>
          )}
        </div>

        <div className="flex flex-row gap-4 lg:col-span-2 lg:flex-col lg:gap-2.5 lg:pt-5">
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              setShowAchieved((prev) => !prev);
            }}
            className="flex cursor-pointer items-center gap-2 font-display text-xs font-semibold uppercase tracking-[0.12em] text-[#E84A4A]"
          >
            <span
              className={`h-3.5 w-3.5 shrink-0 border border-[#E84A4A] ${
                showAchieved ? "bg-[#E84A4A]" : "bg-transparent"
              }`}
            />
            <span>LOGRADOS</span>
          </button>

          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              setShowInProgress((prev) => !prev);
            }}
            className="flex cursor-pointer items-center gap-2 font-display text-xs font-semibold uppercase tracking-[0.12em] text-[#E84A4A]"
          >
            <span
              className={`h-3.5 w-3.5 shrink-0 border border-[#E84A4A] ${
                showInProgress ? "bg-[#E84A4A]" : "bg-transparent"
              }`}
            />
            <span>EN PROGRESO</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
}

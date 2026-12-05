"use client";

import {
  Check,
  ExternalLink,
  Github,
  Linkedin,
  Lock,
  Power,
  Settings,
  X,
} from "lucide-react";
import { OPERATOR_PROFILE, type VisualIntensity } from "@/data/systemData";
import { soundEngine } from "@/lib/soundEngine";

interface QuestControlPanelProps {
  soundEnabled: boolean;
  onToggleSound: () => void;
  visualIntensity: VisualIntensity;
  onCycleVisuals: () => void;
  onReboot: () => void;
}

const VISUAL_LABELS: Record<VisualIntensity, string> = {
  high: "ALTO",
  balanced: "STD",
  minimal: "BAJO",
};

export function QuestControlPanel({
  soundEnabled,
  onToggleSound,
  visualIntensity,
  onCycleVisuals,
  onReboot,
}: QuestControlPanelProps) {
  return (
    <aside className="flex h-full flex-col justify-between gap-4 border-l border-white/10 pl-3 py-1">
      <div className="space-y-4">
        <div className="overflow-hidden border border-[#E84A4A]/25 bg-[#0D0C0E]/70">
          <div className="flex items-center justify-between bg-[#E84A4A] px-2.5 py-1.5 text-[#050507]">
            <span className="font-display text-xs font-bold uppercase tracking-[0.18em]">
              ENLACES DIRECTOS
            </span>
            <svg
              viewBox="0 0 24 18"
              className="h-3.5 w-5 opacity-70"
              fill="none"
              aria-hidden="true"
            >
              <polygon
                points="6,2 18,2 22,9 18,16 6,16 2,9"
                stroke="#050507"
                strokeWidth="1.5"
              />
            </svg>
          </div>

          <div className="border-b border-[#E84A4A]/20 bg-[#E84A4A]/10 px-2.5 py-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-zinc-300">
            CANALES OFICIALES // {OPERATOR_PROFILE.handle}
          </div>

          <div className="space-y-3 p-2.5">
            <a
              href={OPERATOR_PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => soundEngine.playClick()}
              onMouseEnter={() => soundEngine.playHover()}
              className="group block border border-[#E84A4A]/45 bg-[#070709]/95 p-3 transition-all duration-150 hover:border-[#E84A4A] hover:bg-[#E84A4A]/10 hover:shadow-[0_0_18px_rgba(232,74,74,0.25)]"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="flex items-center gap-2 font-display text-xs font-bold uppercase tracking-[0.14em] text-white group-hover:text-[#E84A4A]">
                  <Github className="h-4 w-4 text-[#E84A4A]" />
                  <span>GITHUB</span>
                </span>
                <span className="flex items-center gap-1 font-mono text-[9px] font-semibold uppercase tracking-[0.12em] text-[#34D399]">
                  <span className="h-1.5 w-1.5 bg-[#34D399]" />
                  ACTIVO
                </span>
              </div>

              <div className="mt-2 flex items-center justify-between gap-2 border-t border-white/10 pt-2 font-mono text-[10px] text-[#A1A1AA] group-hover:text-zinc-200">
                <span className="truncate">github.com/kevihxd</span>
                <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[#E84A4A]" />
              </div>
            </a>

            <div
              aria-disabled="true"
              className="select-none border border-white/10 bg-[#070709]/60 p-3 opacity-70"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="flex items-center gap-2 font-display text-xs font-bold uppercase tracking-[0.14em] text-zinc-400">
                  <Linkedin className="h-4 w-4 text-[#A1A1AA]" />
                  <span>LINKEDIN</span>
                </span>
                <span className="flex items-center gap-1 border border-[#FBBF24]/35 bg-[#FBBF24]/10 px-1.5 py-0.5 font-mono text-[8.5px] font-semibold uppercase tracking-[0.1em] text-[#FBBF24]">
                  <Lock className="h-2.5 w-2.5" />
                  OFFLINE
                </span>
              </div>

              <div className="mt-2 border-t border-white/10 pt-2 font-mono text-[9.5px] uppercase tracking-[0.1em] text-[#A1A1AA]">
                ACTUALMENTE NO DISPONIBLE
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-2.5 pt-2">
        <button
          type="button"
          onClick={onToggleSound}
          onMouseEnter={() => soundEngine.playHover()}
          className="flex w-full cursor-pointer items-center justify-between font-display text-xs font-semibold uppercase tracking-[0.12em] transition-colors hover:text-white"
        >
          <span className={soundEnabled ? "text-[#E84A4A]" : "text-[#A1A1AA]"}>
            EFECTOS DE SONIDO
          </span>
          <span
            className={`flex h-6 w-6 items-center justify-center border ${
              soundEnabled
                ? "border-[#E84A4A] bg-[#E84A4A]/15 text-[#E84A4A]"
                : "border-white/20 bg-transparent text-[#A1A1AA]"
            }`}
          >
            {soundEnabled ? (
              <Check className="h-3.5 w-3.5" />
            ) : (
              <X className="h-3.5 w-3.5" />
            )}
          </span>
        </button>

        <button
          type="button"
          onClick={() => {
            soundEngine.playClick();
            onCycleVisuals();
          }}
          onMouseEnter={() => soundEngine.playHover()}
          className="flex w-full cursor-pointer items-center justify-between font-display text-xs font-semibold uppercase tracking-[0.12em] text-[#E84A4A] transition-colors hover:text-white"
        >
          <span className="flex items-center gap-1.5">
            <span>AJUSTES VISUALES</span>
            <span className="font-mono text-[9px] text-[#FBBF24]">
              [{VISUAL_LABELS[visualIntensity]}]
            </span>
          </span>
          <span className="flex h-6 w-6 items-center justify-center border border-[#E84A4A]/70 text-[#E84A4A]">
            <Settings className="h-3.5 w-3.5" />
          </span>
        </button>

        <button
          type="button"
          onClick={() => {
            soundEngine.playReboot();
            onReboot();
          }}
          onMouseEnter={() => soundEngine.playHover()}
          className="flex w-full cursor-pointer items-center justify-between border-t border-white/10 pt-2.5 font-display text-xs font-semibold uppercase tracking-[0.12em] text-[#A1A1AA] transition-colors hover:text-[#E84A4A]"
        >
          <span>REINICIAR INTERFAZ</span>
          <span className="flex h-6 w-6 items-center justify-center border border-white/20 text-[#E84A4A]">
            <Power className="h-3.5 w-3.5" />
          </span>
        </button>
      </div>
    </aside>
  );
}

"use client";

import { Radio } from "lucide-react";
import { OPERATOR_PROFILE } from "@/data/systemData";
import { soundEngine } from "@/lib/soundEngine";

interface OperatorPanelProps {
  onOpenContact: () => void;
}

export function OperatorPanel({ onOpenContact }: OperatorPanelProps) {
  return (
    <aside className="flex h-full flex-col justify-between gap-4 px-1 py-1">
      <div className="space-y-4">
        <div className="relative mx-auto aspect-square w-full max-w-[205px] border border-white/10 bg-[#0D0C0E] p-2 lg:mx-0 lg:max-w-none">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-px -left-px h-3 w-3 border-t-2 border-l-2 border-[#E84A4A]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-px -right-px h-3 w-3 border-t-2 border-r-2 border-[#E84A4A]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-px -left-px h-3 w-3 border-b-2 border-l-2 border-[#E84A4A]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-px -right-px h-3 w-3 border-b-2 border-r-2 border-[#E84A4A]"
          />

          <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-[#070709]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 hud-grid-overlay opacity-75"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(232,74,74,0.28),transparent_68%)]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-[#E84A4A]/25 to-transparent animate-hud-scan"
            />

            <svg
              viewBox="0 0 160 160"
              className="relative z-10 h-28 w-28 text-[#E84A4A]"
              fill="none"
              aria-label="Emblema táctico KEVIHXD"
            >
              <polygon
                points="80,10 140,44 140,116 80,150 20,116 20,44"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeOpacity="0.8"
                fill="#0D0C0E"
                fillOpacity="0.85"
              />
              <polygon
                points="80,24 128,51 128,109 80,136 32,109 32,51"
                stroke="currentColor"
                strokeWidth="1"
                strokeDasharray="4 4"
                strokeOpacity="0.45"
              />
              <path
                d="M56 56 V104 M56 80 L84 56 M68 70 L88 104"
                stroke="#F4F4F5"
                strokeWidth="4"
                strokeLinecap="square"
              />
              <path
                d="M96 56 L116 80 L96 104"
                stroke="currentColor"
                strokeWidth="4"
                strokeLinecap="square"
              />
              <circle cx="80" cy="10" r="3" fill="#34D399" />
              <circle cx="80" cy="150" r="3" fill="#E84A4A" />
            </svg>

            <span className="relative z-10 mt-1 border border-[#E84A4A]/40 bg-[#0D0C0E]/90 px-2 py-0.5 font-mono text-[9px] tracking-[0.16em] text-[#E84A4A]">
              {OPERATOR_PROFILE.serialId}
            </span>
          </div>
        </div>

        <div className="space-y-3 pt-1">
          <div>
            <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-[#A1A1AA]">
              NOMBRE
            </p>
            <p className="mt-0.5 font-display text-sm font-bold leading-tight uppercase tracking-[0.06em] text-[#E84A4A]">
              {OPERATOR_PROFILE.name}
            </p>
          </div>

          <div>
            <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-[#A1A1AA]">
              OCUPACIÓN
            </p>
            <p className="mt-0.5 font-display text-xs font-bold uppercase tracking-[0.07em] text-[#E84A4A]">
              {OPERATOR_PROFILE.occupation}
            </p>
          </div>

          <div>
            <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-[#A1A1AA]">
              ORGANIZACIÓN
            </p>
            <p className="mt-0.5 font-display text-xs font-bold uppercase tracking-[0.07em] text-[#E84A4A]">
              {OPERATOR_PROFILE.corporation}
            </p>
          </div>

          <div>
            <p className="mb-1 font-mono text-[9px] uppercase tracking-[0.22em] text-[#A1A1AA]">
              DISPONIBILIDAD
            </p>
            <button
              type="button"
              onClick={() => {
                soundEngine.playModalOpen();
                onOpenContact();
              }}
              onMouseEnter={() => soundEngine.playHover()}
              className="clip-chamfer-btn group flex w-full cursor-pointer items-center justify-between gap-2 bg-[#E84A4A] px-2.5 py-2 text-left font-display text-[11px] font-bold uppercase tracking-[0.08em] text-[#050507] transition-all duration-150 hover:bg-[#f26060] hover:shadow-[0_0_22px_rgba(232,74,74,0.45)]"
            >
              <span className="leading-tight">
                {OPERATOR_PROFILE.availabilityLabel}
              </span>
              <svg
                viewBox="0 0 24 20"
                className="h-4 w-5 shrink-0 opacity-75"
                fill="none"
                aria-hidden="true"
              >
                <polygon
                  points="6,2 18,2 22,10 18,18 6,18 2,10"
                  stroke="#050507"
                  strokeWidth="1.5"
                />
                <circle cx="12" cy="10" r="2" fill="#050507" />
              </svg>
            </button>
          </div>

          <div>
            <p className="mb-1 font-mono text-[9px] uppercase tracking-[0.22em] text-[#A1A1AA]">
              REDES / ENLACE
            </p>
            <a
              href={OPERATOR_PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => soundEngine.playClick()}
              onMouseEnter={() => soundEngine.playHover()}
              className="flex w-full items-center justify-between gap-2 border border-[#E84A4A]/70 bg-transparent px-2.5 py-2 font-display text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E84A4A] transition-colors duration-150 hover:bg-[#E84A4A]/15"
            >
              <span>{OPERATOR_PROFILE.socialLabel}</span>
              <Radio className="h-3.5 w-3.5 shrink-0" />
            </a>
          </div>
        </div>
      </div>

      <div className="pt-3">
        <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.22em] text-[#E84A4A]">
          DIRECTIVA CENTRAL / LEMA:
        </p>
        <p className="mt-1 font-mono text-[9.5px] leading-relaxed uppercase tracking-[0.08em] text-[#A1A1AA]">
          &ldquo;{OPERATOR_PROFILE.motto}&rdquo;
        </p>
      </div>
    </aside>
  );
}

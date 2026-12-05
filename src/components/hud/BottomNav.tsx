"use client";

import { HUD_TABS, type HudTabId } from "@/data/systemData";
import { soundEngine } from "@/lib/soundEngine";

interface BottomNavProps {
  activeTab: HudTabId;
  onSelectTab: (tab: HudTabId) => void;
}

export function BottomNav({ activeTab, onSelectTab }: BottomNavProps) {
  return (
    <nav
      aria-label="HUD Primary Navigation"
      className="relative z-20 mx-auto w-full max-w-4xl px-2 pt-2 pb-1"
    >
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
        {HUD_TABS.map((tab) => {
          const isActive = tab.id === activeTab;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                if (!isActive) {
                  soundEngine.playTabSwitch();
                  onSelectTab(tab.id);
                }
              }}
              onMouseEnter={() => soundEngine.playHover()}
              className={`group flex cursor-pointer flex-col text-left transition-all duration-150 focus:outline-none ${
                isActive
                  ? "border-l-2 border-[#E84A4A] bg-[#0D0C0E]/95"
                  : "border-l-2 border-white/15 bg-[#0D0C0E]/70 hover:border-[#E84A4A]/60"
              }`}
            >
              <div
                className={`flex items-center justify-between px-2.5 py-1 font-display text-[11px] font-bold uppercase tracking-[0.16em] transition-colors ${
                  isActive
                    ? "bg-[#E84A4A] text-white"
                    : "bg-white/[0.08] text-zinc-200 group-hover:text-[#E84A4A]"
                }`}
              >
                <span>{tab.label}</span>
                <svg
                  viewBox="0 0 18 14"
                  className={`h-3 w-3.5 shrink-0 ${
                    isActive ? "opacity-75" : "opacity-35"
                  }`}
                  fill="none"
                  aria-hidden="true"
                >
                  <polygon
                    points="4,1 14,1 17,7 14,13 4,13 1,7"
                    stroke="currentColor"
                    strokeWidth="1.2"
                  />
                </svg>
              </div>
              <div className="border border-t-0 border-white/10 px-2.5 py-1.5">
                <p
                  className={`truncate font-mono text-[9px] uppercase tracking-[0.06em] ${
                    isActive ? "text-zinc-300" : "text-[#A1A1AA]/75"
                  }`}
                >
                  {tab.subtitle}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </nav>
  );
}

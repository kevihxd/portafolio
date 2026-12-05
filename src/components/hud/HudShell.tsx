"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  HUD_TABS,
  type HudTabId,
  type VisualIntensity,
} from "@/data/systemData";
import { soundEngine } from "@/lib/soundEngine";
import { BootScreen } from "./BootScreen";
import { BottomNav } from "./BottomNav";
import { ContactModal, type ContactModalMode } from "./ContactModal";
import { OperatorPanel } from "./OperatorPanel";
import { QuestControlPanel } from "./QuestControlPanel";
import { TopBar } from "./TopBar";
import { AchievementsView } from "./views/AchievementsView";
import { BeginningView } from "./views/BeginningView";
import { CreationsView } from "./views/CreationsView";
import { LogsView } from "./views/LogsView";
import { StackView } from "./views/StackView";

type MobilePane = "viewport" | "operator" | "quest";

const GRID_OPACITY: Record<VisualIntensity, string> = {
  high: "opacity-80",
  balanced: "opacity-40",
  minimal: "opacity-10",
};

const SCANLINE_OPACITY: Record<VisualIntensity, string> = {
  high: "opacity-65",
  balanced: "opacity-30",
  minimal: "opacity-0",
};

export function HudShell() {
  const [isBooted, setIsBooted] = useState(false);
  const [activeTab, setActiveTab] = useState<HudTabId>("beginning");
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [visualIntensity, setVisualIntensity] =
    useState<VisualIntensity>("balanced");
  const [modalMode, setModalMode] = useState<ContactModalMode>(null);
  const [mobilePane, setMobilePane] = useState<MobilePane>("viewport");

  const handleToggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      soundEngine.setEnabled(next);
      if (next) {
        soundEngine.playClick();
      }
      return next;
    });
  }, []);

  const handleCycleVisuals = useCallback(() => {
    setVisualIntensity((prev) => {
      if (prev === "balanced") return "high";
      if (prev === "high") return "minimal";
      return "balanced";
    });
  }, []);

  const handleReboot = useCallback(() => {
    setModalMode(null);
    setActiveTab("beginning");
    setMobilePane("viewport");
    setIsBooted(false);
  }, []);

  useEffect(() => {
    if (!isBooted) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      const tag = (event.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") {
        return;
      }

      if (event.key === "Escape") {
        if (modalMode) {
          soundEngine.playClick();
          setModalMode(null);
        } else {
          soundEngine.playReboot();
          handleReboot();
        }
        return;
      }

      const tabIndex = Number(event.key) - 1;
      if (tabIndex >= 0 && tabIndex < HUD_TABS.length) {
        const targetTab = HUD_TABS[tabIndex].id;
        if (targetTab !== activeTab) {
          soundEngine.playTabSwitch();
          setActiveTab(targetTab);
          setMobilePane("viewport");
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeTab, handleReboot, isBooted, modalMode]);

  return (
    <div className="relative min-h-screen w-full bg-[#070709] text-zinc-100 lg:h-screen lg:overflow-hidden">
      <AnimatePresence mode="wait">
        {!isBooted ? (
          <BootScreen onEnter={() => setIsBooted(true)} />
        ) : (
          <motion.div
            key="hud-main"
            initial={{ opacity: 0, scale: 0.99 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex min-h-screen w-full flex-col lg:h-screen lg:overflow-hidden"
          >
            <div
              aria-hidden="true"
              className={`pointer-events-none fixed inset-0 hud-grid-overlay transition-opacity duration-300 ${GRID_OPACITY[visualIntensity]}`}
            />
            <div
              aria-hidden="true"
              className={`pointer-events-none fixed inset-0 hud-scanlines transition-opacity duration-300 ${SCANLINE_OPACITY[visualIntensity]}`}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none fixed inset-0 hud-vignette"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none fixed -top-24 -right-24 h-80 w-80 bg-[#E84A4A]/18 blur-[120px]"
            />

            <TopBar />

            <div className="relative z-20 flex items-center justify-center gap-1.5 border-y border-white/10 bg-[#0D0C0E]/90 px-3 py-2 lg:hidden">
              {(
                [
                  { id: "viewport", label: "VISTA HUD" },
                  { id: "operator", label: "OPERADOR" },
                  { id: "quest", label: "ENLACES Y SYS" },
                ] as { id: MobilePane; label: string }[]
              ).map((pane) => {
                const active = mobilePane === pane.id;
                return (
                  <button
                    key={pane.id}
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      setMobilePane(pane.id);
                    }}
                    className={`flex-1 cursor-pointer border py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] ${
                      active
                        ? "border-[#E84A4A] bg-[#E84A4A] text-[#050507]"
                        : "border-white/15 bg-[#070709] text-[#A1A1AA]"
                    }`}
                  >
                    {pane.label}
                  </button>
                );
              })}
            </div>

            <div className="relative z-10 grid flex-1 grid-cols-1 gap-3 px-4 pb-3 pt-1 lg:min-h-0 lg:grid-cols-[228px_minmax(0,1fr)_242px] lg:gap-4 lg:px-6 lg:pb-4">
              <div
                className={`${
                  mobilePane === "operator" ? "block" : "hidden"
                } lg:block lg:min-h-0 lg:overflow-y-auto hud-scrollbar`}
              >
                <OperatorPanel onOpenContact={() => setModalMode("contact")} />
              </div>

              <main
                className={`${
                  mobilePane === "viewport" ? "flex" : "hidden"
                } relative flex-col lg:flex lg:min-h-0`}
              >
                <div className="relative flex flex-1 flex-col border border-white/10 bg-[#070709]/80 lg:min-h-0">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-px -left-px z-20 h-3 w-3 border-t-2 border-l-2 border-[#E84A4A]"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-px -right-px z-20 h-3 w-3 border-t-2 border-r-2 border-[#E84A4A]"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-px -left-px z-20 h-3 w-3 border-b-2 border-l-2 border-[#E84A4A]"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-px -right-px z-20 h-3 w-3 border-b-2 border-r-2 border-[#E84A4A]"
                  />

                  <div className="hud-scrollbar flex-1 overflow-y-auto lg:min-h-0">
                    <AnimatePresence mode="wait">
                      {activeTab === "beginning" && <BeginningView />}
                      {activeTab === "logs" && <LogsView />}
                      {activeTab === "achievements" && (
                        <AchievementsView
                          onChallengeMe={() => setModalMode("challenge")}
                        />
                      )}
                      {activeTab === "creations" && <CreationsView />}
                      {activeTab === "stack" && <StackView />}
                    </AnimatePresence>
                  </div>

                  <div className="border-t border-white/10 bg-[#070709]/90 px-2 py-2">
                    <BottomNav
                      activeTab={activeTab}
                      onSelectTab={(tab) => {
                        setActiveTab(tab);
                        setMobilePane("viewport");
                      }}
                    />
                  </div>
                </div>
              </main>

              <div
                className={`${
                  mobilePane === "quest" ? "block" : "hidden"
                } lg:block lg:min-h-0 lg:overflow-y-auto hud-scrollbar`}
              >
                <QuestControlPanel
                  soundEnabled={soundEnabled}
                  onToggleSound={handleToggleSound}
                  visualIntensity={visualIntensity}
                  onCycleVisuals={handleCycleVisuals}
                  onReboot={handleReboot}
                />
              </div>
            </div>

            <ContactModal
              mode={modalMode}
              onClose={() => setModalMode(null)}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

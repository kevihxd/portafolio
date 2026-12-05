"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { DEV_LOGS } from "@/data/systemData";
import { soundEngine } from "@/lib/soundEngine";

export function LogsView() {
  const [selectedId, setSelectedId] = useState<string>(DEV_LOGS[0].id);
  const currentLog =
    DEV_LOGS.find((entry) => entry.id === selectedId) ?? DEV_LOGS[0];

  return (
    <motion.div
      key="view-logs"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.28 }}
      className="flex h-full flex-col justify-between gap-4 px-4 py-4 sm:px-8"
    >
      <div className="text-center">
        <p className="font-mono text-xs uppercase tracking-[0.26em] text-zinc-200">
          VOLCADO DE BITÁCORA INICIALIZADO.
        </p>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentLog.id}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2 }}
          className="mx-auto flex w-full max-w-4xl flex-1 flex-col justify-between gap-3"
        >
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 bg-[#E84A4A] px-3.5 py-1.5 text-[#050507]">
              <h2 className="font-display text-xs font-bold uppercase tracking-[0.14em] sm:text-sm">
                {currentLog.title}
              </h2>
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em]">
                FECHA: {currentLog.date}
              </span>
            </div>

            <div className="mt-2 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#A1A1AA]">
              <span>
                CLASIFICACIÓN:{" "}
                <strong className="text-zinc-200">
                  {currentLog.classification}
                </strong>
              </span>
              <div className="flex flex-wrap items-center gap-3">
                {currentLog.metrics.map((metric) => (
                  <span key={metric.label}>
                    {metric.label}:{" "}
                    <strong className="text-[#34D399]">{metric.value}</strong>
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="grid flex-1 grid-cols-1 gap-3 md:grid-cols-2">
            <div className="flex flex-col justify-between border border-white/10 bg-[#0D0C0E]/85 p-3.5">
              <div>
                <h3 className="font-display text-xs font-bold uppercase tracking-[0.14em] text-[#E84A4A]">
                  ACTUALIZACIÓN DEL SISTEMA
                </h3>
                <p className="mt-2 font-mono text-[11px] leading-relaxed text-zinc-300">
                  {currentLog.systemUpdate}
                </p>
              </div>
              <span className="mt-2 font-mono text-[9px] uppercase tracking-[0.18em] text-[#E84A4A]/75">
                + TELEMETRÍA VERIFICADA
              </span>
            </div>

            <div className="flex flex-col justify-between border border-white/10 bg-[#0D0C0E]/85 p-3.5">
              <div>
                <h3 className="font-display text-xs font-bold uppercase tracking-[0.14em] text-[#E84A4A]">
                  DESAFÍOS TÉCNICOS
                </h3>
                <p className="mt-2 font-mono text-[11px] leading-relaxed text-zinc-300">
                  {currentLog.technicalChallenges}
                </p>
              </div>
              <span className="mt-2 font-mono text-[9px] uppercase tracking-[0.18em] text-[#FBBF24]/80">
                + RESUELTO EN LAB / PROD
              </span>
            </div>

            <div className="flex flex-col justify-between border border-white/10 bg-[#0D0C0E]/85 p-3.5">
              <div>
                <h3 className="font-display text-xs font-bold uppercase tracking-[0.14em] text-[#E84A4A]">
                  PRÓXIMOS PASOS
                </h3>
                <p className="mt-2 font-mono text-[11px] leading-relaxed text-zinc-300">
                  {currentLog.nextSteps}
                </p>
              </div>
              <span className="mt-2 font-mono text-[9px] uppercase tracking-[0.18em] text-[#A1A1AA]">
                + EN HOJA DE RUTA
              </span>
            </div>

            <div className="flex flex-col justify-between border border-white/10 bg-[#0D0C0E]/85 p-3.5">
              <div>
                <h3 className="font-display text-xs font-bold uppercase tracking-[0.14em] text-[#E84A4A]">
                  RESULTADO
                </h3>
                <p className="mt-2 font-mono text-[11px] leading-relaxed text-zinc-200">
                  {currentLog.outcome}
                </p>
              </div>
              <span className="mt-2 font-mono text-[9px] uppercase tracking-[0.18em] text-[#34D399]">
                + DESPLEGADO Y ESTABLE
              </span>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      <div className="mx-auto w-full max-w-4xl pt-1">
        <p className="mb-1.5 font-mono text-[10px] uppercase tracking-[0.22em] text-[#A1A1AA]">
          REGISTROS ANTERIORES:
        </p>
        <div className="divide-y divide-[#E84A4A]/25 border border-[#E84A4A]/35 bg-[#070709]/85">
          {DEV_LOGS.map((entry) => {
            const isSelected = entry.id === currentLog.id;
            return (
              <button
                key={entry.id}
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setSelectedId(entry.id);
                }}
                onMouseEnter={() => soundEngine.playHover()}
                className={`flex w-full cursor-pointer items-center justify-between gap-3 px-3 py-1.5 text-left font-mono text-[11px] uppercase tracking-[0.12em] transition-colors ${
                  isSelected
                    ? "bg-[#E84A4A]/20 font-semibold text-white"
                    : "text-[#E84A4A]/85 hover:bg-[#E84A4A]/10 hover:text-white"
                }`}
              >
                <span className="truncate">{entry.title}</span>
                <span className="shrink-0 text-[10px] text-[#A1A1AA]">
                  FECHA: {entry.date}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}

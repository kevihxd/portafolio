"use client";

import { motion } from "framer-motion";
import { OPERATOR_PROFILE } from "@/data/systemData";
import { soundEngine } from "@/lib/soundEngine";

interface BootScreenProps {
  onEnter: () => void;
}

export function BootScreen({ onEnter }: BootScreenProps) {
  const handleEnter = () => {
    soundEngine.playBoot();
    onEnter();
  };

  return (
    <motion.section
      key="boot-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.02, filter: "blur(6px)" }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#050507] px-6 py-12 lg:px-16"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hud-scanlines opacity-30"
      />

      <div className="relative z-10 grid w-full max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="flex items-center justify-center lg:col-span-5 lg:justify-end"
        >
          <h1
            aria-label="HOLA!"
            className="select-none font-display font-bold leading-[0.78] tracking-[-0.05em] text-[#E84A4A]"
            style={{
              fontSize: "clamp(5.2rem, 13.5vw, 13rem)",
              transform: "scaleY(1.38)",
              transformOrigin: "center",
            }}
          >
            HOLA!
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 26 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.14 }}
          className="flex flex-col items-start lg:col-span-7 lg:pl-6"
        >
          <h2 className="font-mono text-base font-medium uppercase tracking-[0.2em] text-zinc-100 sm:text-lg">
            BIENVENIDO AL SISTEMA PERSONAL DE {OPERATOR_PROFILE.handle}.
          </h2>

          <div className="mt-7 max-w-xl space-y-5 font-mono text-xs leading-7 uppercase tracking-[0.14em] text-zinc-300/90 sm:text-[13px]">
            <p>
              INTERFAZ TÁCTICA DE DESARROLLO FULL-STACK E INGENIERÍA DE SOFTWARE
              DE{" "}
              <span className="text-[#E84A4A]">{OPERATOR_PROFILE.name}</span> (
              {OPERATOR_PROFILE.handle}). DISEÑADA COMO UN HUD DE COMANDO
              SCI-FI, MODULAR Y SIN RUIDO.
            </p>
            <p>
              AQUÍ ENCONTRARÁS &lsquo;BITÁCORAS&rsquo; DE INFRAESTRUCTURA,
              &lsquo;LOGROS&rsquo;, &lsquo;MISIONES&rsquo; ACTIVAS,
              &lsquo;PROYECTOS&rsquo; EN PRODUCCIÓN Y EL ARSENAL COMPLETO DESDE
              EL SILICIO HASTA LA NUBE.
            </p>
          </div>

          <button
            type="button"
            onClick={handleEnter}
            onMouseEnter={() => soundEngine.playHover()}
            className="mt-10 inline-flex cursor-pointer items-center justify-center border border-[#E84A4A] bg-transparent px-10 py-3.5 font-display text-sm font-semibold uppercase tracking-[0.24em] text-[#E84A4A] transition-all duration-200 hover:bg-[#E84A4A] hover:text-[#050507] hover:shadow-[0_0_28px_rgba(232,74,74,0.4)] focus:outline-none focus:ring-2 focus:ring-[#E84A4A]/60"
          >
            INGRESAR AL SISTEMA
          </button>
        </motion.div>
      </div>
    </motion.section>
  );
}

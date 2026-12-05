"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Cpu, GraduationCap, Layers, Terminal } from "lucide-react";
import {
  CORE_TELEMETRY_NODES,
  OPERATOR_PROFILE,
} from "@/data/systemData";

export function BeginningView() {
  return (
    <motion.div
      key="view-beginning"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="relative flex h-full flex-col justify-between gap-4 overflow-hidden bg-[#070709] px-4 py-4 sm:px-6"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-20 top-1/2 h-96 w-96 -translate-y-1/2 bg-[#E84A4A]/14 blur-[110px]"
      />

      <div className="relative z-10 grid flex-1 grid-cols-1 items-center gap-5 lg:grid-cols-12 lg:gap-6">
        <motion.div
          initial={{ opacity: 0, x: -18 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto flex h-72 w-full max-w-[300px] items-end justify-center sm:h-80 lg:col-span-5 lg:mx-0 lg:h-full lg:max-h-[430px] lg:max-w-none"
        >
          <div className="relative h-full w-full overflow-hidden border border-[#E84A4A]/30 bg-[#050507]">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-px -left-px z-20 h-3.5 w-3.5 border-t-2 border-l-2 border-[#E84A4A]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-px -right-px z-20 h-3.5 w-3.5 border-t-2 border-r-2 border-[#E84A4A]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-px -left-px z-20 h-3.5 w-3.5 border-b-2 border-l-2 border-[#E84A4A]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-px -right-px z-20 h-3.5 w-3.5 border-b-2 border-r-2 border-[#E84A4A]"
            />

            <Image
              src="/images/operator-hero.jpg"
              alt={OPERATOR_PROFILE.name}
              fill
              priority
              sizes="(max-width: 1024px) 300px, 38vw"
              className="object-cover object-[50%_18%] contrast-[1.05] saturate-[1.06]"
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070709] via-[#070709]/15 to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#070709]/35 via-transparent to-[#070709]/65"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-[#E84A4A]/20 to-transparent animate-hud-scan"
            />

            <div className="absolute top-2.5 left-2.5 z-10 border border-[#E84A4A]/45 bg-[#070709]/85 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.2em] text-[#34D399]">
              BIO-SYNC // VERIFICADO
            </div>

            <div className="absolute inset-x-3 bottom-2.5 z-10 flex items-end justify-between border-t border-[#E84A4A]/35 pt-2">
              <div>
                <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#A1A1AA]">
                  OPERADOR
                </p>
                <p className="font-display text-xs font-bold uppercase tracking-[0.14em] text-white">
                  {OPERATOR_PROFILE.serialId}
                </p>
              </div>
              <span className="border border-[#E84A4A]/50 bg-[#E84A4A]/15 px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase text-[#E84A4A]">
                NVL {OPERATOR_PROFILE.level}
              </span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 18 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-center gap-3 lg:col-span-7"
        >
          <div className="border-b border-white/10 pb-2.5">
            <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-[#E84A4A]">
              <Terminal className="h-3.5 w-3.5" />
              <span>EXPEDIENTE DEL OPERADOR // PERFIL GENERAL</span>
            </div>
            <h2 className="mt-1 font-display text-xl font-bold uppercase tracking-[0.06em] text-white sm:text-2xl">
              {OPERATOR_PROFILE.name}
            </h2>
            <p className="mt-1 font-mono text-[11px] leading-relaxed text-zinc-300">
              Desarrollador de Software Full-Stack, Ingeniero de Software en
              Formación y Docente Técnico con enfoque integral en arquitectura
              de software, infraestructura de redes y electrónica aplicada.
            </p>
          </div>

          <div className="space-y-2.5">
            <div className="border-l-2 border-[#E84A4A] bg-[#0D0C0E]/90 px-3 py-2.5">
              <div className="flex items-center gap-1.5 font-display text-[11px] font-bold uppercase tracking-[0.14em] text-[#E84A4A]">
                <Layers className="h-3.5 w-3.5" />
                <span>01 // SOFTWARE, CLOUD &amp; INFRAESTRUCTURA</span>
              </div>
              <p className="mt-1 font-mono text-[10.5px] leading-relaxed text-zinc-300">
                Diseño y despliego aplicaciones empresariales escalables con{" "}
                <span className="text-white">
                  Java 21, Spring Boot 3 (JWT), Python 3.12 (FastAPI,
                  LangGraph), TypeScript, React, Next.js 15, PostgreSQL y MySQL
                </span>
                . Liderazgo en producción de{" "}
                <span className="text-[#E84A4A]">
                  CLINOVA, NEXACORE, DOGOCELL, ENRAIZADOS, LAMKARGA y LMS
                </span>
                , junto a servidores Linux VPS y failover multi-WAN
                (Fibra/Starlink) en MikroTik RouterOS.
              </p>
            </div>

            <div className="border-l-2 border-[#34D399] bg-[#0D0C0E]/90 px-3 py-2.5">
              <div className="flex items-center gap-1.5 font-display text-[11px] font-bold uppercase tracking-[0.14em] text-[#34D399]">
                <GraduationCap className="h-3.5 w-3.5" />
                <span>02 // DOCENCIA E INSTRUCCIÓN TÉCNICA</span>
              </div>
              <div className="mt-1.5 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                <div className="border border-white/10 bg-[#070709]/90 px-2.5 py-1.5">
                  <p className="font-mono text-[9.5px] font-bold uppercase tracking-[0.14em] text-zinc-100">
                    PROGRAMACIÓN &amp; EMBEBIDOS
                  </p>
                  <p className="mt-0.5 font-mono text-[10px] leading-snug text-[#A1A1AA]">
                    Fundamentos, POO, Python y sistemas embebidos con Arduino.
                  </p>
                </div>
                <div className="border border-white/10 bg-[#070709]/90 px-2.5 py-1.5">
                  <p className="font-mono text-[9.5px] font-bold uppercase tracking-[0.14em] text-zinc-100">
                    ELECTRÓNICA &amp; MICRO-LAB
                  </p>
                  <p className="mt-0.5 font-mono text-[10px] leading-snug text-[#A1A1AA]">
                    Diagnóstico a componente, esquemáticos, osciloscopio,
                    microsoldadura y potencia.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex items-start gap-2.5 border border-[#FBBF24]/30 bg-[#FBBF24]/[0.06] px-3 py-2">
              <Cpu className="mt-0.5 h-4 w-4 shrink-0 text-[#FBBF24]" />
              <p className="font-mono text-[10.5px] leading-relaxed text-zinc-200">
                <span className="font-bold uppercase tracking-[0.12em] text-[#FBBF24]">
                  DIFERENCIAL // SILICON TO CLOUD:{" "}
                </span>
                Dominio integral desde la electrónica física a nivel de silicio
                hasta sistemas distribuidos y arquitecturas cloud en producción.
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="relative z-10 grid w-full grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
        {CORE_TELEMETRY_NODES.map((node) => (
          <div
            key={node.label}
            className="border border-white/10 bg-[#0D0C0E]/85 px-2.5 py-1.5 text-center transition-colors hover:border-[#E84A4A]/65"
          >
            <p className="font-display text-[11px] font-bold uppercase tracking-[0.1em] text-zinc-100">
              {node.label}
            </p>
            <p className="mt-0.5 truncate font-mono text-[8.5px] uppercase tracking-[0.1em] text-[#A1A1AA]">
              {node.metric}
            </p>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

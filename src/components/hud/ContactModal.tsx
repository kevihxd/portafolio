"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  Copy,
  ExternalLink,
  Mail,
  Send,
  ShieldAlert,
  X,
} from "lucide-react";
import { OPERATOR_PROFILE } from "@/data/systemData";
import { soundEngine } from "@/lib/soundEngine";
import { TacticalFrame } from "./TacticalFrame";

export type ContactModalMode = "contact" | "challenge" | null;

interface ContactModalProps {
  mode: ContactModalMode;
  onClose: () => void;
}

export function ContactModal({ mode, onClose }: ContactModalProps) {
  const [copied, setCopied] = useState(false);
  const [senderRole, setSenderRole] = useState("");
  const [brief, setBrief] = useState("");

  const isChallenge = mode === "challenge";

  const handleCopyEmail = async () => {
    soundEngine.playClick();
    try {
      await navigator.clipboard.writeText(OPERATOR_PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleTransmit = () => {
    soundEngine.playTabSwitch();
    const subject = isChallenge
      ? `[KEVIHXD RETO] Consulta de Desafío Técnico`
      : `[KEVIHXD ENLACE] Colaboración en Arquitectura & Desarrollo`;
    const body = [
      `Operador: ${OPERATOR_PROFILE.name}`,
      senderRole ? `Remitente / Organización: ${senderRole}` : "",
      "",
      brief ||
        "Hola Kevin, me gustaría conversar sobre un proyecto de arquitectura de software, desarrollo full-stack o sistemas embebidos.",
    ]
      .filter(Boolean)
      .join("\n");

    const mailtoHref = `mailto:${OPERATOR_PROFILE.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoHref;
  };

  return (
    <AnimatePresence>
      {mode && (
        <motion.div
          key="contact-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#050507]/85 p-4 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2 }}
            className="w-full max-w-lg"
            onClick={(event) => event.stopPropagation()}
          >
            <TacticalFrame className="overflow-hidden bg-[#0D0C0E]">
              <div className="flex items-center justify-between bg-[#E84A4A] px-4 py-2.5 text-[#050507]">
                <div className="flex items-center gap-2 font-display text-xs font-bold uppercase tracking-[0.18em]">
                  {isChallenge ? (
                    <ShieldAlert className="h-4 w-4" />
                  ) : (
                    <Mail className="h-4 w-4" />
                  )}
                  <span>
                    {isChallenge
                      ? "PROTOCOLO DE RETO // RÉTAME"
                      : "ENLACE DIRECTO // ARQUITECTURA & DEV"}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    onClose();
                  }}
                  aria-label="Cerrar ventana"
                  className="cursor-pointer p-0.5 text-[#050507] transition-opacity hover:opacity-70"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="space-y-4 p-5">
                <p className="font-mono text-xs leading-relaxed uppercase tracking-[0.07em] text-[#A1A1AA]">
                  {isChallenge
                    ? "PROPÓN UN RETO COMPLEJO DE ARQUITECTURA DE SOFTWARE, INFRAESTRUCTURA MULTI-WAN, DESARROLLO FULL-STACK O ELECTRÓNICA EMBEBIDA."
                    : "CANAL DE COMUNICACIÓN DIRECTO CON KEVIN DUVAN MORENO SERRANO (KEVIHXD) PARA ARQUITECTURA, DESARROLLO FULL-STACK Y CONSULTORÍA TÉCNICA."}
                </p>

                <div className="flex flex-wrap items-center justify-between gap-2 border border-[#E84A4A]/35 bg-[#070709] p-3">
                  <div>
                    <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#A1A1AA]">
                      CORREO DE CONTACTO DIRECTO
                    </span>
                    <span className="font-mono text-sm font-semibold text-[#E84A4A]">
                      {OPERATOR_PROFILE.email}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="flex cursor-pointer items-center gap-1.5 border border-white/15 bg-[#0D0C0E] px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-200 transition-colors hover:border-[#34D399] hover:text-[#34D399]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#34D399]" />
                        <span className="text-[#34D399]">COPIADO</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>COPIAR</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="space-y-3">
                  <div>
                    <label
                      htmlFor="sender-role"
                      className="mb-1 block font-mono text-[10px] uppercase tracking-[0.2em] text-[#A1A1AA]"
                    >
                      NOMBRE / ORGANIZACIÓN
                    </label>
                    <input
                      id="sender-role"
                      type="text"
                      value={senderRole}
                      onChange={(e) => setSenderRole(e.target.value)}
                      placeholder="CTO // EQUIPO DE INGENIERÍA // RECLUTADOR"
                      className="w-full border border-white/15 bg-[#070709] px-3 py-2 font-mono text-xs text-white placeholder:text-zinc-600 focus:border-[#E84A4A] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="mission-brief"
                      className="mb-1 block font-mono text-[10px] uppercase tracking-[0.2em] text-[#A1A1AA]"
                    >
                      DETALLE DEL PROYECTO O RETO
                    </label>
                    <textarea
                      id="mission-brief"
                      rows={3}
                      value={brief}
                      onChange={(e) => setBrief(e.target.value)}
                      placeholder="DESCRIBE REQUERIMIENTOS, ALCANCE TÉCNICO O TIEMPOS..."
                      className="w-full resize-none border border-white/15 bg-[#070709] px-3 py-2 font-mono text-xs text-white placeholder:text-zinc-600 focus:border-[#E84A4A] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <a
                    href={OPERATOR_PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#A1A1AA] transition-colors hover:text-[#E84A4A]"
                  >
                    <span>GITHUB.COM/KEVIHXD</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>

                  <button
                    type="button"
                    onClick={handleTransmit}
                    className="clip-chamfer-btn inline-flex cursor-pointer items-center gap-2 bg-[#E84A4A] px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#050507] transition-colors hover:bg-[#f26060]"
                  >
                    <Send className="h-3.5 w-3.5" />
                    <span>ABRIR CORREO</span>
                  </button>
                </div>
              </div>
            </TacticalFrame>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, Globe, ImageIcon, Monitor, X } from "lucide-react";
import type { CreationProject } from "@/data/systemData";
import { soundEngine } from "@/lib/soundEngine";
import { TacticalFrame } from "./TacticalFrame";

interface ProjectPreviewModalProps {
  project: CreationProject | null;
  onClose: () => void;
}

export function ProjectPreviewModal({
  project,
  onClose,
}: ProjectPreviewModalProps) {
  const [viewMode, setViewMode] = useState<"snapshot" | "live">("snapshot");

  useEffect(() => {
    if (!project) return;
    setViewMode(project.previewImage ? "snapshot" : "live");
  }, [project]);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.stopPropagation();
        soundEngine.playClick();
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown, true);
    return () => window.removeEventListener("keydown", onKeyDown, true);
  }, [onClose, project]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-preview-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#050507]/90 p-3 backdrop-blur-md sm:p-6"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2 }}
            className="w-full max-w-5xl"
            onClick={(event) => event.stopPropagation()}
          >
            <TacticalFrame className="overflow-hidden bg-[#0D0C0E]">
              <div className="flex flex-wrap items-center justify-between gap-2 bg-[#E84A4A] px-4 py-2 text-[#050507]">
                <div className="flex items-center gap-2 font-display text-xs font-bold uppercase tracking-[0.2em]">
                  <Monitor className="h-4 w-4" />
                  <span>
                    {project.title} // {project.code}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <span className="hidden font-mono text-[10px] font-bold uppercase tracking-[0.14em] sm:inline">
                    {project.displayUrl}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      onClose();
                    }}
                    aria-label="Cerrar vista previa"
                    className="cursor-pointer p-0.5 text-[#050507] transition-opacity hover:opacity-70"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-[#070709] px-4 py-2">
                <div className="flex items-center gap-2">
                  {project.previewImage && (
                    <button
                      type="button"
                      onClick={() => {
                        soundEngine.playClick();
                        setViewMode("snapshot");
                      }}
                      className={`inline-flex cursor-pointer items-center gap-1.5 border px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] transition-colors ${
                        viewMode === "snapshot"
                          ? "border-[#E84A4A] bg-[#E84A4A]/20 text-white"
                          : "border-white/15 bg-transparent text-[#A1A1AA] hover:border-[#E84A4A]/50"
                      }`}
                    >
                      <ImageIcon className="h-3 w-3 text-[#E84A4A]" />
                      <span>CAPTURA HD</span>
                    </button>
                  )}

                  {project.supportsLiveIframe && (
                    <button
                      type="button"
                      onClick={() => {
                        soundEngine.playClick();
                        setViewMode("live");
                      }}
                      className={`inline-flex cursor-pointer items-center gap-1.5 border px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] transition-colors ${
                        viewMode === "live"
                          ? "border-[#34D399] bg-[#34D399]/15 text-[#34D399]"
                          : "border-white/15 bg-transparent text-[#A1A1AA] hover:border-[#34D399]/60"
                      }`}
                    >
                      <Globe className="h-3 w-3 text-[#34D399]" />
                      <span>VISTA EN VIVO</span>
                    </button>
                  )}
                </div>

                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => soundEngine.playClick()}
                  className="clip-chamfer-btn inline-flex items-center gap-1.5 bg-[#E84A4A] px-3.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#050507] transition-colors hover:bg-[#f26060]"
                >
                  <span>{project.liveLabel}</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>

              <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#050507]">
                {viewMode === "live" && project.supportsLiveIframe ? (
                  <>
                    <iframe
                      src={project.liveUrl}
                      title={`${project.title} Live Preview`}
                      className="h-full w-full border-0 bg-white"
                      loading="lazy"
                      referrerPolicy="no-referrer"
                    />
                    <div className="pointer-events-none absolute bottom-2 left-2 border border-white/15 bg-[#050507]/85 px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.14em] text-[#A1A1AA]">
                      SI EL SERVIDOR RESTRINGE IFRAME (X-FRAME-OPTIONS), USA
                      &ldquo;CAPTURA HD&rdquo; O &ldquo;{project.liveLabel}
                      &rdquo;.
                    </div>
                  </>
                ) : project.previewImage ? (
                  <Image
                    src={project.previewImage}
                    alt={`${project.title} Preview`}
                    width={1280}
                    height={720}
                    priority
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center font-mono text-xs uppercase tracking-[0.2em] text-[#A1A1AA]">
                    SIN CAPTURA DISPONIBLE
                  </div>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#0D0C0E] px-4 py-3">
                <div className="max-w-2xl">
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#34D399]">
                    {project.category}
                  </p>
                  <p className="mt-0.5 font-mono text-[11px] leading-relaxed text-zinc-300">
                    {project.architectureNote}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="border border-[#E84A4A]/35 bg-[#E84A4A]/10 px-2 py-0.5 font-mono text-[9.5px] font-semibold uppercase tracking-[0.1em] text-[#E84A4A]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </TacticalFrame>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

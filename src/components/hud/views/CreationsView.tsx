"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Globe,
  Maximize2,
} from "lucide-react";
import { CREATIONS, type CreationProject } from "@/data/systemData";
import { soundEngine } from "@/lib/soundEngine";
import { ProjectPreviewModal } from "../ProjectPreviewModal";

function ProjectVisualPreview({
  project,
  compact = false,
  onInspect,
}: {
  project: CreationProject;
  compact?: boolean;
  onInspect?: () => void;
}) {
  const heightClass = compact ? "h-40" : "h-44 sm:h-52";

  return (
    <div className="overflow-hidden border border-white/15 bg-[#070709]">
      <div className="flex items-center justify-between gap-2 border-b border-white/10 bg-[#0D0C0E] px-2.5 py-1">
        <div className="flex items-center gap-1">
          <span className="h-1.5 w-1.5 bg-[#E84A4A]" />
          <span className="h-1.5 w-1.5 bg-[#FBBF24]" />
          <span className="h-1.5 w-1.5 bg-[#34D399]" />
        </div>
        <span className="flex min-w-0 items-center gap-1 truncate font-mono text-[9px] tracking-[0.08em] text-[#A1A1AA]">
          <Globe className="h-2.5 w-2.5 shrink-0 text-[#E84A4A]" />
          <span className="truncate">{project.displayUrl}</span>
        </span>
      </div>

      <div className={`group/preview relative w-full overflow-hidden ${heightClass}`}>
        {project.previewImage ? (
          <>
            <Image
              src={project.previewImage}
              alt={`${project.title} web preview`}
              width={1280}
              height={720}
              className="h-full w-full object-cover object-top transition-transform duration-300 group-hover/preview:scale-[1.03]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050507]/70 via-transparent to-transparent"
            />
          </>
        ) : project.supportsLiveIframe && !compact ? (
          <div className="relative h-full w-full overflow-hidden bg-[#050507]">
            <iframe
              src={project.liveUrl}
              title={`${project.title} vista previa`}
              className="pointer-events-none h-[200%] w-[200%] origin-top-left scale-50 border-0 bg-black"
              loading="lazy"
              referrerPolicy="no-referrer"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050507]/60 via-transparent to-transparent"
            />
          </div>
        ) : (
          <div className="relative flex h-full w-full items-center justify-center bg-[#070709]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 hud-grid-overlay opacity-75"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(232,74,74,0.18),transparent_70%)]"
            />
            <div className="relative z-10 text-center">
              <p className="font-display text-sm font-bold uppercase tracking-[0.18em] text-[#E84A4A]">
                {project.title}
              </p>
              <p className="mt-1 font-mono text-[9.5px] uppercase tracking-[0.16em] text-[#A1A1AA]">
                {project.category}
              </p>
            </div>
          </div>
        )}

        {!compact &&
          onInspect &&
          (project.previewImage || project.supportsLiveIframe) && (
          <button
            type="button"
            onClick={onInspect}
            onMouseEnter={() => soundEngine.playHover()}
            className="absolute inset-0 flex cursor-pointer items-center justify-center bg-[#050507]/0 opacity-0 transition-all duration-200 hover:bg-[#050507]/55 hover:opacity-100 focus:opacity-100"
          >
            <span className="inline-flex items-center gap-1.5 border border-[#E84A4A] bg-[#0D0C0E]/95 px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#E84A4A] shadow-[0_0_20px_rgba(232,74,74,0.35)]">
              <Maximize2 className="h-3 w-3" />
              <span>INSPECCIONAR VISTA</span>
            </span>
          </button>
        )}
      </div>
    </div>
  );
}

export function CreationsView() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [inspectProject, setInspectProject] = useState<CreationProject | null>(
    null
  );
  const total = CREATIONS.length;

  const goPrev = useCallback(() => {
    soundEngine.playClick();
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const goNext = useCallback(() => {
    soundEngine.playClick();
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (inspectProject) return;
      if (event.key === "ArrowLeft") {
        goPrev();
      } else if (event.key === "ArrowRight") {
        goNext();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [goNext, goPrev, inspectProject]);

  const prevProject = CREATIONS[(activeIndex - 1 + total) % total];
  const activeProject = CREATIONS[activeIndex];
  const nextProject = CREATIONS[(activeIndex + 1) % total];

  return (
    <motion.div
      key="view-creations"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.28 }}
      className="flex h-full flex-col justify-between gap-3 px-4 py-4 sm:px-6"
    >
      <div className="text-center">
        <p className="font-mono text-xs uppercase tracking-[0.28em] text-zinc-200">
          PROYECTOS
        </p>
      </div>

      <div
        className="relative flex flex-1 items-center justify-center gap-3 overflow-hidden"
        style={{ perspective: "1300px" }}
      >
        <button
          type="button"
          onClick={goPrev}
          onMouseEnter={() => soundEngine.playHover()}
          className="hidden w-48 shrink-0 cursor-pointer flex-col justify-between border border-white/10 bg-[#0D0C0E]/85 p-3 text-left opacity-55 transition-all hover:border-[#E84A4A]/50 hover:opacity-85 xl:flex"
          style={{
            transform: "rotateY(34deg) scale(0.84)",
            transformOrigin: "right center",
          }}
        >
          <span className="mb-2 font-mono text-[9px] uppercase tracking-[0.16em] text-[#A1A1AA]">
            {prevProject.status} // {prevProject.year}
          </span>
          <ProjectVisualPreview project={prevProject} compact />
          <div className="mt-2.5 flex items-center justify-between">
            <span className="truncate font-display text-xs font-bold uppercase text-[#E84A4A]">
              {prevProject.title}
            </span>
          </div>
        </button>

        <button
          type="button"
          onClick={goPrev}
          onMouseEnter={() => soundEngine.playHover()}
          aria-label="Proyecto anterior"
          className="z-20 flex h-12 w-9 shrink-0 cursor-pointer items-center justify-center text-[#A1A1AA] transition-colors hover:text-[#E84A4A]"
        >
          <ChevronLeft className="h-7 w-7 stroke-[1.5]" />
        </button>

        <div className="w-full max-w-lg shrink-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeProject.id}
              initial={{ opacity: 0, rotateY: 12, scale: 0.96 }}
              animate={{ opacity: 1, rotateY: 0, scale: 1 }}
              exit={{ opacity: 0, rotateY: -12, scale: 0.96 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col"
            >
              <div className="relative border border-white/15 bg-[#0D0C0E]/95 p-3.5 sm:p-4">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-px -left-px h-3.5 w-3.5 border-t-2 border-l-2 border-[#E84A4A]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-px -right-px h-3.5 w-3.5 border-t-2 border-r-2 border-[#E84A4A]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-px -left-px h-3.5 w-3.5 border-b-2 border-l-2 border-[#E84A4A]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-px -right-px h-3.5 w-3.5 border-b-2 border-r-2 border-[#E84A4A]"
                />

                <div className="mb-2.5 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-[#A1A1AA]">
                  <span>
                    {activeProject.code} // {activeProject.year}
                  </span>
                  <span className="flex items-center gap-1.5 text-[#34D399]">
                    <span className="h-1.5 w-1.5 bg-[#34D399]" />
                    {activeProject.status}
                  </span>
                </div>

                <ProjectVisualPreview
                  project={activeProject}
                  onInspect={() => {
                    soundEngine.playModalOpen();
                    setInspectProject(activeProject);
                  }}
                />

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1">
                    {activeProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="border border-[#E84A4A]/35 bg-[#E84A4A]/10 px-2 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-[0.1em] text-[#E84A4A]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-2">
                    {(activeProject.previewImage ||
                      activeProject.supportsLiveIframe) && (
                      <button
                        type="button"
                        onClick={() => {
                          soundEngine.playModalOpen();
                          setInspectProject(activeProject);
                        }}
                        onMouseEnter={() => soundEngine.playHover()}
                        className="inline-flex cursor-pointer items-center gap-1.5 border border-white/20 bg-[#070709] px-2.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-zinc-200 transition-colors hover:border-[#E84A4A] hover:text-[#E84A4A]"
                      >
                        <Maximize2 className="h-3 w-3" />
                        <span>VISTA PREVIA</span>
                      </button>
                    )}

                    <a
                      href={activeProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => soundEngine.playClick()}
                      onMouseEnter={() => soundEngine.playHover()}
                      className="inline-flex items-center gap-1.5 border border-[#E84A4A] bg-[#E84A4A] px-3.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#050507] transition-all hover:bg-[#f26060] hover:shadow-[0_0_16px_rgba(232,74,74,0.45)]"
                    >
                      <span>{activeProject.liveLabel}</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              </div>

              <div className="mt-3 space-y-1 px-1">
                <div className="flex items-baseline gap-2">
                  <h3 className="shrink-0 font-display text-sm font-bold uppercase tracking-[0.12em] text-[#E84A4A]">
                    {activeProject.title}
                  </h3>
                  <span className="flex-1 border-b border-dotted border-[#E84A4A]/50" />
                  <span className="font-mono text-[10px] text-[#A1A1AA]">
                    {String(activeIndex + 1).padStart(2, "0")}/
                    {String(total).padStart(2, "0")}
                  </span>
                </div>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-200">
                  {activeProject.category}
                </p>
                <p className="pt-0.5 font-mono text-[10.5px] leading-relaxed uppercase tracking-[0.04em] text-[#A1A1AA]">
                  {activeProject.summary}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <button
          type="button"
          onClick={goNext}
          onMouseEnter={() => soundEngine.playHover()}
          aria-label="Siguiente proyecto"
          className="z-20 flex h-12 w-9 shrink-0 cursor-pointer items-center justify-center text-[#A1A1AA] transition-colors hover:text-[#E84A4A]"
        >
          <ChevronRight className="h-7 w-7 stroke-[1.5]" />
        </button>

        <button
          type="button"
          onClick={goNext}
          onMouseEnter={() => soundEngine.playHover()}
          className="hidden w-48 shrink-0 cursor-pointer flex-col justify-between border border-white/10 bg-[#0D0C0E]/85 p-3 text-left opacity-55 transition-all hover:border-[#E84A4A]/50 hover:opacity-85 xl:flex"
          style={{
            transform: "rotateY(-34deg) scale(0.84)",
            transformOrigin: "left center",
          }}
        >
          <span className="mb-2 font-mono text-[9px] uppercase tracking-[0.16em] text-[#A1A1AA]">
            {nextProject.status} // {nextProject.year}
          </span>
          <ProjectVisualPreview project={nextProject} compact />
          <div className="mt-2.5 flex items-center justify-between">
            <span className="truncate font-display text-xs font-bold uppercase text-[#E84A4A]">
              {nextProject.title}
            </span>
          </div>
        </button>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {CREATIONS.map((project, index) => {
          const isCurrent = index === activeIndex;
          return (
            <button
              key={project.id}
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setActiveIndex(index);
              }}
              className={`cursor-pointer border px-2 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.12em] transition-colors ${
                isCurrent
                  ? "border-[#E84A4A] bg-[#E84A4A] font-bold text-[#050507]"
                  : "border-white/15 bg-[#070709] text-[#A1A1AA] hover:border-[#E84A4A]/60"
              }`}
            >
              {project.title}
            </button>
          );
        })}
      </div>

      <ProjectPreviewModal
        project={inspectProject}
        onClose={() => setInspectProject(null)}
      />
    </motion.div>
  );
}

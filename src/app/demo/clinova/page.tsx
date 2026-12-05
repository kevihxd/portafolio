import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Clinova — Demo Interactiva | KEVIHXD",
  description:
    "Frontend real de Clinova SGC ejecutándose en modo demostrativo interactivo con datos ficticios.",
};

export default function ClinovaDemoPage() {
  return (
    <div className="relative h-screen w-screen overflow-hidden bg-white">
      <iframe
        src="/clinova-demo/index.html"
        title="Clinova — Administración de Sistemas de Gestión (Demo)"
        className="h-full w-full border-0"
      />
      <Link
        href="/"
        className="fixed bottom-4 left-4 z-50 inline-flex items-center gap-1.5 border border-[#E84A4A] bg-[#070709]/92 px-3 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E84A4A] shadow-lg backdrop-blur-sm transition-colors hover:bg-[#E84A4A] hover:text-[#050507]"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>Volver al Portafolio</span>
      </Link>
    </div>
  );
}

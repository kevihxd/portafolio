import type { Metadata } from "next";
import { ClinovaDemoApp } from "@/components/clinova-demo/ClinovaDemoApp";

export const metadata: Metadata = {
  title: "Clinova SGC — Demo Interactiva | KEVIHXD",
  description:
    "Demostración interactiva anonimizada del Sistema Integral de Gestión Documental y Calidad Clinova SGC (ISO 9001, Talento Humano y Semaforización).",
};

export default function ClinovaDemoPage() {
  return <ClinovaDemoApp />;
}

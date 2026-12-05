"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  CheckCircle2,
  ClipboardList,
  ExternalLink,
  FileCheck2,
  FileText,
  LayoutDashboard,
  Plus,
  Search,
  ShieldCheck,
  Star,
  Users,
  X,
} from "lucide-react";
import {
  INITIAL_ACTAS,
  INITIAL_SGC_DOCUMENTS,
  INITIAL_STAFF_COMPLIANCE,
  PROCESS_MAP_NODES,
  type ActaRecord,
  type DocumentStatus,
  type SgcDocument,
  type StaffCompliance,
  type TrafficLight,
} from "@/data/clinovaDemoData";

type ClinovaModule = "dashboard" | "calidad" | "talento" | "procesos" | "actas";

const MODULE_CARDS: {
  id: ClinovaModule;
  title: string;
  subtitle: string;
  metric: string;
  icon: typeof Users;
  iconColor: string;
  iconBg: string;
  accentBar: string;
}[] = [
  {
    id: "calidad",
    title: "Calidad y SGC",
    subtitle: "Listado único, control de versiones ISO 9001 y aprobaciones",
    metric: "Documentos y Formatos V-3.0",
    icon: Star,
    iconColor: "text-amber-500",
    iconBg: "bg-amber-50",
    accentBar: "bg-amber-500",
  },
  {
    id: "talento",
    title: "Talento Humano",
    subtitle: "Hojas de vida, cursos BLS, vacunas y semaforización",
    metric: "Control de Cumplimiento TH",
    icon: Users,
    iconColor: "text-blue-600",
    iconBg: "bg-blue-50",
    accentBar: "bg-blue-600",
  },
  {
    id: "procesos",
    title: "Mapa de Procesos",
    subtitle: "Arquitectura estratégica, misional y de apoyo institucional",
    metric: "6 Macroprocesos Activos",
    icon: FileText,
    iconColor: "text-indigo-600",
    iconBg: "bg-indigo-50",
    accentBar: "bg-indigo-600",
  },
  {
    id: "actas",
    title: "Actas e Informes",
    subtitle: "Comités de calidad, seguridad del paciente y trazabilidad",
    metric: "Registro y Firmas Digitales",
    icon: ClipboardList,
    iconColor: "text-emerald-600",
    iconBg: "bg-emerald-50",
    accentBar: "bg-emerald-600",
  },
];

const DOC_STATUS_STYLE: Record<DocumentStatus, string> = {
  VIGENTE: "bg-emerald-50 text-emerald-700 border-emerald-200",
  "EN REVISIÓN": "bg-amber-50 text-amber-700 border-amber-200",
  "POR ACTUALIZAR": "bg-rose-50 text-rose-700 border-rose-200",
};

const TRAFFIC_STYLE: Record<TrafficLight, { pill: string; dot: string }> = {
  VERDE: {
    pill: "bg-emerald-50 text-emerald-700 border-emerald-200",
    dot: "bg-emerald-500",
  },
  AMARILLO: {
    pill: "bg-amber-50 text-amber-700 border-amber-200",
    dot: "bg-amber-500",
  },
  ROJO: {
    pill: "bg-rose-50 text-rose-700 border-rose-200",
    dot: "bg-rose-500",
  },
};

export function ClinovaDemoApp() {
  const [activeModule, setActiveModule] = useState<ClinovaModule>("dashboard");
  const [globalQuery, setGlobalQuery] = useState("");
  const [documents, setDocuments] = useState<SgcDocument[]>(
    INITIAL_SGC_DOCUMENTS
  );
  const [statusFilter, setStatusFilter] = useState<"ALL" | DocumentStatus>(
    "ALL"
  );
  const [selectedDoc, setSelectedDoc] = useState<SgcDocument | null>(null);
  const [showNewDocModal, setShowNewDocModal] = useState(false);
  const [newDocTitle, setNewDocTitle] = useState("");
  const [newDocProcess, setNewDocProcess] = useState("Gestión de Calidad");
  const [newDocType, setNewDocType] =
    useState<SgcDocument["type"]>("Procedimiento");

  const [staffFilter, setStaffFilter] = useState<"ALL" | TrafficLight>("ALL");
  const [selectedStaff, setSelectedStaff] = useState<StaffCompliance | null>(
    null
  );
  const [actas, setActas] = useState<ActaRecord[]>(INITIAL_ACTAS);
  const [newActaTitle, setNewActaTitle] = useState("");

  const searchResults = useMemo(() => {
    const q = globalQuery.trim().toLowerCase();
    if (!q) return documents.slice(0, 4);
    return documents.filter(
      (doc) =>
        doc.code.toLowerCase().includes(q) ||
        doc.title.toLowerCase().includes(q) ||
        doc.process.toLowerCase().includes(q)
    );
  }, [documents, globalQuery]);

  const filteredDocuments = useMemo(() => {
    const q = globalQuery.trim().toLowerCase();
    return documents.filter((doc) => {
      const matchesStatus =
        statusFilter === "ALL" || doc.status === statusFilter;
      const matchesQuery =
        !q ||
        doc.code.toLowerCase().includes(q) ||
        doc.title.toLowerCase().includes(q) ||
        doc.process.toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [documents, globalQuery, statusFilter]);

  const filteredStaff = useMemo(() => {
    if (staffFilter === "ALL") return INITIAL_STAFF_COMPLIANCE;
    return INITIAL_STAFF_COMPLIANCE.filter((s) => s.status === staffFilter);
  }, [staffFilter]);

  const vigentesCount = documents.filter((d) => d.status === "VIGENTE").length;
  const greenStaffCount = INITIAL_STAFF_COMPLIANCE.filter(
    (s) => s.status === "VERDE"
  ).length;

  const handleApproveDocument = (docId: string) => {
    setDocuments((prev) =>
      prev.map((doc) =>
        doc.id === docId
          ? {
              ...doc,
              status: "VIGENTE",
              updatedAt: "2026-12-05",
            }
          : doc
      )
    );
    setSelectedDoc((prev) =>
      prev && prev.id === docId
        ? { ...prev, status: "VIGENTE", updatedAt: "2026-12-05" }
        : prev
    );
  };

  const handleCreateDocument = (event: React.FormEvent) => {
    event.preventDefault();
    if (!newDocTitle.trim()) return;
    const nextNum = String(documents.length + 50).padStart(3, "0");
    const prefix =
      newDocType === "Manual"
        ? "MN"
        : newDocType === "Procedimiento"
        ? "PR"
        : newDocType === "Formato"
        ? "FT"
        : "IN";
    const created: SgcDocument = {
      id: `doc-${Date.now()}`,
      code: `SGC-${prefix}-${nextNum}`,
      title: newDocTitle.trim(),
      type: newDocType,
      process: newDocProcess,
      version: "V-1.0",
      status: "EN REVISIÓN",
      updatedAt: "2026-12-05",
      owner: "Auditor Demo",
      summary:
        "Documento creado durante la sesión interactiva de demostración Clinova SGC.",
    };
    setDocuments((prev) => [created, ...prev]);
    setNewDocTitle("");
    setShowNewDocModal(false);
  };

  const handleCreateActa = (event: React.FormEvent) => {
    event.preventDefault();
    if (!newActaTitle.trim()) return;
    const created: ActaRecord = {
      id: `act-${Date.now()}`,
      code: `ACT-2026-0${43 + actas.length}`,
      title: newActaTitle.trim(),
      committee: "Comité de Calidad",
      date: "2026-12-05",
      status: "EN FIRMA",
      attendees: 6,
      summary:
        "Acta generada en vivo dentro del entorno interactivo Clinova SGC — IPS Demo.",
    };
    setActas((prev) => [created, ...prev]);
    setNewActaTitle("");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-sky-50/60 to-indigo-50/70 text-slate-800">
      <div className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#0E3A75] to-[#0EA5E9] text-white shadow-sm">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold tracking-tight text-[#0E3A75] sm:text-base">
                  CLINOVA SGC
                </span>
                <span className="rounded-full border border-blue-200 bg-blue-50 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-blue-700">
                  IPS DEMO · ISO 9001
                </span>
              </div>
              <p className="text-[11px] text-slate-500">
                Entorno interactivo con datos 100% ficticios y anonimizados
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href="https://clinova.clinicalhouse.co/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-blue-300 hover:text-blue-700"
            >
              <span>Portal Producción</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#0E3A75] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#154c96]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Volver al Portafolio</span>
            </Link>
          </div>
        </div>

        <div className="border-t border-slate-100 bg-slate-50/70">
          <div className="mx-auto flex max-w-7xl items-center gap-1 overflow-x-auto px-4 py-1.5 sm:px-6">
            {(
              [
                { id: "dashboard", label: "Panel de Control", icon: LayoutDashboard },
                { id: "calidad", label: "Gestión Documental SGC", icon: Star },
                { id: "talento", label: "Talento Humano & Semaforización", icon: Users },
                { id: "procesos", label: "Mapa de Procesos", icon: FileText },
                { id: "actas", label: "Actas e Informes", icon: ClipboardList },
              ] as const
            ).map((tab) => {
              const Icon = tab.icon;
              const active = activeModule === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveModule(tab.id)}
                  className={`inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                    active
                      ? "bg-[#0E3A75] text-white shadow-sm"
                      : "text-slate-600 hover:bg-white hover:text-[#0E3A75]"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <main className="relative mx-auto max-w-7xl px-4 py-6 sm:px-6">
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 opacity-35"
          style={{
            backgroundImage:
              "radial-gradient(#93c5fd 1.2px, transparent 1.2px)",
            backgroundSize: "30px 30px",
          }}
        />

        <div className="relative z-10">
          {activeModule === "dashboard" && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-4">
                  <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Buscador Global SGC
                  </h2>
                  <div className="relative mt-3">
                    <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      value={globalQuery}
                      onChange={(e) => setGlobalQuery(e.target.value)}
                      placeholder="Buscar código, formato o proceso..."
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pr-3 pl-9 text-sm text-slate-800 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div className="mt-4 space-y-2">
                    <p className="text-[11px] font-semibold text-slate-400">
                      Acceso rápido documental ({searchResults.length})
                    </p>
                    {searchResults.map((doc) => (
                      <button
                        key={doc.id}
                        type="button"
                        onClick={() => {
                          setSelectedDoc(doc);
                          setActiveModule("calidad");
                        }}
                        className="flex w-full cursor-pointer items-start justify-between gap-2 rounded-xl border border-slate-100 bg-slate-50/70 p-2.5 text-left transition-colors hover:border-blue-200 hover:bg-blue-50/40"
                      >
                        <div className="min-w-0">
                          <span className="font-mono text-[11px] font-bold text-blue-700">
                            {doc.code} · {doc.version}
                          </span>
                          <p className="truncate text-xs font-semibold text-slate-800">
                            {doc.title}
                          </p>
                        </div>
                        <span
                          className={`shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-semibold ${DOC_STATUS_STYLE[doc.status]}`}
                        >
                          {doc.status}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-5 lg:col-span-8">
                  <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div className="flex items-center gap-3.5">
                      <div className="rounded-xl border border-blue-100 bg-blue-50 p-3 text-[#0E3A75]">
                        <LayoutDashboard className="h-6 w-6" />
                      </div>
                      <div>
                        <h1 className="text-xl font-bold tracking-tight text-slate-800 sm:text-2xl">
                          Panel de Control
                        </h1>
                        <p className="text-sm text-slate-500">
                          ¡Hola,{" "}
                          <span className="font-semibold text-blue-700">
                            Auditor Demo
                          </span>
                          ! Explora los módulos del Sistema Integral de Gestión.
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-center">
                        <span className="block text-lg font-bold text-emerald-700">
                          {vigentesCount}/{documents.length}
                        </span>
                        <span className="text-[10px] font-semibold uppercase text-emerald-600">
                          Docs Vigentes
                        </span>
                      </div>
                      <div className="rounded-xl border border-blue-200 bg-blue-50 px-3 py-2 text-center">
                        <span className="block text-lg font-bold text-blue-700">
                          {greenStaffCount}/{INITIAL_STAFF_COMPLIANCE.length}
                        </span>
                        <span className="text-[10px] font-semibold uppercase text-blue-600">
                          TH Al Día
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {MODULE_CARDS.map((card) => {
                      const Icon = card.icon;
                      return (
                        <button
                          key={card.id}
                          type="button"
                          onClick={() => setActiveModule(card.id)}
                          className="group flex cursor-pointer flex-col items-start rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-blue-300 hover:shadow-md"
                        >
                          <div
                            className={`mb-4 rounded-xl p-3.5 transition-transform duration-200 group-hover:scale-105 ${card.iconBg} ${card.iconColor}`}
                          >
                            <Icon className="h-7 w-7" />
                          </div>
                          <h3 className="text-base font-bold text-slate-800">
                            {card.title}
                          </h3>
                          <p className="mt-1 text-xs leading-relaxed text-slate-500">
                            {card.subtitle}
                          </p>
                          <span className="mt-3 text-[11px] font-semibold text-blue-700">
                            {card.metric} →
                          </span>
                          <div className="mt-4 h-1 w-full overflow-hidden rounded-full bg-slate-100">
                            <div
                              className={`h-full w-1/4 transition-all duration-300 group-hover:w-full ${card.accentBar}`}
                            />
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeModule === "calidad" && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <div>
                  <h2 className="text-lg font-bold text-slate-800">
                    Listado Único de Documentos — SGC ISO 9001
                  </h2>
                  <p className="text-xs text-slate-500">
                    Control de versiones, revisión de borradores y aprobación
                    documental trazable.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {(
                    ["ALL", "VIGENTE", "EN REVISIÓN", "POR ACTUALIZAR"] as const
                  ).map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setStatusFilter(st)}
                      className={`cursor-pointer rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                        statusFilter === st
                          ? "border-[#0E3A75] bg-[#0E3A75] text-white"
                          : "border-slate-200 bg-slate-50 text-slate-600 hover:border-blue-300"
                      }`}
                    >
                      {st === "ALL" ? "Todos" : st}
                    </button>
                  ))}

                  <button
                    type="button"
                    onClick={() => setShowNewDocModal(true)}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-700"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Solicitar Documento</span>
                  </button>
                </div>
              </div>

              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-500">
                      <tr>
                        <th className="px-4 py-3">Código</th>
                        <th className="px-4 py-3">Documento</th>
                        <th className="px-4 py-3">Proceso</th>
                        <th className="px-4 py-3">Versión</th>
                        <th className="px-4 py-3">Estado</th>
                        <th className="px-4 py-3 text-right">Acción</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {filteredDocuments.map((doc) => (
                        <tr
                          key={doc.id}
                          className="transition-colors hover:bg-blue-50/40"
                        >
                          <td className="px-4 py-3 font-mono text-xs font-bold text-blue-700">
                            {doc.code}
                          </td>
                          <td className="px-4 py-3">
                            <p className="font-semibold text-slate-800">
                              {doc.title}
                            </p>
                            <p className="text-xs text-slate-500">
                              {doc.type} · Responsable: {doc.owner}
                            </p>
                          </td>
                          <td className="px-4 py-3 text-xs text-slate-600">
                            {doc.process}
                          </td>
                          <td className="px-4 py-3 font-mono text-xs font-semibold text-slate-700">
                            {doc.version}
                          </td>
                          <td className="px-4 py-3">
                            <span
                              className={`inline-flex rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${DOC_STATUS_STYLE[doc.status]}`}
                            >
                              {doc.status}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-right">
                            <button
                              type="button"
                              onClick={() => setSelectedDoc(doc)}
                              className="cursor-pointer rounded-lg border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700 hover:bg-blue-100"
                            >
                              Inspeccionar
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </motion.div>
          )}

          {activeModule === "talento" && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <div>
                  <h2 className="text-lg font-bold text-slate-800">
                    Talento Humano &amp; Semaforización de Cumplimiento
                  </h2>
                  <p className="text-xs text-slate-500">
                    Monitoreo automático de RETHUS, cursos obligatorios BLS y
                    esquema de vacunación (personal ficticio de prueba).
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {(["ALL", "VERDE", "AMARILLO", "ROJO"] as const).map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setStaffFilter(st)}
                      className={`cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-semibold ${
                        staffFilter === st
                          ? "border-[#0E3A75] bg-[#0E3A75] text-white"
                          : "border-slate-200 bg-slate-50 text-slate-600 hover:border-blue-300"
                      }`}
                    >
                      {st === "ALL" ? "Todos" : `Semáforo ${st}`}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {filteredStaff.map((person) => {
                  const style = TRAFFIC_STYLE[person.status];
                  return (
                    <button
                      key={person.id}
                      type="button"
                      onClick={() => setSelectedStaff(person)}
                      className="flex cursor-pointer flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-sm transition-all hover:border-blue-300 hover:shadow-md"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h3 className="text-sm font-bold text-slate-800">
                              {person.name}
                            </h3>
                            <p className="text-xs text-slate-500">
                              {person.role} · {person.department}
                            </p>
                          </div>
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[10px] font-bold ${style.pill}`}
                          >
                            <span
                              className={`h-2 w-2 rounded-full ${style.dot}`}
                            />
                            {person.status}
                          </span>
                        </div>

                        <div className="mt-4 space-y-1.5 text-xs">
                          <div className="flex justify-between">
                            <span className="text-slate-500">RETHUS:</span>
                            <span className="font-semibold text-slate-700">
                              {person.rethus}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-500">Curso BLS:</span>
                            <span className="font-semibold text-slate-700">
                              {person.blsCourse}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-500">Vacunación:</span>
                            <span className="font-semibold text-slate-700">
                              {person.vaccines}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="mt-4 border-t border-slate-100 pt-3">
                        <div className="mb-1 flex justify-between text-[11px]">
                          <span className="text-slate-500">Cumplimiento</span>
                          <span className="font-bold text-slate-700">
                            {person.compliancePct}%
                          </span>
                        </div>
                        <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                          <div
                            className={`h-full ${style.dot}`}
                            style={{ width: `${person.compliancePct}%` }}
                          />
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}

          {activeModule === "procesos" && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-4"
            >
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <h2 className="text-lg font-bold text-slate-800">
                  Mapa Institucional de Procesos ISO 9001
                </h2>
                <p className="text-xs text-slate-500">
                  Estructura por niveles estratégicos, misionales y de apoyo con
                  trazabilidad documental.
                </p>
              </div>

              {(["ESTRATÉGICO", "MISIONAL", "APOYO"] as const).map((tier) => (
                <div
                  key={tier}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                >
                  <span className="inline-flex rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-indigo-700">
                    Procesos de Nivel {tier}
                  </span>
                  <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
                    {PROCESS_MAP_NODES.filter((p) => p.tier === tier).map(
                      (proc) => (
                        <div
                          key={proc.id}
                          className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50/70 p-4"
                        >
                          <div>
                            <span className="font-mono text-xs font-bold text-blue-700">
                              {proc.code}
                            </span>
                            <h3 className="text-sm font-bold text-slate-800">
                              {proc.name}
                            </h3>
                            <p className="text-xs text-slate-500">
                              Líder: {proc.owner}
                            </p>
                          </div>
                          <div className="text-right">
                            <span className="block text-lg font-bold text-[#0E3A75]">
                              {proc.docCount}
                            </span>
                            <span className="text-[10px] font-semibold uppercase text-slate-500">
                              Documentos
                            </span>
                          </div>
                        </div>
                      )
                    )}
                  </div>
                </div>
              ))}
            </motion.div>
          )}

          {activeModule === "actas" && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <div>
                  <h2 className="text-lg font-bold text-slate-800">
                    Gestión de Actas e Informes de Comité
                  </h2>
                  <p className="text-xs text-slate-500">
                    Crea un acta de prueba para ver la actualización en tiempo
                    real en la bitácora.
                  </p>
                </div>

                <form
                  onSubmit={handleCreateActa}
                  className="flex w-full max-w-md gap-2"
                >
                  <input
                    type="text"
                    value={newActaTitle}
                    onChange={(e) => setNewActaTitle(e.target.value)}
                    placeholder="Título de nueva acta de comité..."
                    className="flex-1 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs focus:border-emerald-500 focus:bg-white focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="inline-flex cursor-pointer items-center gap-1 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Registrar</span>
                  </button>
                </form>
              </div>

              <div className="space-y-3">
                {actas.map((acta) => (
                  <div
                    key={acta.id}
                    className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <span className="font-mono text-xs font-bold text-emerald-700">
                          {acta.code} · {acta.date}
                        </span>
                        <h3 className="mt-0.5 text-base font-bold text-slate-800">
                          {acta.title}
                        </h3>
                        <p className="mt-1 text-xs text-slate-600">
                          {acta.summary}
                        </p>
                      </div>
                      <span
                        className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                          acta.status === "APROBADA"
                            ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                            : "border-amber-200 bg-amber-50 text-amber-700"
                        }`}
                      >
                        {acta.status}
                      </span>
                    </div>
                    <p className="mt-3 text-[11px] text-slate-500">
                      {acta.committee} · {acta.attendees} asistentes registrados
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </div>
      </main>

      {selectedDoc && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm"
          onClick={() => setSelectedDoc(null)}
        >
          <div
            className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="font-mono text-xs font-bold text-blue-700">
                  {selectedDoc.code} · {selectedDoc.version}
                </span>
                <h3 className="mt-1 text-lg font-bold text-slate-800">
                  {selectedDoc.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedDoc(null)}
                className="cursor-pointer rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 space-y-2 rounded-xl bg-slate-50 p-4 text-xs text-slate-600">
              <p>
                <strong>Proceso:</strong> {selectedDoc.process}
              </p>
              <p>
                <strong>Responsable:</strong> {selectedDoc.owner}
              </p>
              <p>
                <strong>Última actualización:</strong> {selectedDoc.updatedAt}
              </p>
              <p className="pt-1 leading-relaxed text-slate-700">
                {selectedDoc.summary}
              </p>
            </div>

            <div className="mt-5 flex items-center justify-between gap-3">
              <span
                className={`rounded-full border px-3 py-1 text-xs font-semibold ${DOC_STATUS_STYLE[selectedDoc.status]}`}
              >
                {selectedDoc.status}
              </span>

              {selectedDoc.status !== "VIGENTE" ? (
                <button
                  type="button"
                  onClick={() => handleApproveDocument(selectedDoc.id)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
                >
                  <FileCheck2 className="h-4 w-4" />
                  <span>Aprobar y Publicar Vigente</span>
                </button>
              ) : (
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                  <CheckCircle2 className="h-4 w-4" />
                  <span>Documento vigente en SGC</span>
                </span>
              )}
            </div>
          </div>
        </div>
      )}

      {showNewDocModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm"
          onClick={() => setShowNewDocModal(false)}
        >
          <form
            onSubmit={handleCreateDocument}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-xl"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-800">
                Nueva Solicitud Documental SGC
              </h3>
              <button
                type="button"
                onClick={() => setShowNewDocModal(false)}
                className="cursor-pointer text-slate-400 hover:text-slate-600"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="mb-1 block font-semibold text-slate-600">
                  Nombre del Documento
                </label>
                <input
                  type="text"
                  required
                  value={newDocTitle}
                  onChange={(e) => setNewDocTitle(e.target.value)}
                  placeholder="Ej: Protocolo de Telemedicina y Historia Clínica"
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="mb-1 block font-semibold text-slate-600">
                    Tipo
                  </label>
                  <select
                    value={newDocType}
                    onChange={(e) =>
                      setNewDocType(e.target.value as SgcDocument["type"])
                    }
                    className="w-full rounded-lg border border-slate-200 px-2.5 py-2"
                  >
                    <option value="Procedimiento">Procedimiento</option>
                    <option value="Manual">Manual</option>
                    <option value="Formato">Formato</option>
                    <option value="Instructivo">Instructivo</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1 block font-semibold text-slate-600">
                    Proceso
                  </label>
                  <select
                    value={newDocProcess}
                    onChange={(e) => setNewDocProcess(e.target.value)}
                    className="w-full rounded-lg border border-slate-200 px-2.5 py-2"
                  >
                    <option value="Gestión de Calidad">Gestión de Calidad</option>
                    <option value="Atención Asistencial">Atención Asistencial</option>
                    <option value="Talento Humano">Talento Humano</option>
                    <option value="Habilitación y Auditoría">Habilitación</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowNewDocModal(false)}
                className="cursor-pointer rounded-lg border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="cursor-pointer rounded-lg bg-[#0E3A75] px-4 py-2 text-xs font-semibold text-white hover:bg-[#154c96]"
              >
                Registrar en SGC
              </button>
            </div>
          </form>
        </div>
      )}

      {selectedStaff && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm"
          onClick={() => setSelectedStaff(null)}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-base font-bold text-slate-800">
                  {selectedStaff.name}
                </h3>
                <p className="text-xs text-slate-500">
                  {selectedStaff.role} · {selectedStaff.department}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedStaff(null)}
                className="cursor-pointer text-slate-400 hover:text-slate-600"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 space-y-2 rounded-xl bg-slate-50 p-4 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-500">Estado Semaforización:</span>
                <span className="font-bold text-slate-800">
                  {selectedStaff.status} ({selectedStaff.compliancePct}%)
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Registro RETHUS:</span>
                <span className="font-semibold text-slate-800">
                  {selectedStaff.rethus}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Curso Soporte Vital BLS:</span>
                <span className="font-semibold text-slate-800">
                  {selectedStaff.blsCourse}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Esquema Vacunación:</span>
                <span className="font-semibold text-slate-800">
                  {selectedStaff.vaccines}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Próximo Vencimiento:</span>
                <span className="font-mono font-semibold text-blue-700">
                  {selectedStaff.nextExpiry}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

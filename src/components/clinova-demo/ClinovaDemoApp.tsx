"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  BarChart,
  Bell,
  Briefcase,
  Building2,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  ExternalLink,
  FileBarChart,
  FileCheck2,
  FilePlus,
  FileSearch,
  FileSignature,
  FileText,
  GraduationCap,
  HeartPulse,
  History,
  LayoutDashboard,
  LayoutTemplate,
  List,
  LogOut,
  Mail,
  Map as MapIcon,
  Plus,
  Scale,
  Search,
  Settings,
  Shield,
  SlidersHorizontal,
  Syringe,
  UserCircle,
  Users,
  Users2,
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

type DemoRoute =
  | "dashboard"
  | "procesos/listado-unico"
  | "procesos/mapa"
  | "procesos/tipos-documentos"
  | "procesos/perfiles-cargo"
  | "talentoHumano/hoja-de-vida"
  | "talentoHumano/semaforizacion"
  | "talentoHumano/cursos"
  | "talentoHumano/incapacidades"
  | "talentoHumano/reportes"
  | "actas/gestion"
  | "actas/crear"
  | "actas/informes"
  | "contexto/analisis"
  | "contexto/partes"
  | "contexto/requisitos"
  | "hojasDeVida/nomina"
  | "hojasDeVida/proveedores"
  | "configuracion/usuarios"
  | "configuracion/cargos"
  | "configuracion/vacunas";

interface BoardModule {
  id: string;
  title: string;
  sidebarColor: string;
  icon: typeof Users;
  cardIconColor: string;
  cardIconBg: string;
  cardHoverBorder: string;
  cardBarColor: string;
  options: {
    title: string;
    description: string;
    route: DemoRoute;
    icon: typeof Users;
    color: string;
    bgColor: string;
  }[];
}

const BOARD_MODULES: BoardModule[] = [
  {
    id: "1",
    title: "Talento Humano",
    sidebarColor: "bg-indigo-500",
    icon: Users,
    cardIconColor: "text-blue-600",
    cardIconBg: "bg-blue-50",
    cardHoverBorder: "hover:border-blue-300 hover:shadow-blue-100",
    cardBarColor: "bg-blue-500",
    options: [
      {
        title: "Hoja de Vida",
        description: "Gestión de información personal y profesional",
        route: "talentoHumano/hoja-de-vida",
        icon: FileText,
        color: "text-blue-600",
        bgColor: "bg-blue-50",
      },
      {
        title: "Perfiles y Cargos",
        description: "Administración de perfiles y roles institucionales",
        route: "procesos/perfiles-cargo",
        icon: Users,
        color: "text-indigo-600",
        bgColor: "bg-indigo-50",
      },
      {
        title: "Incapacidad, ausentismo y licencias",
        description: "Registro y control de incapacidades y licencias médicas",
        route: "talentoHumano/incapacidades",
        icon: HeartPulse,
        color: "text-red-600",
        bgColor: "bg-red-50",
      },
      {
        title: "Cursos",
        description: "Gestión de capacitaciones y certificaciones BLS/ACLS",
        route: "talentoHumano/cursos",
        icon: GraduationCap,
        color: "text-amber-600",
        bgColor: "bg-amber-50",
      },
      {
        title: "Reporte de Estados",
        description: "Consulta informes de usuarios activos/inactivos",
        route: "talentoHumano/reportes",
        icon: BarChart,
        color: "text-green-600",
        bgColor: "bg-green-50",
      },
      {
        title: "Reporte Semaforización",
        description: "Control visual de vencimientos y cumplimiento TH",
        route: "talentoHumano/semaforizacion",
        icon: Activity,
        color: "text-emerald-600",
        bgColor: "bg-emerald-50",
      },
    ],
  },
  {
    id: "3",
    title: "Procesos",
    sidebarColor: "bg-blue-500",
    icon: FileText,
    cardIconColor: "text-indigo-600",
    cardIconBg: "bg-indigo-50",
    cardHoverBorder: "hover:border-indigo-300 hover:shadow-indigo-100",
    cardBarColor: "bg-indigo-500",
    options: [
      {
        title: "Mapa de Procesos",
        description: "Visualización gráfica de los procesos",
        route: "procesos/mapa",
        icon: MapIcon,
        color: "text-blue-600",
        bgColor: "bg-blue-50",
      },
      {
        title: "Tipos de Documento",
        description: "Configuración de tipos documentales",
        route: "procesos/tipos-documentos",
        icon: Settings,
        color: "text-indigo-600",
        bgColor: "bg-indigo-50",
      },
      {
        title: "Listado Único",
        description: "Control central de documentos ISO 9001",
        route: "procesos/listado-unico",
        icon: List,
        color: "text-emerald-600",
        bgColor: "bg-emerald-50",
      },
      {
        title: "Perfiles de Cargo",
        description: "Gestión de perfiles y requisitos",
        route: "procesos/perfiles-cargo",
        icon: UserCircle,
        color: "text-purple-600",
        bgColor: "bg-purple-50",
      },
    ],
  },
  {
    id: "5",
    title: "Configuración",
    sidebarColor: "bg-slate-700",
    icon: Settings,
    cardIconColor: "text-slate-600",
    cardIconBg: "bg-slate-100",
    cardHoverBorder: "hover:border-slate-300 hover:shadow-slate-200",
    cardBarColor: "bg-slate-500",
    options: [
      {
        title: "Gestión de Usuarios",
        description: "Administración de cuentas y perfiles de acceso",
        route: "configuracion/usuarios",
        icon: Users,
        color: "text-indigo-600",
        bgColor: "bg-indigo-50",
      },
      {
        title: "Gestión de Cargos y Objetos",
        description: "Configuración de jerarquías, permisos y objetos",
        route: "configuracion/cargos",
        icon: Shield,
        color: "text-purple-600",
        bgColor: "bg-purple-50",
      },
      {
        title: "Macroprocesos",
        description: "Estructura organizacional de alto nivel",
        route: "procesos/mapa",
        icon: MapIcon,
        color: "text-emerald-600",
        bgColor: "bg-emerald-50",
      },
      {
        title: "Administración de Vacunas",
        description: "Configuración de perfiles biológicos y dosis requeridas",
        route: "configuracion/vacunas",
        icon: Syringe,
        color: "text-rose-600",
        bgColor: "bg-rose-50",
      },
      {
        title: "Gestión de Opciones",
        description: "Opciones de ARL, EPS, AFP, contratos y parámetros",
        route: "configuracion/cargos",
        icon: SlidersHorizontal,
        color: "text-amber-600",
        bgColor: "bg-amber-50",
      },
      {
        title: "Plantillas de Correo",
        description: "Plantillas predefinidas para notificaciones del SGC",
        route: "configuracion/usuarios",
        icon: Mail,
        color: "text-cyan-600",
        bgColor: "bg-cyan-50",
      },
    ],
  },
  {
    id: "8",
    title: "Contexto de la organización",
    sidebarColor: "bg-orange-500",
    icon: Building2,
    cardIconColor: "text-purple-600",
    cardIconBg: "bg-purple-50",
    cardHoverBorder: "hover:border-purple-300 hover:shadow-purple-100",
    cardBarColor: "bg-purple-500",
    options: [
      {
        title: "Análisis de Contexto",
        description: "Gestión y evaluación del contexto organizacional",
        route: "contexto/analisis",
        icon: FileSearch,
        color: "text-blue-600",
        bgColor: "bg-blue-50",
      },
      {
        title: "Partes Interesadas",
        description: "Administración de partes interesadas e impacto",
        route: "contexto/partes",
        icon: Users2,
        color: "text-green-600",
        bgColor: "bg-green-50",
      },
      {
        title: "Requisitos Legales",
        description: "Matriz de cumplimiento y normativas Res. 3100",
        route: "contexto/requisitos",
        icon: Scale,
        color: "text-purple-600",
        bgColor: "bg-purple-50",
      },
    ],
  },
  {
    id: "9",
    title: "Hojas de Vida",
    sidebarColor: "bg-teal-600",
    icon: Shield,
    cardIconColor: "text-purple-600",
    cardIconBg: "bg-purple-50",
    cardHoverBorder: "hover:border-purple-300 hover:shadow-purple-100",
    cardBarColor: "bg-purple-500",
    options: [
      {
        title: "NÓMINA",
        description: "Hojas de Vida de personal contratado por nómina",
        route: "hojasDeVida/nomina",
        icon: Users,
        color: "text-teal-600",
        bgColor: "bg-teal-50",
      },
      {
        title: "PROVEEDORES (OPS)",
        description: "Hojas de Vida de contratistas y prestación de servicios",
        route: "hojasDeVida/proveedores",
        icon: Briefcase,
        color: "text-indigo-600",
        bgColor: "bg-indigo-50",
      },
    ],
  },
  {
    id: "7",
    title: "Actas e Informes",
    sidebarColor: "bg-purple-500",
    icon: ClipboardList,
    cardIconColor: "text-emerald-600",
    cardIconBg: "bg-emerald-50",
    cardHoverBorder: "hover:border-emerald-300 hover:shadow-emerald-100",
    cardBarColor: "bg-emerald-500",
    options: [
      {
        title: "Gestión de Actas",
        description: "Administración y seguimiento de actas",
        route: "actas/gestion",
        icon: FileSignature,
        color: "text-blue-600",
        bgColor: "bg-blue-50",
      },
      {
        title: "Crear Acta",
        description: "Registro de nuevas actas de comité",
        route: "actas/crear",
        icon: FilePlus,
        color: "text-green-600",
        bgColor: "bg-green-50",
      },
      {
        title: "Plantillas Maestras",
        description: "Configuración de formatos base",
        route: "actas/gestion",
        icon: LayoutTemplate,
        color: "text-purple-600",
        bgColor: "bg-purple-50",
      },
      {
        title: "Informes",
        description: "Visualización de reportes y estadísticas",
        route: "actas/informes",
        icon: FileBarChart,
        color: "text-orange-600",
        bgColor: "bg-orange-50",
      },
    ],
  },
];

const ROUTE_BREADCRUMBS: Record<DemoRoute, string> = {
  dashboard: "",
  "procesos/listado-unico": "Procesos › Listado Único",
  "procesos/mapa": "Procesos › Mapa de Procesos",
  "procesos/tipos-documentos": "Procesos › Tipos de Documento",
  "procesos/perfiles-cargo": "Procesos › Perfiles de Cargo",
  "talentoHumano/hoja-de-vida": "Talento Humano › Hoja de Vida",
  "talentoHumano/semaforizacion": "Talento Humano › Semaforización",
  "talentoHumano/cursos": "Talento Humano › Cursos",
  "talentoHumano/incapacidades":
    "Talento Humano › Incapacidad, ausentismo y licencias",
  "talentoHumano/reportes": "Talento Humano › Reporte de Estados",
  "actas/gestion": "Actas e Informes › Gestión de Actas",
  "actas/crear": "Actas e Informes › Crear Acta",
  "actas/informes": "Actas e Informes › Informes",
  "contexto/analisis": "Contexto › Análisis del Contexto",
  "contexto/partes": "Contexto › Partes Interesadas",
  "contexto/requisitos": "Contexto › Matriz Requisitos Legales",
  "hojasDeVida/nomina": "Hojas de Vida › Nómina",
  "hojasDeVida/proveedores": "Hojas de Vida › Proveedores (OPS)",
  "configuracion/usuarios": "Configuración › Usuarios",
  "configuracion/cargos": "Configuración › Gestión de Cargos",
  "configuracion/vacunas": "Configuración › Administración de Vacunas",
};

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
  const [route, setRoute] = useState<DemoRoute>("dashboard");
  const [selectedModule, setSelectedModule] = useState<BoardModule | null>(null);
  const [showProfileInfo, setShowProfileInfo] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);

  const [documents, setDocuments] = useState<SgcDocument[]>(
    INITIAL_SGC_DOCUMENTS
  );
  const [statusFilter, setStatusFilter] = useState<"ALL" | DocumentStatus>(
    "ALL"
  );
  const [previewDoc, setPreviewDoc] = useState<SgcDocument | null>(null);
  const [showControlCambios, setShowControlCambios] = useState(false);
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
  const profileTimerRef = useRef<number | null>(null);

  const searchMatches = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return documents
      .filter(
        (doc) =>
          doc.title.toLowerCase().includes(q) ||
          doc.code.toLowerCase().includes(q) ||
          doc.type.toLowerCase().includes(q) ||
          doc.process.toLowerCase().includes(q)
      )
      .slice(0, 8);
  }, [documents, searchQuery]);

  const filteredDocuments = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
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
  }, [documents, searchQuery, statusFilter]);

  const filteredStaff = useMemo(() => {
    if (staffFilter === "ALL") return INITIAL_STAFF_COMPLIANCE;
    return INITIAL_STAFF_COMPLIANCE.filter((s) => s.status === staffFilter);
  }, [staffFilter]);

  const handleProfileHover = () => {
    if (profileTimerRef.current) window.clearTimeout(profileTimerRef.current);
    setShowProfileInfo(true);
    profileTimerRef.current = window.setTimeout(
      () => setShowProfileInfo(false),
      3000
    );
  };

  const navigateTo = (nextRoute: DemoRoute) => {
    setRoute(nextRoute);
    setSelectedModule(null);
    setSearchOpen(false);
  };

  const handleApproveDocument = (docId: string) => {
    setDocuments((prev) =>
      prev.map((doc) =>
        doc.id === docId
          ? { ...doc, status: "VIGENTE", updatedAt: "2026-12-05" }
          : doc
      )
    );
    setPreviewDoc((prev) =>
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
        "Documento registrado durante la sesión interactiva en Clinova SGC (IPS Demo).",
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
      summary: "Acta creada en la sesión interactiva de demostración.",
    };
    setActas((prev) => [created, ...prev]);
    setNewActaTitle("");
    setRoute("actas/gestion");
  };

  const canGoBack = route !== "dashboard";
  const pageTitle = ROUTE_BREADCRUMBS[route];

  return (
    <div
      className="min-h-screen w-full bg-gradient-to-br from-blue-50/70 via-sky-50/40 to-indigo-50/50 text-slate-800"
      style={{
        fontFamily:
          'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      }}
    >
      {/* EXACT CLINOVA NAVBAR (src/components/Navbar.jsx) */}
      <nav className="fixed top-0 left-0 z-50 flex h-20 w-full items-center justify-between border-b border-blue-200/90 bg-gradient-to-r from-blue-100/95 via-sky-100/90 to-indigo-100/95 px-5 shadow-[0_4px_22px_-4px_rgba(30,58,138,0.12)] backdrop-blur-xl transition-all duration-300 md:px-8">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => navigateTo("dashboard")}
            className="group flex cursor-pointer items-center gap-3 text-left"
          >
            <div className="relative flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#0E3A75] to-[#2563EB] text-white shadow-md shadow-blue-500/20 transition-transform duration-300 group-hover:scale-105">
              <span className="text-lg font-extrabold tracking-tight">C</span>
            </div>
            <div className="hidden flex-col md:flex">
              <span className="text-lg leading-none font-bold tracking-tight text-slate-800 transition-colors group-hover:text-blue-600">
                Clinova
              </span>
              <span className="mt-0.5 text-[10px] font-medium tracking-widest text-slate-400 uppercase">
                Gestión Documental
              </span>
            </div>
          </button>

          {canGoBack && (
            <>
              <div className="mx-1 h-8 w-px bg-slate-200" />
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => navigateTo("dashboard")}
                  title="Regresar"
                  className="group/back flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-100 px-3 py-1.5 text-sm font-medium text-slate-600 transition-all duration-200 hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
                >
                  <ChevronLeft className="h-4 w-4 transition-transform duration-200 group-hover/back:-translate-x-0.5" />
                  <span className="hidden sm:inline">Regresar</span>
                </button>
                {pageTitle && (
                  <span className="hidden items-center gap-1.5 text-sm text-slate-500 lg:flex">
                    <span className="text-slate-300">/</span>
                    <span className="max-w-[300px] truncate font-medium text-slate-700">
                      {pageTitle}
                    </span>
                  </span>
                )}
              </div>
            </>
          )}
        </div>

        <div className="flex items-center gap-2.5 md:gap-5">
          <span className="hidden items-center gap-1.5 rounded-full border border-blue-200 bg-white/80 px-3 py-1 text-[11px] font-semibold text-blue-700 sm:inline-flex">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            Modo Demo (IPS Ficticia)
          </span>

          <a
            href="https://clinova.clinicalhouse.co/"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1 rounded-lg border border-slate-200 bg-white/80 px-2.5 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:border-blue-300 hover:text-blue-700 lg:inline-flex"
          >
            <span>Producción</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            onClick={() => navigateTo("procesos/listado-unico")}
            title="Notificaciones SGC"
            className="group relative cursor-pointer rounded-full p-2.5 text-slate-500 transition-all duration-300 hover:bg-blue-50/80 hover:text-blue-600"
          >
            <Bell className="h-5 w-5 transition-transform duration-300 group-hover:rotate-12" />
            <span className="absolute top-2.5 right-2.5 h-2 w-2 animate-pulse rounded-full bg-red-500 ring-2 ring-white" />
          </button>

          <div className="hidden h-8 w-px bg-slate-200 sm:block" />

          <div className="flex items-center gap-3">
            <div
              className="group flex cursor-pointer items-center gap-2"
              onMouseEnter={handleProfileHover}
              onClick={() => setShowProfileInfo((v) => !v)}
            >
              <div className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-tr from-blue-500 to-blue-600 text-white shadow-lg shadow-blue-200 ring-2 ring-white transition-transform duration-300 group-hover:scale-105">
                <UserCircle className="h-6 w-6" />
              </div>
              <div
                className={`-ml-4 flex items-center overflow-hidden rounded-r-full py-1.5 pr-3 pl-3 transition-all duration-500 ease-out ${
                  showProfileInfo
                    ? "w-auto translate-x-0 opacity-100"
                    : "w-0 -translate-x-4 opacity-0"
                }`}
              >
                <div className="ml-2 flex min-w-max flex-col">
                  <p className="text-sm leading-none font-bold text-slate-800">
                    Auditor Demo
                  </p>
                  <p className="mt-0.5 text-[10px] font-semibold tracking-wider text-blue-600 uppercase">
                    Admin SGC
                  </p>
                </div>
              </div>
            </div>

            <Link
              href="/"
              title="Volver al Portafolio KEVIHXD"
              className="group inline-flex items-center gap-1.5 rounded-full p-2.5 text-slate-400 transition-all duration-300 hover:bg-red-50 hover:text-red-600"
            >
              <LogOut className="h-5 w-5 transition-transform duration-300 group-hover:-translate-x-0.5" />
            </Link>
          </div>
        </div>
      </nav>

      {/* AMBIENT BACKGROUND MATCHING Dashboard.jsx */}
      <div className="relative min-h-screen w-full overflow-x-hidden pt-20">
        <div
          aria-hidden="true"
          className="pointer-events-none fixed -top-40 -left-20 h-[550px] w-[550px] rounded-full bg-blue-300/25 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none fixed top-20 right-1/4 h-[450px] w-[450px] rounded-full bg-sky-300/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none fixed -right-20 -bottom-40 h-[650px] w-[650px] rounded-full bg-indigo-300/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 h-full w-full opacity-40"
          style={{
            backgroundImage:
              "radial-gradient(#93c5fd 1.2px, transparent 1.2px)",
            backgroundSize: "32px 32px",
          }}
        />

        {/* MAIN CONTENT AREA */}
        {route === "dashboard" ? (
          <div
            className={`relative z-10 mx-auto w-full max-w-[100vw] py-6 pr-4 pl-4 transition-all duration-500 md:py-8 lg:py-10 lg:pr-10 lg:pl-6 ${
              selectedModule ? "xl:pr-[440px]" : ""
            }`}
          >
            <div className="mb-10 flex w-full flex-col gap-8 lg:flex-row lg:gap-16">
              {/* LEFT COLUMN — EXACT BUSCADOR GLOBAL (DocumentSearchBar.jsx) */}
              <div className="w-full shrink-0 lg:sticky lg:top-28 lg:w-[320px] xl:w-[360px]">
                <div className="mb-3 px-1">
                  <h2 className="text-xs font-bold tracking-wider text-slate-400 uppercase">
                    Buscador Global
                  </h2>
                </div>

                <div className="relative z-40 w-full">
                  <div
                    className={`relative flex h-14 w-full items-center rounded-2xl bg-white transition-all duration-300 ${
                      searchOpen && searchQuery
                        ? "rounded-b-none border-b border-slate-100 shadow-lg"
                        : "border border-slate-200 shadow-sm hover:border-indigo-300 hover:shadow-md"
                    }`}
                  >
                    <div className="pl-5 text-slate-400">
                      <Search size={22} strokeWidth={1.5} />
                    </div>
                    <input
                      type="text"
                      value={searchQuery}
                      onFocus={() => setSearchOpen(true)}
                      onChange={(e) => {
                        setSearchQuery(e.target.value);
                        setSearchOpen(true);
                      }}
                      placeholder="Buscar documentos, formatos o códigos..."
                      className="h-full flex-1 bg-transparent px-3 text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none"
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => {
                          setSearchQuery("");
                          setSearchOpen(false);
                        }}
                        className="mr-3 cursor-pointer rounded-full p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    )}
                  </div>

                  {searchOpen && searchQuery && (
                    <div className="absolute right-0 left-0 z-50 overflow-hidden rounded-b-2xl border border-t-0 border-slate-200 bg-white shadow-xl">
                      {searchMatches.length === 0 ? (
                        <div className="p-4 text-center text-xs text-slate-400">
                          No se encontraron documentos para &ldquo;{searchQuery}
                          &rdquo;.
                        </div>
                      ) : (
                        <div className="divide-y divide-slate-100">
                          {searchMatches.map((doc) => (
                            <button
                              key={doc.id}
                              type="button"
                              onClick={() => {
                                setPreviewDoc(doc);
                                setShowControlCambios(false);
                                setSearchOpen(false);
                              }}
                              className="flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-3 text-left transition-colors hover:bg-blue-50/60"
                            >
                              <div className="flex min-w-0 items-center gap-3">
                                <div className="rounded-lg bg-blue-50 p-2 text-blue-600">
                                  <FileText className="h-4 w-4" />
                                </div>
                                <div className="min-w-0">
                                  <p className="truncate text-xs font-bold text-slate-800">
                                    {doc.title}
                                  </p>
                                  <p className="font-mono text-[11px] text-slate-400">
                                    {doc.code} · {doc.version} · {doc.type}
                                  </p>
                                </div>
                              </div>
                              <ArrowRight className="h-4 w-4 shrink-0 text-slate-300" />
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  <div className="mt-4 rounded-2xl border border-slate-200/80 bg-white/80 p-4 shadow-sm backdrop-blur-sm">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold tracking-wider text-slate-400 uppercase">
                        Acceso Rápido SGC
                      </span>
                      <button
                        type="button"
                        onClick={() => navigateTo("procesos/listado-unico")}
                        className="cursor-pointer text-[11px] font-semibold text-indigo-600 hover:underline"
                      >
                        Ver listado completo →
                      </button>
                    </div>
                    <div className="mt-3 space-y-2">
                      {documents.slice(0, 3).map((doc) => (
                        <button
                          key={doc.id}
                          type="button"
                          onClick={() => {
                            setPreviewDoc(doc);
                            setShowControlCambios(false);
                          }}
                          className="flex w-full cursor-pointer items-center justify-between gap-2 rounded-xl border border-slate-100 bg-slate-50/80 px-3 py-2 text-left transition-colors hover:border-blue-200 hover:bg-blue-50/40"
                        >
                          <div className="min-w-0">
                            <span className="font-mono text-[10px] font-bold text-blue-600">
                              {doc.code} · {doc.version}
                            </span>
                            <p className="truncate text-xs font-medium text-slate-700">
                              {doc.title}
                            </p>
                          </div>
                          <span
                            className={`shrink-0 rounded-full border px-2 py-0.5 text-[9.5px] font-semibold ${DOC_STATUS_STYLE[doc.status]}`}
                          >
                            {doc.status}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* RIGHT COLUMN — EXACT PANEL DE CONTROL & 6 MODULE CARDS (Dashboard.jsx) */}
              <div className="flex min-w-0 flex-1 flex-col items-center xl:items-start">
                <div className="mb-10 flex w-full max-w-[1200px] items-center justify-center gap-4 xl:justify-start">
                  <div className="rounded-xl border border-slate-200 bg-white p-3 text-indigo-600 shadow-sm">
                    <LayoutDashboard size={28} strokeWidth={1.5} />
                  </div>
                  <div>
                    <h1 className="text-3xl font-bold tracking-tight text-slate-800">
                      Panel de Control
                    </h1>
                    <p className="mt-1 font-medium text-slate-500">
                      ¡Hola,{" "}
                      <span className="text-indigo-600 capitalize">
                        Auditor Demo
                      </span>
                      ! Selecciona un módulo para comenzar.
                    </p>
                  </div>
                </div>

                <div className="flex w-full max-w-[850px] flex-wrap justify-center gap-6 xl:justify-start">
                  {BOARD_MODULES.map((card, index) => {
                    const Icon = card.icon;
                    const isSelected = selectedModule?.id === card.id;
                    return (
                      <motion.button
                        key={card.id}
                        type="button"
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          delay: index * 0.06,
                          type: "spring",
                          stiffness: 280,
                          damping: 24,
                        }}
                        whileHover={{ y: -4 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setSelectedModule(card)}
                        className={`group flex w-full shrink-0 cursor-pointer flex-col items-start rounded-2xl border bg-white p-6 text-left shadow-sm transition-all duration-300 hover:shadow-lg sm:w-[260px] ${
                          isSelected
                            ? "border-indigo-400 ring-2 ring-indigo-200"
                            : `border-slate-200 ${card.cardHoverBorder}`
                        }`}
                      >
                        <div
                          className={`mb-5 rounded-xl p-4 transition-transform duration-300 group-hover:scale-110 ${card.cardIconBg} ${card.cardIconColor}`}
                        >
                          <Icon size={32} strokeWidth={1.5} />
                        </div>

                        <h3 className="w-full truncate text-lg font-bold text-slate-800 transition-colors group-hover:text-slate-900">
                          {card.title}
                        </h3>
                        <p className="mt-1.5 text-sm font-medium text-slate-500">
                          Gestión y administración
                        </p>

                        <div className="mt-6 h-1 w-full overflow-hidden rounded-full bg-slate-100">
                          <div
                            className={`h-full transition-all duration-500 ${
                              isSelected
                                ? "w-full"
                                : "w-0 group-hover:w-full"
                            } ${card.cardBarColor}`}
                          />
                        </div>
                      </motion.button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* SUB-PAGES INSIDE CLINOVA */
          <div className="relative z-10 mx-auto max-w-6xl px-4 py-8 sm:px-6">
            {(route === "procesos/listado-unico" ||
              route === "procesos/tipos-documentos") && (
              <div className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                  <div>
                    <h2 className="text-xl font-bold text-slate-800">
                      Listado Único de Documentos — SGC
                    </h2>
                    <p className="mt-1 text-sm text-slate-500">
                      Control central de manuales, procedimientos, formatos e
                      instructivos ISO 9001.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    {(
                      [
                        "ALL",
                        "VIGENTE",
                        "EN REVISIÓN",
                        "POR ACTUALIZAR",
                      ] as const
                    ).map((st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => setStatusFilter(st)}
                        className={`cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                          statusFilter === st
                            ? "border-blue-600 bg-blue-600 text-white"
                            : "border-slate-200 bg-slate-50 text-slate-600 hover:border-blue-300"
                        }`}
                      >
                        {st === "ALL" ? "Todos" : st}
                      </button>
                    ))}
                    <button
                      type="button"
                      onClick={() => setShowNewDocModal(true)}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 py-1.5 text-xs font-semibold text-white shadow-sm hover:bg-indigo-700"
                    >
                      <Plus className="h-4 w-4" />
                      <span>Crear Documento</span>
                    </button>
                  </div>
                </div>

                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                      <thead className="border-b border-slate-200 bg-slate-50 text-xs text-slate-500 uppercase">
                        <tr>
                          <th className="px-5 py-3.5">Código</th>
                          <th className="px-5 py-3.5">Documento</th>
                          <th className="px-5 py-3.5">Proceso</th>
                          <th className="px-5 py-3.5">Versión</th>
                          <th className="px-5 py-3.5">Estado</th>
                          <th className="px-5 py-3.5 text-right">Acciones</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {filteredDocuments.map((doc) => (
                          <tr
                            key={doc.id}
                            className="transition-colors hover:bg-blue-50/40"
                          >
                            <td className="px-5 py-3.5 font-mono text-xs font-bold text-blue-700">
                              {doc.code}
                            </td>
                            <td className="px-5 py-3.5">
                              <p className="font-semibold text-slate-800">
                                {doc.title}
                              </p>
                              <p className="text-xs text-slate-500">
                                {doc.type} · {doc.owner}
                              </p>
                            </td>
                            <td className="px-5 py-3.5 text-xs text-slate-600">
                              {doc.process}
                            </td>
                            <td className="px-5 py-3.5 font-mono text-xs font-semibold text-slate-700">
                              {doc.version}
                            </td>
                            <td className="px-5 py-3.5">
                              <span
                                className={`inline-flex rounded-full border px-2.5 py-0.5 text-xs font-semibold ${DOC_STATUS_STYLE[doc.status]}`}
                              >
                                {doc.status}
                              </span>
                            </td>
                            <td className="px-5 py-3.5 text-right">
                              <button
                                type="button"
                                onClick={() => {
                                  setPreviewDoc(doc);
                                  setShowControlCambios(false);
                                }}
                                className="cursor-pointer rounded-lg border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700 hover:bg-blue-100"
                              >
                                Ver / Revisar
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {(route === "talentoHumano/semaforizacion" ||
              route === "talentoHumano/hoja-de-vida" ||
              route === "talentoHumano/cursos" ||
              route === "talentoHumano/incapacidades" ||
              route === "talentoHumano/reportes" ||
              route === "hojasDeVida/nomina" ||
              route === "hojasDeVida/proveedores" ||
              route === "configuracion/usuarios" ||
              route === "configuracion/cargos" ||
              route === "configuracion/vacunas" ||
              route === "procesos/perfiles-cargo") && (
              <div className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                  <div>
                    <h2 className="text-xl font-bold text-slate-800">
                      {pageTitle}
                    </h2>
                    <p className="mt-1 text-sm text-slate-500">
                      Control de cumplimiento documental, cursos BLS, RETHUS y
                      vacunación (personal ficticio de demostración).
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {(["ALL", "VERDE", "AMARILLO", "ROJO"] as const).map(
                      (st) => (
                        <button
                          key={st}
                          type="button"
                          onClick={() => setStaffFilter(st)}
                          className={`cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-semibold ${
                            staffFilter === st
                              ? "border-blue-600 bg-blue-600 text-white"
                              : "border-slate-200 bg-slate-50 text-slate-600 hover:border-blue-300"
                          }`}
                        >
                          {st === "ALL" ? "Todos" : `Semáforo ${st}`}
                        </button>
                      )
                    )}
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
                        className="flex cursor-pointer flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-sm transition-all hover:border-blue-300 hover:shadow-md"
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
                              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[10px] font-bold ${style.pill}`}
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
                              <span className="text-slate-500">
                                Vacunación:
                              </span>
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
              </div>
            )}

            {(route === "procesos/mapa" ||
              route === "contexto/analisis" ||
              route === "contexto/partes" ||
              route === "contexto/requisitos") && (
              <div className="space-y-5">
                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                  <h2 className="text-xl font-bold text-slate-800">
                    {pageTitle}
                  </h2>
                  <p className="mt-1 text-sm text-slate-500">
                    Arquitectura de macroprocesos ISO 9001 y trazabilidad de
                    documentos por nivel organizacional.
                  </p>
                </div>

                {(["ESTRATÉGICO", "MISIONAL", "APOYO"] as const).map((tier) => (
                  <div
                    key={tier}
                    className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
                  >
                    <span className="inline-flex rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold tracking-wider text-indigo-700 uppercase">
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
                              <span className="block text-xl font-bold text-indigo-700">
                                {proc.docCount}
                              </span>
                              <span className="text-[10px] font-semibold text-slate-500 uppercase">
                                Documentos
                              </span>
                            </div>
                          </div>
                        )
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {(route === "actas/gestion" ||
              route === "actas/crear" ||
              route === "actas/informes") && (
              <div className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                  <div>
                    <h2 className="text-xl font-bold text-slate-800">
                      Gestión de Actas e Informes
                    </h2>
                    <p className="mt-1 text-sm text-slate-500">
                      Registra actas de comité y haz seguimiento a compromisos y
                      firmas digitales.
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
                      className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs focus:border-emerald-500 focus:bg-white focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="inline-flex cursor-pointer items-center gap-1 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
                    >
                      <Plus className="h-4 w-4" />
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
                          <p className="mt-1 text-sm text-slate-600">
                            {acta.summary}
                          </p>
                        </div>
                        <span
                          className={`rounded-full border px-3 py-0.5 text-xs font-semibold ${
                            acta.status === "APROBADA"
                              ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                              : "border-amber-200 bg-amber-50 text-amber-700"
                          }`}
                        >
                          {acta.status}
                        </span>
                      </div>
                      <p className="mt-3 text-xs text-slate-500">
                        {acta.committee} · {acta.attendees} asistentes
                        registrados
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* EXACT CLINOVA RIGHT SLIDE-OVER SIDEBAR (OptionSidebar.jsx) */}
      <AnimatePresence>
        {selectedModule && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedModule(null)}
              className="fixed inset-0 z-[100] bg-slate-900/30 xl:bg-transparent"
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 z-[101] flex h-screen w-full flex-col border-l border-slate-100 bg-white shadow-2xl sm:w-[420px]"
            >
              <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50/70 p-6">
                <div className="flex items-center gap-3">
                  <div
                    className={`rounded-lg p-2 text-white shadow-sm ${selectedModule.sidebarColor}`}
                  >
                    <selectedModule.icon size={20} />
                  </div>
                  <h2 className="text-xl font-bold text-slate-800">
                    {selectedModule.title}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedModule(null)}
                  className="cursor-pointer rounded-full p-2 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto bg-slate-50/50 p-6">
                <div className="flex w-full flex-col gap-3">
                  {selectedModule.options.map((opt) => {
                    const OptIcon = opt.icon;
                    return (
                      <button
                        key={opt.title}
                        type="button"
                        onClick={() => navigateTo(opt.route)}
                        className="group flex w-full cursor-pointer items-center rounded-xl border border-slate-200 bg-white p-4 text-left transition-all hover:border-indigo-300 hover:shadow-md"
                      >
                        <div
                          className={`mr-4 rounded-lg p-3 transition-transform group-hover:scale-110 ${opt.bgColor} ${opt.color}`}
                        >
                          <OptIcon size={22} strokeWidth={2} />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-sm font-bold text-slate-800 transition-colors group-hover:text-indigo-600">
                            {opt.title}
                          </h3>
                          <p className="mt-0.5 text-xs text-slate-500">
                            {opt.description}
                          </p>
                        </div>
                        <ChevronRight
                          size={18}
                          className="text-slate-400 transition-colors group-hover:text-indigo-600"
                        />
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-slate-100 bg-white px-5 py-3 text-xs text-slate-400">
                <span>Clinova SGC · Demo</span>
                <Link
                  href="/"
                  className="inline-flex items-center gap-1 font-semibold text-blue-600 hover:underline"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>Portafolio</span>
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* DOCUMENT PREVIEW & CONTROL DE CAMBIOS MODAL */}
      {previewDoc && (
        <div
          className="fixed inset-0 z-[110] flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm"
          onClick={() => setPreviewDoc(null)}
        >
          <div
            className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="font-mono text-xs font-bold text-blue-700">
                  {previewDoc.code} · {previewDoc.version}
                </span>
                <h3 className="mt-1 text-lg font-bold text-slate-800">
                  {previewDoc.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setPreviewDoc(null)}
                className="cursor-pointer rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 space-y-2 rounded-xl bg-slate-50 p-4 text-xs text-slate-600">
              <p>
                <strong>Proceso:</strong> {previewDoc.process}
              </p>
              <p>
                <strong>Elabora / Responsable:</strong> {previewDoc.owner}
              </p>
              <p>
                <strong>Fecha de actualización:</strong> {previewDoc.updatedAt}
              </p>
              <p className="pt-1 leading-relaxed text-slate-700">
                {previewDoc.summary}
              </p>
            </div>

            <div className="mt-3">
              <button
                type="button"
                onClick={() => setShowControlCambios((v) => !v)}
                className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-indigo-600 hover:underline"
              >
                <History className="h-3.5 w-3.5" />
                <span>
                  {showControlCambios
                    ? "Ocultar Control de Cambios"
                    : "Ver Control de Cambios"}
                </span>
              </button>

              {showControlCambios && (
                <div className="mt-2 rounded-xl border border-slate-200 bg-white p-3 text-xs">
                  <div className="flex justify-between font-mono text-[11px] font-bold text-slate-700">
                    <span>Versión {previewDoc.version}</span>
                    <span>{previewDoc.updatedAt}</span>
                  </div>
                  <p className="mt-1 text-slate-500">
                    Actualización controlada y aprobada en el Sistema de Gestión
                    de Calidad (SGC Demo).
                  </p>
                </div>
              )}
            </div>

            <div className="mt-5 flex items-center justify-between gap-3">
              <span
                className={`rounded-full border px-3 py-1 text-xs font-semibold ${DOC_STATUS_STYLE[previewDoc.status]}`}
              >
                {previewDoc.status}
              </span>

              {previewDoc.status !== "VIGENTE" ? (
                <button
                  type="button"
                  onClick={() => handleApproveDocument(previewDoc.id)}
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

      {/* NEW DOCUMENT MODAL */}
      {showNewDocModal && (
        <div
          className="fixed inset-0 z-[110] flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm"
          onClick={() => setShowNewDocModal(false)}
        >
          <form
            onSubmit={handleCreateDocument}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-800">
                Crear Nuevo Documento SGC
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
                    <option value="Gestión de Calidad">
                      Gestión de Calidad
                    </option>
                    <option value="Atención Asistencial">
                      Atención Asistencial
                    </option>
                    <option value="Talento Humano">Talento Humano</option>
                    <option value="Habilitación y Auditoría">
                      Habilitación
                    </option>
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
                className="cursor-pointer rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-700"
              >
                Guardar Documento
              </button>
            </div>
          </form>
        </div>
      )}

      {/* STAFF DETAIL MODAL */}
      {selectedStaff && (
        <div
          className="fixed inset-0 z-[110] flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm"
          onClick={() => setSelectedStaff(null)}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl"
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

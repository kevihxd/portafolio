export type DocumentStatus = "VIGENTE" | "EN REVISIÓN" | "POR ACTUALIZAR";
export type TrafficLight = "VERDE" | "AMARILLO" | "ROJO";

export interface SgcDocument {
  id: string;
  code: string;
  title: string;
  type: "Manual" | "Procedimiento" | "Formato" | "Instructivo";
  process: string;
  version: string;
  status: DocumentStatus;
  updatedAt: string;
  owner: string;
  summary: string;
}

export interface StaffCompliance {
  id: string;
  name: string;
  role: string;
  department: string;
  status: TrafficLight;
  compliancePct: number;
  rethus: "Vigente" | "Por vencer" | "Pendiente";
  blsCourse: "Vigente" | "Por vencer" | "Vencido";
  vaccines: "Completo" | "Refuerzo pendiente";
  nextExpiry: string;
}

export interface ActaRecord {
  id: string;
  code: string;
  title: string;
  committee: string;
  date: string;
  status: "APROBADA" | "EN FIRMA";
  attendees: number;
  summary: string;
}

export interface ProcessNode {
  id: string;
  code: string;
  name: string;
  tier: "ESTRATÉGICO" | "MISIONAL" | "APOYO";
  docCount: number;
  owner: string;
}

export const INITIAL_SGC_DOCUMENTS: SgcDocument[] = [
  {
    id: "doc-1",
    code: "SGC-MN-001",
    title: "Manual del Sistema de Gestión de Calidad ISO 9001",
    type: "Manual",
    process: "Gestión de Calidad",
    version: "V-3.0",
    status: "VIGENTE",
    updatedAt: "2026-10-14",
    owner: "Coordinación SGC",
    summary:
      "Lineamientos institucionales del alcance ISO 9001:2015, política de calidad, mapa de procesos y control de riesgos clínicos.",
  },
  {
    id: "doc-2",
    code: "SGC-PR-014",
    title: "Procedimiento de Seguridad del Paciente y Eventos Adversos",
    type: "Procedimiento",
    process: "Atención Asistencial",
    version: "V-2.4",
    status: "VIGENTE",
    updatedAt: "2026-11-02",
    owner: "Comité Seguridad del Paciente",
    summary:
      "Protocolo de identificación, reporte oportuno, análisis de causa raíz (Protocolo de Londres) y planes de barrera segura.",
  },
  {
    id: "doc-3",
    code: "SGC-FT-032",
    title: "Formato de Consentimiento Informado Procedimientos Ambulatorios",
    type: "Formato",
    process: "Consulta Externa",
    version: "V-4.1",
    status: "EN REVISIÓN",
    updatedAt: "2026-11-28",
    owner: "Dirección Médica",
    summary:
      "Plantilla estandarizada para autorización informada de procedimientos ambulatorios y registro en historia clínica.",
  },
  {
    id: "doc-4",
    code: "SGC-PR-021",
    title: "Protocolo de Bioseguridad, Limpieza y Esterilización",
    type: "Procedimiento",
    process: "Gestión Clínica",
    version: "V-3.2",
    status: "VIGENTE",
    updatedAt: "2026-09-19",
    owner: "Comité de Infecciones",
    summary:
      "Normas de segregación de residuos hospitalarios, ciclos de autoclave, trazabilidad biológica y uso de EPP.",
  },
  {
    id: "doc-5",
    code: "SGC-IN-008",
    title: "Instructivo de Semaforización y Control de Hojas de Vida TH",
    type: "Instructivo",
    process: "Talento Humano",
    version: "V-1.8",
    status: "VIGENTE",
    updatedAt: "2026-10-30",
    owner: "Dirección Talento Humano",
    summary:
      "Criterios de alerta verde, amarilla y roja para vencimientos de cursos BLS/ACLS, esquemas de vacunación y pólizas.",
  },
  {
    id: "doc-6",
    code: "SGC-FT-045",
    title: "Lista de Chequeo Habilitación Resolución 3100",
    type: "Formato",
    process: "Habilitación y Auditoría",
    version: "V-2.0",
    status: "POR ACTUALIZAR",
    updatedAt: "2026-06-11",
    owner: "Auditoría Interna",
    summary:
      "Instrumento de autoevaluación de estándares de infraestructura, dotación biomédica, medicamentos y talento humano.",
  },
];

export const INITIAL_STAFF_COMPLIANCE: StaffCompliance[] = [
  {
    id: "th-1",
    name: "Dra. Valentina Ríos Morales",
    role: "Médica General",
    department: "Consulta Externa",
    status: "VERDE",
    compliancePct: 100,
    rethus: "Vigente",
    blsCourse: "Vigente",
    vaccines: "Completo",
    nextExpiry: "2027-08-15",
  },
  {
    id: "th-2",
    name: "Enf. Mateo Cárdenas Silva",
    role: "Enfermero Jefe",
    department: "Procedimientos",
    status: "VERDE",
    compliancePct: 100,
    rethus: "Vigente",
    blsCourse: "Vigente",
    vaccines: "Completo",
    nextExpiry: "2027-04-20",
  },
  {
    id: "th-3",
    name: "Aux. Sofía Benítez Paredes",
    role: "Auxiliar de Enfermería",
    department: "Toma de Muestras",
    status: "AMARILLO",
    compliancePct: 84,
    rethus: "Vigente",
    blsCourse: "Por vencer",
    vaccines: "Completo",
    nextExpiry: "2026-12-28",
  },
  {
    id: "th-4",
    name: "Bact. Julián Mendoza Ortiz",
    role: "Bacteriólogo Clínico",
    department: "Laboratorio",
    status: "VERDE",
    compliancePct: 96,
    rethus: "Vigente",
    blsCourse: "Vigente",
    vaccines: "Completo",
    nextExpiry: "2027-06-10",
  },
  {
    id: "th-5",
    name: "Med. Andrés Salgado León",
    role: "Médico Especialista",
    department: "Atención Prioritaria",
    status: "ROJO",
    compliancePct: 68,
    rethus: "Vigente",
    blsCourse: "Vencido",
    vaccines: "Refuerzo pendiente",
    nextExpiry: "2026-11-15",
  },
  {
    id: "th-6",
    name: "Ing. Camila Torres Navarro",
    role: "Coordinadora de Calidad",
    department: "Gestión Documental SGC",
    status: "VERDE",
    compliancePct: 100,
    rethus: "Vigente",
    blsCourse: "Vigente",
    vaccines: "Completo",
    nextExpiry: "2027-11-01",
  },
];

export const INITIAL_ACTAS: ActaRecord[] = [
  {
    id: "act-1",
    code: "ACT-2026-041",
    title: "Comité de Calidad y Revisión por la Dirección Q4",
    committee: "Comité de Calidad",
    date: "2026-11-26",
    status: "APROBADA",
    attendees: 9,
    summary:
      "Evaluación de indicadores de oportunidad, cierre del 94% de acciones preventivas y aprobación del plan de auditoría 2027.",
  },
  {
    id: "act-2",
    code: "ACT-2026-039",
    title: "Comité de Seguridad del Paciente y Farmacovigilancia",
    committee: "Seguridad del Paciente",
    date: "2026-11-18",
    status: "APROBADA",
    attendees: 7,
    summary:
      "Socialización de adherencia a lavado de manos (97.2%) y actualización de lista de chequeo de doble verificación.",
  },
  {
    id: "act-3",
    code: "ACT-2026-042",
    title: "Seguimiento Semaforización Talento Humano y Capacitaciones",
    committee: "Talento Humano",
    date: "2026-12-03",
    status: "EN FIRMA",
    attendees: 5,
    summary:
      "Programación de jornadas de recertificación BLS para personal con alerta amarilla y roja antes de cierre de trimestre.",
  },
];

export const PROCESS_MAP_NODES: ProcessNode[] = [
  {
    id: "p1",
    code: "DE-01",
    name: "Direccionamiento Estratégico",
    tier: "ESTRATÉGICO",
    docCount: 14,
    owner: "Gerencia General",
  },
  {
    id: "p2",
    code: "GC-02",
    name: "Gestión de Calidad y Habilitación",
    tier: "ESTRATÉGICO",
    docCount: 28,
    owner: "Coordinación SGC",
  },
  {
    id: "p3",
    code: "CE-03",
    name: "Consulta Externa y Promoción",
    tier: "MISIONAL",
    docCount: 36,
    owner: "Dirección Médica",
  },
  {
    id: "p4",
    code: "LC-04",
    name: "Laboratorio Clínico y Diagnóstico",
    tier: "MISIONAL",
    docCount: 24,
    owner: "Jefatura Laboratorio",
  },
  {
    id: "p5",
    code: "TH-05",
    name: "Gestión del Talento Humano",
    tier: "APOYO",
    docCount: 31,
    owner: "Dirección TH",
  },
  {
    id: "p6",
    code: "TI-06",
    name: "Tecnología, Sistemas y Soporte",
    tier: "APOYO",
    docCount: 19,
    owner: "Coordinación IT",
  },
];

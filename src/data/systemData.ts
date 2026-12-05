export type HudTabId =
  | "beginning"
  | "logs"
  | "achievements"
  | "creations"
  | "stack";

export type VisualIntensity = "high" | "balanced" | "minimal";

export type AchievementRarity = "LEGENDARIO" | "ÉPICO" | "RARO";

export interface HudTabItem {
  id: HudTabId;
  label: string;
  subtitle: string;
  hotkey: string;
}

export interface LogEntry {
  id: string;
  code: string;
  title: string;
  date: string;
  classification: string;
  systemUpdate: string;
  technicalChallenges: string;
  nextSteps: string;
  outcome: string;
  metrics: { label: string; value: string }[];
  tags: string[];
}

export interface AchievementItem {
  id: string;
  title: string;
  rarity: AchievementRarity;
  status: "DESBLOQUEADO" | "EN PROGRESO";
  progressPct: number;
  date: string;
  xpReward: string;
  description: string;
  sector: string;
}

export interface CreationProject {
  id: string;
  code: string;
  title: string;
  category: string;
  status: string;
  year: string;
  summary: string;
  architectureNote: string;
  technologies: string[];
  liveUrl: string;
  displayUrl: string;
  liveLabel: string;
  previewImage?: string;
  supportsLiveIframe?: boolean;
  blueprintVariant: "qms" | "erp" | "tms" | "proptech" | "lms";
  telemetry: { label: string; value: string }[];
}

export interface StackItem {
  name: string;
  tier: "BASE" | "PROD" | "LAB";
  level: number;
}

export interface StackQuadrant {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  items: StackItem[];
}

export const OPERATOR_PROFILE = {
  handle: "KEVIHXD",
  serialId: "KEVIHXD // ID 0x2026-DEV",
  name: "KEVIN DUVAN MORENO SERRANO",
  occupation: "DEV FULL-STACK · ING. SOFTWARE EN FORMACIÓN",
  corporation: "CLINOVA / DOGOCELL LABS",
  availabilityLabel: "DISPONIBLE PARA ARQUITECTURA & DEV",
  socialLabel: "ABRIR CONEXIÓN",
  email: "kevihxd@gmail.com",
  githubUrl: "https://github.com/kevihxd",
  nodeLocation: "NODO: CÚCUTA, COLOMBIA",
  level: 48,
  commitsXp: "+ 14,250 COMMITS & XP",
  motto:
    "CÓDIGO LIMPIO, ARQUITECTURA MODULAR, CERO RUIDO. DESDE MICROSOLDADURA EN SILICIO HASTA SISTEMAS DISTRIBUIDOS EN LA NUBE.",
} as const;

export const ACTIVE_QUEST = {
  line: "ECOSISTEMA IA TRADING Y FULL-STACK",
  name: "COPILOTO MULTIMODAL DE TRADING EN TIEMPO REAL",
  goal: "ORQUESTAR FASTAPI, LANGGRAPH, TIMESCALEDB Y NEXT.JS 15 PARA ANÁLISIS DE MERCADO EN BAJA LATENCIA.",
  progressPct: 84,
  rewards: [
    { label: "+500 XP", accent: "emerald" as const },
    { label: "INSIGNIA-ARQ", accent: "amber" as const },
  ],
} as const;

export const HUD_TABS: HudTabItem[] = [
  {
    id: "beginning",
    label: "INICIO",
    subtitle: "Resumen del Operador",
    hotkey: "01",
  },
  {
    id: "logs",
    label: "BITÁCORAS",
    subtitle: "Infraestructura y Dev",
    hotkey: "02",
  },
  {
    id: "achievements",
    label: "LOGROS",
    subtitle: "Hitos Desplegados",
    hotkey: "03",
  },
  {
    id: "creations",
    label: "PROYECTOS",
    subtitle: "Software en Producción",
    hotkey: "04",
  },
  {
    id: "stack",
    label: "ARSENAL",
    subtitle: "Lenguajes y Hardware",
    hotkey: "05",
  },
];

export const CORE_TELEMETRY_NODES = [
  { label: "JAVA 21", metric: "SPRING 3 / JWT", angle: 0 },
  { label: "PYTHON 3.12", metric: "FASTAPI / LANGGRAPH", angle: 60 },
  { label: "REACT", metric: "ARQUITECTURA UI", angle: 120 },
  { label: "NEXT.JS 15", metric: "APP ROUTER / SSR", angle: 180 },
  { label: "MIKROTIK", metric: "ROUTEROS 7.14.1", angle: 240 },
  { label: "EMBEBIDOS", metric: "ESP32 / IGBT / LAB", angle: 300 },
] as const;

export const CORE_TELEMETRY_RIBBON =
  "JAVA 21 // PYTHON 3.12 // REACT // NEXT.JS 15 // MIKROTIK // EMBEBIDOS";

export const DEV_LOGS: LogEntry[] = [
  {
    id: "multi-wan-failover",
    code: "LOG-01 // RED-HA",
    title: "REGISTRO: FAILOVER RECURSIVO MULTI-WAN",
    date: "2026.12.01",
    classification: "INFRAESTRUCTURA DE RED",
    systemUpdate:
      "Integración de triple enlace WAN (Claro Fibra, Tigo Empresarial y Starlink Satelital) sobre MikroTik RouterOS 7.14.1 utilizando enrutamiento recursivo con verificación de hosts externos independientes y aislamiento de tablas de ruteo.",
    technicalChallenges:
      "Evitar falsos positivos por pérdida intermitente de paquetes en enlace satelital, prevenir flapping de rutas activas y garantizar conmutación transparente sin reinicio prolongado de sesiones VoIP y VPN corporativas.",
    nextSteps:
      "Automatizar telemetría de latencia y jitter hacia tablero Prometheus/Grafana en VPS Linux y añadir alertas en tiempo real ante conmutación de WAN primaria.",
    outcome:
      "Alta disponibilidad verificada en producción con failover automático menor a 3 segundos, continuidad operativa ininterrumpida y balanceo determinístico por políticas de tráfico.",
    metrics: [
      { label: "FAILOVER", value: "< 3.0s" },
      { label: "ROUTEROS", value: "v7.14.1" },
      { label: "ENLACES WAN", value: "3 ACTIVOS" },
    ],
    tags: ["MIKROTIK", "ROUTEROS 7", "CLARO", "TIGO", "STARLINK"],
  },
  {
    id: "ai-trading-copilot",
    code: "LOG-02 // IA-QUANT",
    title: "REGISTRO: ARQUITECTURA IA TRADING COPILOT",
    date: "2026.10.18",
    classification: "SISTEMA DE IA MULTIMODAL",
    systemUpdate:
      "Diseño e implementación de orquestador multi-agente en Python 3.12 con FastAPI y LangGraph integrando visión de gráficos en tiempo real, cálculo cuantitativo multitemporal y memoria episódica sobre TimescaleDB + pgvector.",
    technicalChallenges:
      "Sincronizar snapshots OHLCV de baja latencia con captura base64 de canvas financiero y transmitir razonamiento progresivo de 4 agentes mediante Server-Sent Events (SSE) sin bloquear el loop asíncrono.",
    nextSteps:
      "Ampliar el pipeline de evaluación retrospectiva (backtesting automatizado) sobre registros históricos y reforzar el motor de reglas explícitas del operador.",
    outcome:
      "Arquitectura modular tipada de extremo a extremo capaz de emitir planes de ejecución con gestión de riesgo cuantitativa, invalidación estructural y recuperación semántica Vector(768).",
    metrics: [
      { label: "AGENTES", value: "4 NODOS" },
      { label: "VECTOR", value: "PGVECTOR 768" },
      { label: "STREAM", value: "SSE VIVO" },
    ],
    tags: ["PYTHON 3.12", "FASTAPI", "LANGGRAPH", "TIMESCALEDB", "PGVECTOR"],
  },
  {
    id: "power-electronics-embedded",
    code: "LOG-03 // HW-LAB",
    title: "REGISTRO: ELECTRÓNICA DE POTENCIA Y EMBEBIDOS",
    date: "2026.07.14",
    classification: "LABORATORIO DE HARDWARE",
    systemUpdate:
      "Diseño, simulación y ensamblaje en banco de laboratorio de drivers IGBT conmutados a 20 kHz, temporizadores industriales DC 125V y fuentes de poder variables de precisión basadas en topología ATX modificada.",
    technicalChallenges:
      "Controlar picos inductivos en conmutación rápida, garantizar aislamiento galvánico en etapa de disparo de compuerta y estabilizar regulación de corriente bajo cargas variables con verificación en osciloscopio.",
    nextSteps:
      "Integrar telemetría digital de voltaje, corriente y temperatura vía ESP32 con interfaz serial/WebSocket para monitoreo remoto de pruebas de estrés térmico.",
    outcome:
      "Prototipos funcionales validados en osciloscopio con señal limpia de compuerta a 20 kHz, protección contra sobrecorriente y confiabilidad sostenida en pruebas continuas de laboratorio.",
    metrics: [
      { label: "CONMUTACIÓN", value: "20 kHz" },
      { label: "ETAPA DC", value: "125V DC" },
      { label: "PRUEBA", value: "OSCILOSCOPIO" },
    ],
    tags: ["IGBT 20KHZ", "DC 125V", "FUENTE ATX", "ESP32", "MICROSOLDADURA"],
  },
  {
    id: "automated-enterprise-tooling",
    code: "LOG-04 // DEVOPS-AUTO",
    title: "REGISTRO: AUTOMATIZACIÓN EMPRESARIAL Y CI/CD",
    date: "2026.04.10",
    classification: "AUTOMATIZACIÓN Y DEVOPS",
    systemUpdate:
      "Construcción de pipelines de despliegue automatizado y utilidades corporativas combinando PowerShell, Google Apps Script y flujos CI/CD sobre servidores Linux VPS en producción.",
    technicalChallenges:
      "Estandarizar aprovisionamiento entre estaciones Windows corporativas y contenedores Ubuntu VPS manteniendo trazabilidad de auditoría, respaldos incrementales y cero tiempo de inactividad.",
    nextSteps:
      "Unificar reportes de salud de infraestructura y rotación de secretos en un único panel de control centralizado con verificación automática post-despliegue.",
    outcome:
      "Reducción drástica de tareas manuales repetitivas, despliegues reproducibles con un comando y sincronización automática de reportes administrativos y operativos.",
    metrics: [
      { label: "DESPLIEGUE", value: "AUTOMÁTICO" },
      { label: "ENTORNO", value: "LINUX VPS" },
      { label: "STACK", value: "PS1 / GAS / CI" },
    ],
    tags: ["POWERSHELL", "GOOGLE APPS SCRIPT", "CI/CD", "UBUNTU VPS", "DOCKER"],
  },
];

export const ACHIEVEMENTS_SUMMARY = {
  unlocked: 18,
  total: 22,
  completionRate: Math.round((18 / 22) * 100),
} as const;

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: "clinova-enterprise",
    title: "DESPLIEGUE EMPRESARIAL CLINOVA",
    rarity: "LEGENDARIO",
    status: "DESBLOQUEADO",
    progressPct: 100,
    date: "2026.09",
    xpReward: "+1,200 XP",
    sector: "ARQUITECTURA EMPRESARIAL",
    description:
      "Sistema institucional de gestión documental y calidad en Java 21, Spring Boot 3, Spring Security JWT y React desplegado en entorno productivo.",
  },
  {
    id: "triple-wan-failover",
    title: "FAILOVER TRIPLE-WAN CON STARLINK",
    rarity: "ÉPICO",
    status: "DESBLOQUEADO",
    progressPct: 100,
    date: "2026.12",
    xpReward: "+850 XP",
    sector: "INGENIERÍA DE REDES",
    description:
      "Alta disponibilidad de red empresarial combinando fibra óptica y enlace satelital con conmutación recursiva en RouterOS 7.14.1.",
  },
  {
    id: "fullstack-hardware-instructor",
    title: "DOCENTE FULL-STACK Y HARDWARE",
    rarity: "ÉPICO",
    status: "DESBLOQUEADO",
    progressPct: 100,
    date: "2025.11",
    xpReward: "+800 XP",
    sector: "FORMACIÓN TÉCNICA",
    description:
      "Formación técnica práctica en programación (Python, POO, Arduino) y microsoldadura/diagnóstico electrónico a nivel de componente.",
  },
  {
    id: "software-engineering-degree",
    title: "INGENIERÍA DE SOFTWARE",
    rarity: "RARO",
    status: "EN PROGRESO",
    progressPct: 82,
    date: "ACTIVO // 2026",
    xpReward: "+1,000 XP",
    sector: "FORMACIÓN ACADÉMICA",
    description:
      "Ingeniería de Software en Corporación Universitaria Tecnológica del Oriente — formación formal orientada a arquitectura y sistemas escalables.",
  },
];

export const CREATIONS: CreationProject[] = [
  {
    id: "clinova-qms",
    code: "PRJ-01 // SGC ISO 9001",
    title: "CLINOVA QMS",
    category: "SISTEMA INTEGRAL DE GESTIÓN Y CALIDAD",
    status: "DEMO EN VIVO",
    year: "2026",
    summary:
      "Sistema institucional de Gestión Documental SGC, Talento Humano y Semaforización de cumplimiento ISO 9001. Incluye demo interactiva anonimizada y enlace al portal en producción.",
    architectureNote:
      "API REST en Java 21 + Spring Boot 3 asegurada con Spring Security JWT, persistencia PostgreSQL y frontend React con control de versiones ISO 9001.",
    technologies: [
      "Java 21",
      "Spring Boot 3",
      "Spring Security",
      "React",
      "PostgreSQL",
    ],
    liveUrl: "/demo/clinova",
    displayUrl: "clinova-sgc // demo interactiva",
    liveLabel: "PROBAR DEMO",
    previewImage: "/previews/clinova.png",
    supportsLiveIframe: true,
    blueprintVariant: "qms",
    telemetry: [
      { label: "SEGURIDAD", value: "JWT RBAC" },
      { label: "MOTOR", value: "JAVA 21 LTS" },
      { label: "NORMA", value: "ISO 9001 SGC" },
    ],
  },
  {
    id: "nexacore-ecosystem",
    code: "PRJ-02 // ECOSISTEMA NEXA",
    title: "NEXACORE OPS",
    category: "GESTIÓN OPERATIVA DE SISTEMAS Y COMPRAS",
    status: "EN VIVO",
    year: "2026",
    summary:
      "Plataforma corporativa unificada que integra la gestión operativa de Sistemas y Compras departamentales en un panel rápido, auditable y seguro.",
    architectureNote:
      "Arquitectura modular full-stack con autenticación por departamento, flujos de solicitud de compras, soporte técnico interno y trazabilidad en tiempo real.",
    technologies: ["Next.js", "TypeScript", "Spring Boot", "PostgreSQL", "JWT"],
    liveUrl: "https://nexacore.clinicalhouse.co/login",
    displayUrl: "nexacore.clinicalhouse.co/login",
    liveLabel: "VER EN VIVO",
    previewImage: "/previews/nexacore.png",
    supportsLiveIframe: true,
    blueprintVariant: "erp",
    telemetry: [
      { label: "MÓDULOS", value: "SYS + COMPRAS" },
      { label: "ACCESO", value: "AUTH DEPT" },
      { label: "NUBE", value: "PRODUCCIÓN" },
    ],
  },
  {
    id: "enraizados-web",
    code: "PRJ-03 // VERCEL EDGE",
    title: "ENRAIZADOS",
    category: "PLATAFORMA WEB COMERCIAL Y CATÁLOGO",
    status: "EN VIVO",
    year: "2026",
    summary:
      "Sitio web interactivo 'Un mundo más verde, planta a planta' con vitrina de productos botánicos, servicios, ubicación y canal directo de atención.",
    architectureNote:
      "Interfaz ligera en React + TypeScript optimizada para velocidad de carga, SEO y despliegue continuo sobre Vercel Edge Network.",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Vercel"],
    liveUrl: "https://enraizados.vercel.app/",
    displayUrl: "enraizados.vercel.app",
    liveLabel: "VER EN VIVO",
    previewImage: "/previews/enraizados.png",
    supportsLiveIframe: true,
    blueprintVariant: "proptech",
    telemetry: [
      { label: "HOSTING", value: "VERCEL EDGE" },
      { label: "DISEÑO", value: "RESPONSIVE" },
      { label: "CANAL", value: "CHAT DIRECTO" },
    ],
  },
  {
    id: "quant-ai-trading-orchestrator",
    code: "PRJ-04 // IA QUANT",
    title: "QUANT·AI ORCHESTRATOR",
    category: "ORQUESTADOR MULTI-AGENTE DE TRADING",
    status: "EN VIVO",
    year: "2026",
    summary:
      "Terminal cuantitativa en tiempo real con grafo LangGraph de 4 agentes vía SSE, análisis SMC/ICT (BSL/SSL, FVG, EMA 20/50/200) y memoria vectorial pgvector.",
    architectureNote:
      "Backend FastAPI + Python 3.12 + LangGraph + TimescaleDB + pgvector (768-d) conectado por WebSockets/SSE a Next.js 15 con TradingView Lightweight Charts.",
    technologies: [
      "Python 3.12",
      "FastAPI",
      "LangGraph",
      "Next.js 15",
      "TimescaleDB",
      "pgvector",
    ],
    liveUrl: "https://quant-ai-orchestrator.vercel.app/",
    displayUrl: "quant-ai-orchestrator.vercel.app",
    liveLabel: "VER EN VIVO",
    previewImage: "/previews/trading-orchestrator.png",
    supportsLiveIframe: true,
    blueprintVariant: "tms",
    telemetry: [
      { label: "AGENTES", value: "4 NODOS SSE" },
      { label: "MEMORIA", value: "PGVECTOR 768" },
      { label: "FLUJO", value: "VERCEL LIVE" },
    ],
  },
  {
    id: "housetv-platform",
    code: "PRJ-05 // MEDIA & TV",
    title: "HOUSETV",
    category: "PLATAFORMA WEB DE SEÑALIZACIÓN Y CONTENIDO TV",
    status: "EN VIVO",
    year: "2026",
    summary:
      "Plataforma web interactiva desplegada en Vercel orientada a reproducción continua de contenido multimedia y señalización digital en pantalla.",
    architectureNote:
      "Aplicación web moderna optimizada para pantallas y televisores con carga rápida, diseño adaptativo y despliegue continuo en Vercel Edge.",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vercel"],
    liveUrl: "https://housetv.vercel.app/",
    displayUrl: "housetv.vercel.app",
    liveLabel: "VER EN VIVO",
    supportsLiveIframe: true,
    blueprintVariant: "erp",
    telemetry: [
      { label: "HOSTING", value: "VERCEL EDGE" },
      { label: "STREAM", value: "TV / WEB" },
      { label: "ESTADO", value: "EN VIVO" },
    ],
  },
  {
    id: "lamkarga-tms",
    code: "PRJ-06 // TELEMETRÍA",
    title: "LAMKARGA TMS & GPS",
    category: "RASTREO VEHICULAR GPS Y GESTIÓN DE FLOTAS",
    status: "EN PRODUCCIÓN",
    year: "2026",
    summary:
      "Arquitectura de rastreo vehicular GPS en tiempo real y gestión de flotas en producción con alertas geográficas, geocercas, historial de rutas y despacho operativo.",
    architectureNote:
      "Ingesta de coordenadas sobre Spring Boot y WebSockets, series temporales en TimescaleDB + PostgreSQL y despliegue contenerizado en Docker.",
    technologies: [
      "Spring Boot",
      "PostgreSQL",
      "TimescaleDB",
      "Docker",
      "WebSockets",
    ],
    liveUrl: "https://github.com/kevihxd",
    displayUrl: "lamkarga-tms // gps-producción",
    liveLabel: "VER REPO",
    previewImage: "/previews/lamkarga.jpg",
    supportsLiveIframe: false,
    blueprintVariant: "tms",
    telemetry: [
      { label: "STREAM", value: "WEBSOCKETS" },
      { label: "SERIES", value: "TIMESCALEDB" },
      { label: "ESTADO", value: "EN PRODUCCIÓN" },
    ],
  },
];

export const STACK_QUADRANTS: StackQuadrant[] = [
  {
    id: "backend-ai",
    code: "CUAD-01",
    title: "BACKEND E IA",
    subtitle: "APIs, Sistemas Multi-Agente y Servicios Empresariales",
    items: [
      { name: "Java 21", tier: "BASE", level: 94 },
      { name: "Spring Boot 3", tier: "BASE", level: 93 },
      { name: "Python 3.12", tier: "BASE", level: 92 },
      { name: "FastAPI", tier: "PROD", level: 90 },
      { name: "LangGraph", tier: "PROD", level: 88 },
      { name: "PHP", tier: "PROD", level: 85 },
    ],
  },
  {
    id: "frontend",
    code: "CUAD-02",
    title: "FRONTEND",
    subtitle: "Interfaces Reactivas y Arquitectura Web Modular",
    items: [
      { name: "Next.js 15", tier: "BASE", level: 95 },
      { name: "React", tier: "BASE", level: 95 },
      { name: "TypeScript", tier: "BASE", level: 94 },
      { name: "Tailwind CSS", tier: "BASE", level: 96 },
    ],
  },
  {
    id: "data-cloud",
    code: "CUAD-03",
    title: "DATOS Y NUBE",
    subtitle: "Series Temporales, Vectores, Contenedores y Redes",
    items: [
      { name: "PostgreSQL 16", tier: "BASE", level: 92 },
      { name: "TimescaleDB", tier: "PROD", level: 89 },
      { name: "pgvector", tier: "PROD", level: 88 },
      { name: "MySQL 8.0", tier: "BASE", level: 91 },
      { name: "Redis", tier: "PROD", level: 86 },
      { name: "Docker", tier: "BASE", level: 91 },
      { name: "Ubuntu VPS", tier: "BASE", level: 93 },
      { name: "MikroTik", tier: "BASE", level: 94 },
    ],
  },
  {
    id: "hardware-embedded",
    code: "CUAD-04",
    title: "HARDWARE Y EMBEBIDOS",
    subtitle: "Diagnóstico en Silicio, Firmware y Electrónica de Potencia",
    items: [
      { name: "C/C++", tier: "BASE", level: 88 },
      { name: "Arduino", tier: "BASE", level: 92 },
      { name: "ESP32", tier: "PROD", level: 90 },
      { name: "Microsoldadura", tier: "LAB", level: 95 },
      { name: "Osciloscopio", tier: "LAB", level: 93 },
      { name: "Electrónica de Potencia", tier: "LAB", level: 91 },
    ],
  },
];

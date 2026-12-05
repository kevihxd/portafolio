# KEVIHXD // Portafolio Táctico Cyberpunk HUD

Portafolio profesional interactivo de **Kevin Duvan Moreno Serrano (`@kevihxd`)** diseñado como una interfaz Sci-Fi / Cyberpunk HUD en pantalla completa, construido con **Next.js 15 (App Router), TypeScript, Tailwind CSS v4, Framer Motion y Lucide React**.

## Características

- **Pantalla de arranque (`HOLA!`):** Entrada animada estilo terminal táctica hacia el HUD principal.
- **Interfaz HUD en 3 columnas (100% Responsive):**
  - Barra superior con nivel, commits/XP, ubicación (`Cúcuta, Colombia`), estado y reloj en tiempo real.
  - Panel izquierdo de operador con disponibilidad, contacto directo (`kevihxd@gmail.com`) y enlace GitHub.
  - Panel derecho con enlaces directos (`GitHub` / `LinkedIn`), sintetizador de efectos de sonido en **Web Audio API puro**, ajuste de intensidad visual (`ALTO / STD / BAJO`) y reinicio de interfaz.
- **5 vistas interactivas (atajos `1`-`5` y `ESC`):**
  1. **INICIO:** Retrato integrado y expediente estructurado del operador.
  2. **BITÁCORAS:** Visor interactivo de infraestructura, IA, hardware de potencia y CI/CD.
  3. **LOGROS:** Progreso circular (`18/22`), filtros por estado y tarjetas por rareza (`LEGENDARIO`, `ÉPICO`, `RARO`).
  4. **PROYECTOS:** Carrusel 3D con vistas previas HD, modal inspector (`CAPTURA HD` + `VISTA EN VIVO`) y enlaces directos (`Clinova`, `NexaCore`, `Enraizados`, `Quant·AI Orchestrator`, `HouseTV`, `Lamkarga TMS`).
  5. **ARSENAL:** Matriz de 4 cuadrantes (`Backend e IA`, `Frontend`, `Datos y Nube`, `Hardware y Embebidos`).

## Ejecución local

```bash
npm install
npm run dev
```

## Despliegue en Vercel

Importar el repositorio `kevihxd/portafolio` en Vercel con configuración por defecto de **Next.js** (directorio raíz `.`).

import type { Metadata } from "next";
import { Chakra_Petch, JetBrains_Mono } from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";

const chakraPetch = Chakra_Petch({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-chakra-petch",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "KEVIHXD // Portafolio Táctico de Ingeniería",
  description:
    "Kevin Duvan Moreno Serrano (KEVIHXD) — Desarrollador Full-Stack, Ingeniero de Software en Formación y Docente Técnico. Clean Code, Arquitectura Modular, Redes Multi-WAN, IA y Electrónica Aplicada.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${chakraPetch.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-[#070709] text-zinc-100 antialiased selection:bg-[#E84A4A]/35 selection:text-white">
        {children}
      </body>
    </html>
  );
}

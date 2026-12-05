"use client";

import type { ReactNode } from "react";

interface TacticalFrameProps {
  children: ReactNode;
  className?: string;
  accentCorners?: boolean;
}

export function TacticalFrame({
  children,
  className = "",
  accentCorners = true,
}: TacticalFrameProps) {
  const cornerColor = accentCorners
    ? "border-[#E84A4A]"
    : "border-[#A1A1AA]/50";

  return (
    <div
      className={`relative border border-[#E84A4A]/20 bg-[#0D0C0E]/90 backdrop-blur-sm ${className}`}
    >
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -top-px -left-px h-2.5 w-2.5 border-t-2 border-l-2 ${cornerColor}`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -top-px -right-px h-2.5 w-2.5 border-t-2 border-r-2 ${cornerColor}`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -bottom-px -left-px h-2.5 w-2.5 border-b-2 border-l-2 ${cornerColor}`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -bottom-px -right-px h-2.5 w-2.5 border-b-2 border-r-2 ${cornerColor}`}
      />
      {children}
    </div>
  );
}

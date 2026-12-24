"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";

export interface PageTransitionProps {
  children: ReactNode;
  /** Optional class name applied to the wrapping `<div>`. */
  className?: string;
}

/**
 * A short opacity-only transition gives route changes spatial continuity
 * without competing with the transform-based section reveals beneath it.
 * The global reduced-motion rule disables the effect entirely.
 */
export function PageTransition({ children, className }: PageTransitionProps) {
  const pathname = usePathname();

  return (
    <div
      key={pathname}
      className={["page-transition", className].filter(Boolean).join(" ")}
      data-page-transition="fade"
    >
      {children}
    </div>
  );
}

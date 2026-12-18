"use client";

import type { PointerEvent, ReactNode } from "react";

function trackPointer(event: PointerEvent<HTMLDivElement>) {
  const card = event.currentTarget;
  const rect = card.getBoundingClientRect();
  card.style.setProperty("--mx", `${event.clientX - rect.left}px`);
  card.style.setProperty("--my", `${event.clientY - rect.top}px`);
}

/** Panel with a cursor-following glow. Styles live in `.spotlight`. */
export function SpotlightCard({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      onPointerMove={trackPointer}
      className={`spotlight rounded-md border border-line bg-panel ${className}`}
    >
      {children}
    </div>
  );
}

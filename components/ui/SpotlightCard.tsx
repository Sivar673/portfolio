"use client";

import type { PointerEvent, ReactNode } from "react";

function trackPointer(event: PointerEvent<HTMLDivElement>) {
  const card = event.currentTarget;
  const rect = card.getBoundingClientRect();
  const x = event.clientX - rect.left;
  const y = event.clientY - rect.top;
  card.style.setProperty("--mx", `${x}px`);
  card.style.setProperty("--my", `${y}px`);
  if (event.pointerType === "mouse" && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const rx = (y / rect.height - 0.5) * -4;
    const ry = (x / rect.width - 0.5) * 4;
    card.style.transform = `perspective(1200px) rotateX(${rx}deg) rotateY(${ry}deg)`;
  }
}

function resetTilt(event: PointerEvent<HTMLDivElement>) {
  event.currentTarget.style.transform = "";
}

/** Panel with a cursor-following glow and a slight tilt. Styles live in `.spotlight`. */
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
      onPointerLeave={resetTilt}
      className={`spotlight rounded-sm border border-line bg-panel transition-transform duration-300 ease-crisp ${className}`}
    >
      {children}
    </div>
  );
}

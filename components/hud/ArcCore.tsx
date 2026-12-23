"use client";

import { useEffect, useId, useRef } from "react";

/**
 * React port of the Arc Core from the Jarvis HUD (src/jarvis/web/static/hud).
 * States mean the same things there and here: amber is a person being asked,
 * crimson is stopped, and both stop rotating because neither is progress.
 */
export type ArcState =
  | "IDLE"
  | "LISTENING"
  | "THINKING"
  | "EXECUTING"
  | "AWAITING_APPROVAL"
  | "KILL_SWITCH";

export const ARC_STATES: ArcState[] = [
  "IDLE",
  "LISTENING",
  "THINKING",
  "EXECUTING",
  "AWAITING_APPROVAL",
  "KILL_SWITCH",
];

const SPEC: Record<ArcState, { colour: string; spin: number; sweep: boolean; pulse: boolean }> = {
  IDLE: { colour: "var(--accent)", spin: 0.18, sweep: false, pulse: false },
  LISTENING: { colour: "var(--accent)", spin: 0.3, sweep: false, pulse: false },
  THINKING: { colour: "var(--accent)", spin: 1.1, sweep: true, pulse: false },
  EXECUTING: { colour: "var(--accent)", spin: 1.4, sweep: true, pulse: true },
  AWAITING_APPROVAL: { colour: "var(--amber)", spin: 0, sweep: false, pulse: false },
  KILL_SWITCH: { colour: "var(--crimson)", spin: 0, sweep: false, pulse: false },
};

/** Fired on window so the terminal and the demo can drive the hero's core. */
export const ARC_EVENT = "arc-state";

export function setGlobalArcState(state: ArcState) {
  window.dispatchEvent(new CustomEvent<ArcState>(ARC_EVENT, { detail: state }));
}

function dash(radius: number, segments: number, gap: number) {
  const circumference = 2 * Math.PI * radius;
  return `${circumference / segments - gap} ${gap}`;
}

const BARS = Array.from({ length: 36 }, (_, i) => i * 10);
const BRACKETS = [0, 90, 180, 270];

export function ArcCore({
  state,
  className = "",
  label = "Arc core",
}: {
  state: ArcState;
  className?: string;
  label?: string;
}) {
  const spin = useRef<SVGGElement>(null);
  const counter = useRef<SVGGElement>(null);
  const sweep = useRef<SVGPathElement>(null);
  const bars = useRef<SVGGElement>(null);
  const pulses = useRef<SVGGElement>(null);
  const glowId = useId();
  const stateRef = useRef(state);
  stateRef.current = state;

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    let frame = 0;
    let angle = 0;
    let last = performance.now();
    let nextPulse = 0;
    const born: number[] = [];

    const tick = (now: number) => {
      const delta = Math.min((now - last) / 1000, 0.1);
      last = now;
      const spec = SPEC[stateRef.current];
      angle += spec.spin * delta * 60;
      spin.current?.setAttribute("transform", `rotate(${angle})`);
      counter.current?.setAttribute("transform", `rotate(${-angle * 0.6})`);
      if (spec.sweep) sweep.current?.setAttribute("transform", `rotate(${angle * 2.2})`);

      if (stateRef.current === "LISTENING" && bars.current) {
        // No microphone here, so a synthetic level that breathes like speech.
        const level = 0.45 + 0.35 * Math.sin(now / 420) * Math.sin(now / 170);
        Array.from(bars.current.children).forEach((bar, i) => {
          const wobble = 0.55 + 0.45 * Math.sin(now / 160 + i * 0.7);
          bar.setAttribute("y2", String(-60 - (6 + level * 26 * wobble)));
        });
      }

      if (spec.pulse && now > nextPulse) {
        born.push(now);
        if (born.length > 6) born.shift();
        nextPulse = now + 380;
      }
      const layer = pulses.current;
      if (layer) {
        while (born.length && now - born[0] > 900) born.shift();
        layer.replaceChildren(
          ...born.map((t) => {
            const age = (now - t) / 900;
            const ring = document.createElementNS("http://www.w3.org/2000/svg", "circle");
            ring.setAttribute("r", String(24 + age * 74));
            ring.setAttribute("fill", "none");
            ring.setAttribute("stroke-width", "1.5");
            ring.setAttribute("opacity", String((1 - age) * 0.5));
            return ring;
          })
        );
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  const spec = SPEC[state];
  const colour = `rgb(${spec.colour})`;

  return (
    <svg
      viewBox="-110 -110 220 220"
      role="img"
      aria-label={`${label}: ${state.toLowerCase().replace(/_/g, " ")}`}
      className={className}
      style={{ color: colour, transition: "color 260ms cubic-bezier(0.16,1,0.3,1)" }}
      stroke="currentColor"
      fill="none"
    >
      <defs>
        <radialGradient id={glowId}>
          <stop offset="0%" stopColor="currentColor" stopOpacity="0.35" />
          <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle r="58" fill={`url(#${glowId})`} stroke="none" />
      <circle r="52" strokeWidth="1" opacity="0.35" />
      <g ref={spin}>
        <circle r="96" strokeWidth="2" strokeDasharray={dash(96, 48, 6)} />
      </g>
      <g ref={counter}>
        <circle r="74" strokeWidth="3" strokeDasharray={dash(74, 24, 10)} />
      </g>
      <g ref={bars} opacity={state === "LISTENING" ? 1 : 0} strokeWidth="2" strokeLinecap="round">
        {BARS.map((r) => (
          <line key={r} x1="0" y1="-60" x2="0" y2="-68" transform={`rotate(${r})`} />
        ))}
      </g>
      <g ref={pulses} />
      <path
        ref={sweep}
        d="M 0 -86 A 86 86 0 0 1 74 -44"
        strokeWidth="3"
        strokeLinecap="round"
        opacity={spec.sweep ? 0.9 : 0}
      />
      <g opacity={state === "AWAITING_APPROVAL" ? 1 : 0} strokeWidth="2" strokeLinecap="square">
        {BRACKETS.map((r) => (
          <path key={r} d="M -14 -62 L -14 -54 L -6 -54" transform={`rotate(${r})`} />
        ))}
      </g>
      <circle r="20" fill="currentColor" stroke="none" opacity="0.9" />
    </svg>
  );
}

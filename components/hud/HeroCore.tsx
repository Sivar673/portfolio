"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import { ARC_EVENT, ARC_STATES, ArcCore, type ArcState } from "./ArcCore";

const CAPTION: Record<ArcState, string> = {
  IDLE: "Idle. Calibrating.",
  LISTENING: "Listening.",
  THINKING: "Thinking.",
  EXECUTING: "Running a tool.",
  AWAITING_APPROVAL: "Waiting for your approval.",
  KILL_SWITCH: "Kill switch engaged. Everything stops.",
};

interface Readout {
  label: string;
  value: string;
}

/** The hero's Arc Core: tilts toward the cursor, click it to cycle states. */
export function HeroCore({ readouts, photo }: { readouts: Readout[]; photo?: string }) {
  const [state, setState] = useState<ArcState>("IDLE");
  const [manual, setManual] = useState(false);
  const frame = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onState = (event: Event) => {
      setManual(false);
      setState((event as CustomEvent<ArcState>).detail);
    };
    window.addEventListener(ARC_EVENT, onState);
    return () => window.removeEventListener(ARC_EVENT, onState);
  }, []);

  const cycle = () => {
    setManual(true);
    setState((current) => ARC_STATES[(ARC_STATES.indexOf(current) + 1) % ARC_STATES.length]);
  };

  const tilt = (event: PointerEvent<HTMLDivElement>) => {
    const el = frame.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = el.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `perspective(900px) rotateX(${-y * 14}deg) rotateY(${x * 14}deg)`;
  };
  const untilt = () => {
    if (frame.current) frame.current.style.transform = "";
  };

  const tone =
    state === "AWAITING_APPROVAL" ? "text-amber" : state === "KILL_SWITCH" ? "text-crimson" : "text-accent";

  return (
    <div className="relative mx-auto w-full max-w-[30rem]" onPointerMove={tilt} onPointerLeave={untilt}>
      <div
        ref={frame}
        className="relative aspect-square transition-transform duration-300 ease-crisp [transform-style:preserve-3d]"
      >
        <button
          type="button"
          onClick={cycle}
          aria-label={`Arc core, now ${CAPTION[state]} Click to change its state.`}
          className="group absolute inset-[11%] rounded-full focus-visible:outline-offset-4"
        >
          <ArcCore state={state} className="h-full w-full" label="Arc core" />
          {photo && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={photo}
              alt="Rithish Sivakumar"
              className="absolute left-1/2 top-1/2 h-[44%] w-[44%] -translate-x-1/2 -translate-y-1/2 rounded-full object-cover ring-1 ring-accent/50"
            />
          )}
        </button>

        {readouts.map((item, i) => (
          <div
            key={item.label}
            className={`pointer-events-none absolute border-line-strong font-mono text-[10px] uppercase tracking-[0.14em] ${
              ["left-0 top-0 border-l pl-2", "right-0 top-0 border-r pr-2 text-right",
                "bottom-0 left-0 border-l pl-2", "bottom-0 right-0 border-r pr-2 text-right"][i % 4]
            }`}
            style={{ transform: "translateZ(40px)" }}
          >
            <span className="block text-subtle">{item.label}</span>
            <span className="mt-1 block text-fg">{item.value}</span>
          </div>
        ))}
      </div>

      <p className="mt-2 text-center font-mono text-[11px] uppercase tracking-[0.14em]" aria-live="polite">
        <span className={tone}>{state.replace(/_/g, " ")}</span>
        <span className="text-subtle"> {"//"} {CAPTION[state]}</span>
      </p>
      <p className="mt-1 text-center text-xs text-subtle">
        {manual ? "Click again for the next state." : "Click the core. It's the one from Jarvis."}
      </p>
    </div>
  );
}

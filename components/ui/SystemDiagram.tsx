"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { Pause, Play } from "lucide-react";
import type { ArchitectureStage } from "@/data/content";
import { EASE } from "@/lib/motion";

const ROW = 64;
const WIDTH = 132;
const STEP_MS = 1500;
const HOLD_MS = 3200;

function nodePositions(count: number): number[] {
  const gap = count > 1 ? Math.min(30, (WIDTH - 14) / (count - 1)) : 0;
  return Array.from(
    { length: count },
    (_, i) => WIDTH / 2 + (i - (count - 1) / 2) * gap
  );
}

function edge(x1: number, x2: number, row: number): string {
  const y1 = row * ROW + ROW / 2;
  const y2 = y1 + ROW;
  return `M${x1} ${y1} C${x1} ${y1 + ROW / 2} ${x2} ${y2 - ROW / 2} ${x2} ${y2}`;
}

/**
 * Animated layer-by-layer diagram of how a system works. It plays on its own
 * while visible; picking a layer pauses it there.
 */
export function SystemDiagram({ stages }: { stages: ArchitectureStage[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  const reducedMotion = useReducedMotion();
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const last = stages.length - 1;

  useEffect(() => {
    if (reducedMotion) {
      setPlaying(false);
      setActive(last);
    }
  }, [reducedMotion, last]);

  useEffect(() => {
    if (!playing || !inView) return;
    const timer = setTimeout(
      () => setActive((current) => (current >= last ? 0 : current + 1)),
      active >= last ? HOLD_MS : STEP_MS
    );
    return () => clearTimeout(timer);
  }, [active, playing, inView, last]);

  const layers = stages.map((stage) => nodePositions(stage.nodes ?? 1));

  return (
    <div ref={ref}>
      <div className="flex items-center justify-between">
        <p className="label text-subtle">
          Layer {String(active + 1).padStart(2, "0")} /{" "}
          {String(stages.length).padStart(2, "0")}
        </p>
        <button
          type="button"
          onClick={() => setPlaying((value) => !value)}
          aria-label={playing ? "Pause diagram" : "Play diagram"}
          className="-mr-2 inline-flex h-8 w-8 items-center justify-center rounded text-subtle transition-colors hover:text-fg"
        >
          {playing ? (
            <Pause className="h-3.5 w-3.5" aria-hidden="true" />
          ) : (
            <Play className="h-3.5 w-3.5" aria-hidden="true" />
          )}
        </button>
      </div>

      <div className="mt-2 flex gap-4 sm:gap-7">
        <svg
          width={WIDTH}
          height={stages.length * ROW}
          viewBox={`0 0 ${WIDTH} ${stages.length * ROW}`}
          fill="none"
          aria-hidden="true"
          className="shrink-0"
        >
          {layers.slice(0, -1).map((from, row) =>
            from.flatMap((x1) =>
              layers[row + 1].map((x2) => {
                const d = edge(x1, x2, row);
                const reached = active > row;
                return (
                  <g key={`${row}-${x1}-${x2}`}>
                    <path d={d} className="stroke-line-strong" />
                    <motion.path
                      d={d}
                      initial={false}
                      animate={{
                        pathLength: reached ? 1 : 0,
                        opacity: reached ? 1 : 0,
                      }}
                      transition={{ duration: reached ? 0.8 : 0.2, ease: EASE }}
                      className={`transition-[stroke] duration-500 ${
                        active === row + 1 ? "stroke-accent" : "stroke-fg/40"
                      }`}
                    />
                  </g>
                );
              })
            )
          )}
          {layers.map((xs, row) =>
            xs.map((x) => {
              const size = xs.length > 6 ? 6 : 9;
              const y = row * ROW + ROW / 2;
              return (
                <g key={`${row}-${x}`}>
                  <rect
                    x={x - size}
                    y={y - size}
                    width={size * 2}
                    height={size * 2}
                    className={`fill-accent/20 transition-opacity duration-500 ${
                      active === row ? "opacity-100" : "opacity-0"
                    }`}
                  />
                  <rect
                    x={x - size / 2}
                    y={y - size / 2}
                    width={size}
                    height={size}
                    strokeWidth={1}
                    className={`transition-colors duration-500 ${
                      active === row
                        ? "fill-accent stroke-accent"
                        : active > row
                          ? "fill-fg stroke-fg"
                          : "fill-panel stroke-subtle"
                    }`}
                  />
                </g>
              );
            })
          )}
        </svg>

        <ol className="min-w-0 flex-1">
          {stages.map((stage, row) => (
            <li key={stage.label} style={{ height: ROW }}>
              <button
                type="button"
                aria-current={active === row ? "step" : undefined}
                onClick={() => {
                  setPlaying(false);
                  setActive(row);
                }}
                className={`group flex h-full w-full flex-col justify-center text-left transition-opacity duration-500 ${
                  active === row ? "" : "opacity-85 hover:opacity-100"
                }`}
              >
                <span
                  className={`text-sm transition-colors duration-500 ${
                    active === row ? "text-fg" : "text-muted"
                  }`}
                >
                  {stage.label}
                  {(stage.nodes ?? 1) > 1 && (
                    <span className="ml-2 font-mono text-[11px] text-subtle">
                      ×{stage.nodes}
                    </span>
                  )}
                </span>
                <span className="mt-0.5 text-xs leading-snug text-muted">
                  {stage.detail}
                </span>
              </button>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

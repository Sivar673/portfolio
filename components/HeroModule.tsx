"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { heroSystems, projects, type Project } from "@/data/content";
import { EASE } from "@/lib/motion";
import { getCodeId, getDomain } from "@/lib/projects";
import { MetricRow, StatusTag } from "./ui/Primitives";
import { SystemDiagram } from "./ui/SystemDiagram";

const systems = heroSystems
  .map((slug) => projects.find((project) => project.slug === slug))
  .filter((project): project is Project => Boolean(project?.architecture));

/** Tabbed walkthrough of the featured systems. */
export function HeroModule() {
  const [selected, setSelected] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  if (systems.length === 0) return null;
  const system = systems[selected];

  const onKeyDown = (event: KeyboardEvent) => {
    const step =
      event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    event.preventDefault();
    const next = (selected + step + systems.length) % systems.length;
    setSelected(next);
    tabs.current[next]?.focus();
  };

  return (
    <div className="overflow-hidden rounded-md border border-line-strong bg-panel">
      <div
        role="tablist"
        aria-label="Featured systems"
        onKeyDown={onKeyDown}
        className="grid grid-cols-3 border-b border-line"
      >
        {systems.map((project, i) => (
          <button
            key={project.slug}
            ref={(node) => {
              tabs.current[i] = node;
            }}
            type="button"
            role="tab"
            id={`system-tab-${i}`}
            aria-selected={i === selected}
            aria-controls="system-panel"
            tabIndex={i === selected ? 0 : -1}
            onClick={() => setSelected(i)}
            className={`relative px-3 py-3.5 text-left font-mono text-[11px] uppercase leading-4 tracking-wide transition-colors focus-visible:-outline-offset-2 sm:px-5 sm:tracking-widest ${
              i === selected ? "text-fg" : "text-subtle hover:text-fg"
            }`}
          >
            {getDomain(project)}
            {i === selected && (
              <motion.span
                layoutId="hero-tab"
                transition={{ duration: 0.4, ease: EASE }}
                className="absolute inset-x-0 -bottom-px h-px bg-accent"
              />
            )}
          </button>
        ))}
      </div>

      <div id="system-panel" role="tabpanel" aria-labelledby={`system-tab-${selected}`}>
        <motion.div
          key={system.slug}
          initial={selected === 0 ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.35 }}
        >
          <div className="flex items-center justify-between gap-4 px-4 pt-5 sm:px-6">
            <h2 className="text-lg tracking-tight">{system.title}</h2>
            {system.status && <StatusTag status={system.status} />}
          </div>
          <div className="px-4 pb-4 pt-2 sm:px-6">
            <SystemDiagram stages={system.architecture ?? []} />
          </div>
          {system.metrics && (
            <MetricRow
              metrics={system.metrics}
              className="border-t border-line px-4 py-4 sm:px-6"
            />
          )}
          <Link
            href={`/projects/${system.slug}`}
            className="label flex items-center justify-between border-t border-line px-4 py-3.5 text-muted transition-colors hover:bg-well hover:text-fg focus-visible:-outline-offset-2 sm:px-6"
          >
            {getCodeId(system)} {"//"} Read the case study
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </motion.div>
      </div>
    </div>
  );
}

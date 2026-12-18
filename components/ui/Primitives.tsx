import { Fragment } from "react";
import type { Project, ProjectMetric } from "@/data/content";

export function Chip({ children }: { children: string }) {
  return (
    <span className="rounded-sm border border-line bg-well px-2 py-1 font-mono text-[11px] leading-none text-muted">
      {children}
    </span>
  );
}

export function StatusTag({ status }: { status: NonNullable<Project["status"]> }) {
  return (
    <span className="label inline-flex items-center gap-2 text-muted">
      <span
        aria-hidden="true"
        className={`h-1.5 w-1.5 ${
          status === "Live" ? "bg-accent" : "border border-accent"
        }`}
      />
      {status}
    </span>
  );
}

export function MetricRow({
  metrics,
  className = "",
}: {
  metrics: ProjectMetric[];
  className?: string;
}) {
  return (
    <dl
      className={`grid auto-cols-fr grid-flow-col divide-x divide-line ${className}`}
    >
      {metrics.map((metric) => (
        <div
          key={metric.label}
          className="flex flex-col-reverse justify-end gap-1.5 px-3 first:pl-0 last:pr-0 sm:px-4"
        >
          <dt className="text-xs leading-snug text-subtle">{metric.label}</dt>
          <dd className="whitespace-nowrap text-lg leading-none tracking-tight sm:text-2xl">
            {metric.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

const METRIC =
  /([~<>+]?\b\d+(?:[.,]\d+)*(?:–\d+)?(?:[%x+]|\s?(?:hours?|min(?:utes)?|days|ms|µs|FPS))?(?![A-Za-z\d]))/g;

/** Brings figures in a sentence forward, skipping years and "Top 10". */
export function EmphasizeMetrics({ text }: { text: string }) {
  const parts = text.split(METRIC);
  return (
    <>
      {parts.map((part, i) => {
        const isMetric =
          i % 2 === 1 &&
          !/^20\d\d$/.test(part) &&
          !parts[i - 1].endsWith("Top ");
        return isMetric ? (
          <strong key={i} className="font-medium text-fg">
            {part}
          </strong>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        );
      })}
    </>
  );
}

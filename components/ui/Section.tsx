import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

/** "+" marks where the page frame meets a section divider. */
export function FrameTicks() {
  const tick =
    "pointer-events-none absolute -top-[6px] hidden h-[11px] w-[11px] min-[1240px]:block before:absolute before:left-[5px] before:top-0 before:h-full before:w-px before:bg-fg/50 after:absolute after:left-0 after:top-[5px] after:h-px after:w-full after:bg-fg/50";
  return (
    <div aria-hidden="true" className="contents">
      <span className={`${tick} -left-[6px]`} />
      <span className={`${tick} -right-[6px]`} />
    </div>
  );
}

/** Centered page column with exposed side rails. */
export function Frame({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`relative mx-auto max-w-frame border-line px-5 sm:px-8 lg:px-12 min-[1240px]:border-x ${className}`}
    >
      {children}
    </div>
  );
}

interface SectionProps {
  id: string;
  index: string;
  label: string;
  title: string;
  description?: string;
  aside?: ReactNode;
  children: ReactNode;
}

export function Section({
  id,
  index,
  label,
  title,
  description,
  aside,
  children,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="border-t border-line"
    >
      <Frame className="py-20 sm:py-28 lg:py-32">
        <FrameTicks />
        <Reveal className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="label text-subtle">
              <span className="text-accent">{index}</span> {"//"} {label}
            </p>
            <h2
              id={`${id}-heading`}
              className="mt-5 text-3xl font-normal leading-[1.12] tracking-tight sm:text-[2.75rem]"
            >
              {title}
            </h2>
            {description && (
              <p className="mt-5 max-w-xl leading-relaxed text-muted">
                {description}
              </p>
            )}
          </div>
          {aside}
        </Reveal>
        {children}
      </Frame>
    </section>
  );
}

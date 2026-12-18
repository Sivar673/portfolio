"use client";

import { useState, type MouseEvent } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ExternalLink, Github, Plus } from "lucide-react";
import {
  PROJECT_TAGS,
  projects,
  type Project,
  type ProjectTag,
} from "@/data/content";
import { EASE } from "@/lib/motion";
import { getCodeId, getDomain } from "@/lib/projects";
import { ProjectBody, ProjectLinks } from "./ProjectBody";
import { Drawer } from "./ui/Drawer";
import { Chip, MetricRow, StatusTag } from "./ui/Primitives";
import { Section } from "./ui/Section";
import { SpotlightCard } from "./ui/SpotlightCard";

type Span = 4 | 5 | 6 | 7 | 12;

// Column spans (of 12) by number of visible cards, so no filter leaves a gap.
const BENTO: Record<number, Span[]> = {
  1: [12],
  2: [7, 5],
  3: [7, 5, 12],
  4: [7, 5, 5, 7],
  5: [7, 5, 12, 6, 6],
  6: [7, 5, 12, 4, 4, 4],
  7: [7, 5, 5, 7, 4, 4, 4],
  8: [7, 5, 12, 6, 6, 4, 4, 4],
};

const SPAN_CLASS: Record<Span, string> = {
  4: "lg:col-span-4",
  5: "lg:col-span-5",
  6: "lg:col-span-6",
  7: "lg:col-span-7",
  12: "md:col-span-2 lg:col-span-12",
};

export function Projects() {
  const [selectedTag, setSelectedTag] = useState<"All" | ProjectTag>("All");
  const [open, setOpen] = useState<Project | null>(null);

  const visible =
    selectedTag === "All"
      ? projects
      : projects.filter((project) => project.tags.includes(selectedTag));
  const spans = BENTO[visible.length];

  const filters = (
    <div
      role="group"
      aria-label="Filter projects by category"
      className="flex flex-wrap gap-1 self-start rounded border border-line bg-panel p-1 lg:self-auto"
    >
      {PROJECT_TAGS.map((tag) => {
        const active = selectedTag === tag;
        return (
          <button
            key={tag}
            type="button"
            aria-pressed={active}
            onClick={() => setSelectedTag(tag)}
            className={`relative h-9 rounded-sm px-3 font-mono text-xs transition-colors ${
              active ? "text-on-accent" : "text-muted hover:text-fg"
            }`}
          >
            {active && (
              <motion.span
                layoutId="project-filter"
                transition={{ duration: 0.4, ease: EASE }}
                className="absolute inset-0 rounded-sm bg-accent"
              />
            )}
            <span className="relative">{tag}</span>
          </button>
        );
      })}
    </div>
  );

  return (
    <Section
      id="projects"
      index="01"
      label="Systems"
      title="Selected work"
      description="Systems across AI security, agent tooling, edge vision, and full-stack data pipelines. Select any project for the full breakdown."
      aside={filters}
    >
      <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-12">
        {visible.map((project, i) => {
          const span = spans?.[i] ?? 6;
          return (
            <motion.article
              key={project.slug}
              layout="position"
              data-reveal
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, ease: EASE }}
              className={`min-w-0 ${SPAN_CLASS[span]} ${
                span === 4 && i === visible.length - 1 ? "md:max-lg:col-span-2" : ""
              }`}
            >
              <ProjectCard
                project={project}
                wide={span === 12}
                onOpen={() => setOpen(project)}
              />
            </motion.article>
          );
        })}
      </div>

      <Drawer
        open={open !== null}
        onClose={() => setOpen(null)}
        labelledBy="project-drawer-title"
        header={
          open && (
            <p className="label truncate text-subtle">
              <span className="text-accent">{getCodeId(open)}</span> {"//"}{" "}
              {getDomain(open)}
            </p>
          )
        }
      >
        {open && (
          <>
            <div className="flex items-center gap-5">
              <span className="label text-subtle">{open.date}</span>
              {open.status && <StatusTag status={open.status} />}
            </div>
            <h2
              id="project-drawer-title"
              className="mt-4 text-3xl tracking-tight sm:text-4xl"
            >
              {open.title}
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted">
              {open.oneLiner}
            </p>
            <div className="my-8">
              <ProjectLinks project={open} />
            </div>
            <ProjectBody project={open} headingLevel="h3" />
            <Link
              href={`/projects/${open.slug}`}
              className="btn-ghost mt-8 w-full"
            >
              Open as full page
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </>
        )}
      </Drawer>
    </Section>
  );
}

function ProjectCard({
  project,
  wide,
  onOpen,
}: {
  project: Project;
  wide: boolean;
  onOpen: () => void;
}) {
  // Plain clicks open the drawer; modified clicks still follow the real link.
  const handleClick = (event: MouseEvent) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onOpen();
  };

  const iconLink =
    "relative z-10 -m-2 inline-flex h-9 w-9 items-center justify-center text-subtle transition-colors hover:text-fg";

  return (
    <SpotlightCard
      className={`group flex h-full flex-col p-5 transition-colors hover:border-line-strong sm:p-7 ${
        wide ? "lg:grid lg:grid-cols-2 lg:gap-x-14" : ""
      }`}
    >
      <div
        className={`flex h-5 items-center justify-between gap-4 ${
          wide ? "lg:col-span-2" : ""
        }`}
      >
        <p className="label text-subtle">
          <span className="text-accent">{getCodeId(project)}</span> {"//"}{" "}
          {getDomain(project)}
        </p>
        <div className="flex shrink-0 items-center gap-3">
          {project.links.github && (
            <a
              href={project.links.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} on GitHub`}
              className={iconLink}
            >
              <Github className="h-4 w-4" aria-hidden="true" />
            </a>
          )}
          {project.links.demo && (
            <a
              href={project.links.demo}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} live demo`}
              className={iconLink}
            >
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>

      <div>
        <h3 className="mt-8 text-2xl leading-tight tracking-tight">
          <Link
            href={`/projects/${project.slug}`}
            onClick={handleClick}
            aria-haspopup="dialog"
            className="after:absolute after:inset-0 after:rounded-md focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-accent"
          >
            {project.title}
          </Link>
        </h3>
        <p className="mt-3 max-w-prose text-[15px] leading-relaxed text-muted">
          {project.oneLiner}
        </p>
      </div>

      <div className={`mt-auto flex flex-col pt-8 ${wide ? "lg:mt-0" : ""}`}>
        {project.metrics ? (
          <MetricRow metrics={project.metrics} />
        ) : (
          <p className="text-sm leading-relaxed text-fg">{project.highlight}</p>
        )}

        <div className="mt-6 flex flex-wrap gap-1.5">
          {project.stack.slice(0, 5).map((tech) => (
            <Chip key={tech}>{tech}</Chip>
          ))}
          {project.stack.length > 5 && (
            <span className="px-1 py-1 font-mono text-[11px] leading-none text-subtle">
              +{project.stack.length - 5}
            </span>
          )}
        </div>

        <div
          className="mt-6 flex items-center justify-between gap-4 border-t border-line pt-4"
        >
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <span className="label text-subtle">{project.date}</span>
            {project.status && <StatusTag status={project.status} />}
          </div>
          <Plus
            aria-hidden="true"
            className="h-4 w-4 shrink-0 text-subtle transition-[color,transform] duration-300 ease-crisp group-hover:rotate-90 group-hover:text-accent"
          />
        </div>
      </div>
    </SpotlightCard>
  );
}

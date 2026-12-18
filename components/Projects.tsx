"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink, Github } from "lucide-react";
import { PROJECT_TAGS, projects, type ProjectTag } from "@/data/content";

export function Projects() {
  const [selectedTag, setSelectedTag] = useState<"All" | ProjectTag>("All");

  const filteredProjects =
    selectedTag === "All"
      ? projects
      : projects.filter((project) => project.tags.includes(selectedTag));

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-t border-zinc-200 py-24 dark:border-zinc-800/80"
    >
      <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-accent-dark dark:text-accent">
            02 / Projects
          </p>
          <h2
            id="projects-heading"
            className="mt-3 text-2xl font-semibold tracking-tight text-zinc-950 sm:text-3xl dark:text-zinc-50"
          >
            Selected work
          </h2>
          <p className="mt-2 max-w-xl text-sm text-zinc-600 sm:text-base dark:text-zinc-400">
            Systems across AI security, agent tooling, edge vision, and
            full-stack data pipelines. Select any project for the full breakdown.
          </p>
        </div>

        <div
          role="group"
          aria-label="Filter projects by category"
          className="flex flex-wrap gap-2"
        >
          {PROJECT_TAGS.map((tag) => {
            const active = selectedTag === tag;
            return (
              <button
                key={tag}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedTag(tag)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? "bg-accent-dark text-white dark:bg-accent dark:text-zinc-950"
                    : "border border-zinc-200 bg-white text-zinc-700 hover:border-zinc-300 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-900/50 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:text-zinc-100"
                }`}
              >
                {tag}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
        {filteredProjects.map((project) => (
          <motion.article
            key={project.slug}
            layout
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="group flex flex-col justify-between rounded-xl border border-zinc-200 bg-white p-6 transition-colors hover:border-accent-dark/70 dark:border-zinc-800 dark:bg-zinc-900/35 dark:hover:border-accent/60"
          >
            <div>
              <div className="flex items-start justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-lg font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="transition-colors hover:text-accent-dark dark:hover:text-accent"
                    >
                      {project.title}
                    </Link>
                  </h3>
                  {project.status && (
                    <span className="rounded-full border border-accent-dark/30 bg-accent-dark/10 px-2 py-0.5 font-mono text-[11px] text-accent-dark dark:border-accent/30 dark:bg-accent/10 dark:text-accent">
                      {project.status}
                    </span>
                  )}
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  {project.links.github && (
                    <a
                      href={project.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} GitHub repository`}
                      className="text-zinc-500 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100"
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
                      className="text-zinc-500 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100"
                    >
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>

              <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                {project.oneLiner}
              </p>

              <p className="mt-3 font-mono text-xs text-accent-dark dark:text-accent">
                {project.highlight}
              </p>
            </div>

            <div className="mt-6 border-t border-zinc-100 pt-4 dark:border-zinc-800/80">
              <div className="flex flex-wrap gap-1.5">
                {project.stack.slice(0, 5).map((tech) => (
                  <span
                    key={tech}
                    className="rounded border border-zinc-200 bg-zinc-50 px-2 py-0.5 font-mono text-[11px] text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
                  >
                    {tech}
                  </span>
                ))}
                {project.stack.length > 5 && (
                  <span className="px-1 py-0.5 font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                    +{project.stack.length - 5}
                  </span>
                )}
              </div>

              <div className="mt-4 flex items-center justify-between">
                <span className="font-mono text-xs text-zinc-500 dark:text-zinc-500">
                  {project.date}
                </span>
                <Link
                  href={`/projects/${project.slug}`}
                  className="inline-flex items-center gap-1 text-xs font-medium text-zinc-800 transition-colors group-hover:text-accent-dark dark:text-zinc-200 dark:group-hover:text-accent"
                >
                  Case study
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ExternalLink, Github, Info } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { projects, siteConfig } from "@/data/content";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return { title: "Project Not Found" };
  }

  return {
    title: project.title,
    description: project.oneLiner,
    openGraph: {
      title: `${project.title} | ${siteConfig.name}`,
      description: project.oneLiner,
      url: `${siteConfig.url}/projects/${project.slug}`,
    },
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);

  if (index === -1) {
    notFound();
  }

  const project = projects[index];
  const prevProject = index > 0 ? projects[index - 1] : null;
  const nextProject = index < projects.length - 1 ? projects[index + 1] : null;

  return (
    <>
      <Navbar />
      <main
        id="main-content"
        className="mx-auto max-w-3xl px-6 pb-24 pt-12 sm:px-8 sm:pt-16"
      >
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-sm font-medium text-zinc-600 transition-colors hover:text-accent-dark dark:text-zinc-400 dark:hover:text-accent"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to all projects
        </Link>

        <header className="mt-8 border-b border-zinc-200 pb-8 dark:border-zinc-800">
          <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono">
            <span className="text-zinc-500 dark:text-zinc-400">
              {project.date}
            </span>
            {project.status && (
              <span className="rounded-full border border-accent-dark/30 bg-accent-dark/10 px-2.5 py-0.5 text-accent-dark dark:border-accent/30 dark:bg-accent/10 dark:text-accent">
                {project.status}
              </span>
            )}
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-zinc-200 px-2.5 py-0.5 text-zinc-600 dark:border-zinc-800 dark:text-zinc-400"
              >
                {tag}
              </span>
            ))}
          </div>

          <h1 className="mt-4 text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl dark:text-zinc-50">
            {project.title}
          </h1>

          <p className="mt-4 text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
            {project.oneLiner}
          </p>

          <p className="mt-4 font-mono text-sm text-accent-dark dark:text-accent">
            {project.highlight}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            {project.links.demo && (
              <a
                href={project.links.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-accent-dark px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-accent-dark/90 dark:bg-accent dark:text-zinc-950 dark:hover:bg-accent-light"
              >
                Live Demo
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
            {project.links.github && (
              <a
                href={project.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-800 transition-colors hover:border-zinc-400 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-200 dark:hover:border-zinc-600 dark:hover:bg-zinc-900"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                Source Code
              </a>
            )}
          </div>

          {project.links.note && (
            <p className="mt-4 flex items-start gap-2 text-sm text-zinc-500 dark:text-zinc-400">
              <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{project.links.note}</span>
            </p>
          )}
        </header>

        <article className="mt-10 space-y-10">
          <section aria-labelledby="problem-heading">
            <h2
              id="problem-heading"
              className="text-sm font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400"
            >
              The Problem
            </h2>
            <p className="mt-3 leading-relaxed text-zinc-700 dark:text-zinc-300">
              {project.problem}
            </p>
          </section>

          <section aria-labelledby="built-heading">
            <h2
              id="built-heading"
              className="text-sm font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400"
            >
              What I Built
            </h2>
            <ul className="mt-3 space-y-3 text-zinc-700 dark:text-zinc-300">
              {project.built.map((item) => (
                <li key={item} className="flex gap-3 leading-relaxed">
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-dark dark:bg-accent"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="impact-heading">
            <h2
              id="impact-heading"
              className="text-sm font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400"
            >
              Impact &amp; Results
            </h2>
            <ul className="mt-3 space-y-3 text-zinc-700 dark:text-zinc-300">
              {project.impact.map((item) => (
                <li key={item} className="flex gap-3 leading-relaxed">
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-dark dark:bg-accent"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="stack-heading">
            <h2
              id="stack-heading"
              className="text-sm font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400"
            >
              Tech Stack
            </h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-zinc-200 bg-zinc-100 px-3 py-1 font-mono text-xs text-zinc-800 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200"
                >
                  {tech}
                </span>
              ))}
            </div>
          </section>
        </article>

        <nav
          aria-label="Project pagination"
          className="mt-16 grid grid-cols-1 gap-4 border-t border-zinc-200 pt-8 sm:grid-cols-2 dark:border-zinc-800"
        >
          {prevProject ? (
            <Link
              href={`/projects/${prevProject.slug}`}
              className="group rounded-xl border border-zinc-200 p-4 transition-colors hover:border-accent-dark dark:border-zinc-800 dark:hover:border-accent"
            >
              <span className="flex items-center gap-1.5 text-xs font-mono text-zinc-500 dark:text-zinc-400">
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                Previous
              </span>
              <span className="mt-1 block font-medium text-zinc-900 group-hover:text-accent-dark dark:text-zinc-100 dark:group-hover:text-accent">
                {prevProject.title}
              </span>
            </Link>
          ) : (
            <div />
          )}

          {nextProject ? (
            <Link
              href={`/projects/${nextProject.slug}`}
              className="group rounded-xl border border-zinc-200 p-4 text-left transition-colors hover:border-accent-dark sm:text-right dark:border-zinc-800 dark:hover:border-accent"
            >
              <span className="flex items-center gap-1.5 text-xs font-mono text-zinc-500 sm:justify-end dark:text-zinc-400">
                Next
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <span className="mt-1 block font-medium text-zinc-900 group-hover:text-accent-dark dark:text-zinc-100 dark:group-hover:text-accent">
                {nextProject.title}
              </span>
            </Link>
          ) : (
            <div />
          )}
        </nav>
      </main>
      <Footer />
    </>
  );
}

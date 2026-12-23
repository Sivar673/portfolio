import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ProjectBody, ProjectLinks } from "@/components/ProjectBody";
import { BrokerPlayground } from "@/components/BrokerPlayground";
import { StatusTag } from "@/components/ui/Primitives";
import { Frame } from "@/components/ui/Section";
import { projects, siteConfig } from "@/data/content";
import { getCodeId, getDomain } from "@/lib/projects";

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

  const pagerLink =
    "group rounded-md border border-line bg-panel p-5 transition-colors hover:border-line-strong";

  return (
    <>
      <Navbar />
      <main id="main-content">
        <Frame className="pb-24 pt-10 sm:pt-14">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 py-2 text-sm text-muted transition-colors hover:text-fg"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            All projects
          </Link>

          <div className="mt-8 grid gap-x-14 gap-y-12 lg:grid-cols-12">
            <header className="lg:col-span-5">
              <div className="lg:sticky lg:top-28">
                <p className="label text-subtle">
                  <span className="text-accent">{getCodeId(project)}</span>{" "}
                  {"//"} {getDomain(project)}
                </p>
                <h1 className="mt-5 text-4xl font-normal leading-[1.08] tracking-tight [text-wrap:wrap] sm:text-5xl">
                  {project.title}
                </h1>
                <p className="mt-5 text-lg leading-relaxed text-muted">
                  {project.oneLiner}
                </p>
                <div className="mb-8 mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
                  <span className="label text-subtle">{project.date}</span>
                  {project.status && <StatusTag status={project.status} />}
                  <span className="label text-subtle">
                    {project.tags.join(" + ")}
                  </span>
                </div>
                <ProjectLinks project={project} />
              </div>
            </header>

            <article className="min-w-0 lg:col-span-7">
              <ProjectBody project={project} headingLevel="h2" />
            </article>
          </div>

          {project.slug === "jarvis" && (
            <section aria-labelledby="playground-heading" className="mt-20 border-t border-line pt-12">
              <p className="label text-subtle">
                <span className="text-accent">LIVE</span> {"//"} Permission broker
              </p>
              <h2 id="playground-heading" className="mb-10 mt-4 text-3xl tracking-tight">
                Try to talk Jarvis into something.
              </h2>
              <BrokerPlayground />
            </section>
          )}

          <nav
            aria-label="Project pagination"
            className="mt-16 grid gap-4 sm:grid-cols-2"
          >
            {prevProject ? (
              <Link href={`/projects/${prevProject.slug}`} className={pagerLink}>
                <span className="flex items-center gap-2 text-sm text-subtle">
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  Previous
                </span>
                <span className="mt-2 block text-lg tracking-tight transition-colors group-hover:text-accent">
                  {prevProject.title}
                </span>
              </Link>
            ) : (
              <div className="hidden sm:block" />
            )}
            {nextProject && (
              <Link
                href={`/projects/${nextProject.slug}`}
                className={`${pagerLink} sm:text-right`}
              >
                <span className="flex items-center gap-2 text-sm text-subtle sm:justify-end">
                  Next
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <span className="mt-2 block text-lg tracking-tight transition-colors group-hover:text-accent">
                  {nextProject.title}
                </span>
              </Link>
            )}
          </nav>
        </Frame>
      </main>
      <Footer />
    </>
  );
}

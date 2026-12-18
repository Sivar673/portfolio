import { ExternalLink, Github, Info } from "lucide-react";
import type { Project } from "@/data/content";
import { Chip, EmphasizeMetrics, MetricRow } from "./ui/Primitives";
import { SystemDiagram } from "./ui/SystemDiagram";

export function ProjectLinks({ project }: { project: Project }) {
  const { demo, github, note } = project.links;
  return (
    <>
      {(demo || github) && (
        <div className="flex flex-wrap gap-3">
          {demo && (
            <a
              href={demo}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              Live demo
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}
          {github && (
            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost"
            >
              <Github className="h-3.5 w-3.5" aria-hidden="true" />
              Source code
            </a>
          )}
        </div>
      )}
      {note && (
        <p className="mt-4 flex items-start gap-2 text-sm text-muted">
          <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          {note}
        </p>
      )}
    </>
  );
}

/** Full breakdown, shared by the drawer (h3) and the case-study page (h2). */
export function ProjectBody({
  project,
  headingLevel: Heading,
}: {
  project: Project;
  headingLevel: "h2" | "h3";
}) {
  const heading = "label text-subtle";
  const list = [
    { title: "What I built", items: project.built },
    { title: "Impact & results", items: project.impact },
  ];

  return (
    <div className="divide-y divide-line border-y border-line [&>*]:py-8">
      {project.metrics ? (
        <MetricRow metrics={project.metrics} />
      ) : (
        <p className="text-lg tracking-tight">{project.highlight}</p>
      )}

      <section>
        <Heading className={heading}>The problem</Heading>
        <p className="mt-4 leading-relaxed text-muted">
          <EmphasizeMetrics text={project.problem} />
        </p>
      </section>

      {project.architecture && (
        <section>
          <Heading className={heading}>Architecture</Heading>
          <div className="mt-4 rounded-md border border-line bg-well/60 p-4 sm:p-6">
            <SystemDiagram stages={project.architecture} />
          </div>
        </section>
      )}

      {list.map(({ title, items }) => (
        <section key={title}>
          <Heading className={heading}>{title}</Heading>
          <ul className="mt-4 space-y-4">
            {items.map((item) => (
              <li key={item} className="flex gap-4 leading-relaxed text-muted">
                <span
                  aria-hidden="true"
                  className="mt-[0.65em] h-1.5 w-1.5 shrink-0 bg-accent"
                />
                <span>
                  <EmphasizeMetrics text={item} />
                </span>
              </li>
            ))}
          </ul>
        </section>
      ))}

      <section>
        <Heading className={heading}>Stack</Heading>
        <div className="mt-4 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <Chip key={tech}>{tech}</Chip>
          ))}
        </div>
      </section>
    </div>
  );
}

import { projects, type Project } from "@/data/content";

export function getCodeId(project: Project): string {
  if (project.codeId) return project.codeId;
  const position = projects.findIndex((p) => p.slug === project.slug) + 1;
  return `SYS-${String(position).padStart(2, "0")}`;
}

export function getDomain(project: Project): string {
  return project.domain ?? project.tags[0] ?? "Project";
}

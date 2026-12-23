import {
  Boxes,
  BrainCircuit,
  Code2,
  Cpu,
  Layers,
  Server,
  type LucideIcon,
} from "lucide-react";
import { skillCategories } from "@/data/content";
import { Reveal } from "./ui/Reveal";
import { Section } from "./ui/Section";

const ICONS: Record<string, LucideIcon> = {
  Languages: Code2,
  "AI, Agents & Computer Vision": BrainCircuit,
  "Robotics, Edge & GPU": Cpu,
  "Full-Stack & Data": Layers,
  "Infrastructure & DevOps": Server,
};

export function Skills() {
  return (
    <Section id="skills" index="04" label="Stack" title="Technical stack">
      <Reveal className="mt-12 border-b border-line">
        {skillCategories.map((group) => {
          const Icon = ICONS[group.category] ?? Boxes;
          return (
            <div
              key={group.category}
              className="group grid gap-x-14 gap-y-6 border-t border-line py-8 lg:grid-cols-12"
            >
              <div className="flex items-start gap-4 lg:col-span-4">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-line bg-panel text-muted transition-colors duration-300 group-hover:border-accent/60 group-hover:text-accent">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <h3 className="pt-1 text-lg leading-snug tracking-tight">
                  {group.category}
                </h3>
              </div>
              <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-sm sm:grid-cols-3 lg:col-span-8 lg:grid-cols-4">
                {group.items.map((skill) => (
                  <li
                    key={skill}
                    className="flex min-h-12 items-center rounded-sm bg-panel px-3.5 py-2.5 text-sm leading-snug text-muted shadow-[0_0_0_1px_var(--line)] transition-colors hover:bg-well hover:text-fg"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </Reveal>
    </Section>
  );
}

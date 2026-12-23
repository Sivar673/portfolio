import { existsSync } from "node:fs";
import path from "node:path";
import { ArrowRight, FileDown, Github, Linkedin } from "lucide-react";
import { experience, projects, siteConfig } from "@/data/content";
import { HeroCore } from "./hud/HeroCore";
import { HudField } from "./hud/HudField";
import { LocalTime, Typewriter } from "./hud/Readouts";
import { Magnetic } from "./ui/Magnetic";
import { Frame } from "./ui/Section";

const profileLink =
  "inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-fg";

// Drop a square photo at public/me.jpg and it appears inside the Arc Core.
const photo = existsSync(path.join(process.cwd(), "public", "me.jpg")) ? "/me.jpg" : undefined;

export function Hero() {
  const readouts = [
    { label: "Now", value: `${experience[0].organization} // Applied AI` },
    { label: "School", value: "UNC '28 // CS + Stats" },
    { label: "Shipped", value: `${projects.length} projects` },
    { label: "Status", value: "Open to roles" },
  ];

  return (
    <section aria-labelledby="hero-heading" className="relative overflow-hidden">
      <HudField className="absolute inset-0 h-full w-full" />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(46rem_34rem_at_78%_42%,rgb(var(--accent)/0.12),transparent_70%)]"
      />
      <Frame className="grid items-center gap-12 py-14 sm:py-20 lg:min-h-[calc(100dvh-4rem)] lg:grid-cols-12 lg:gap-10 lg:py-16">
        <div className="animate-rise lg:col-span-7">
          <p className="label inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 text-muted max-sm:tracking-normal">
            <span aria-hidden="true" className="relative h-1.5 w-1.5 shrink-0 bg-accent">
              <span className="absolute inset-0 bg-accent motion-safe:animate-ping" />
            </span>
            <span className="text-accent">SYS.ONLINE</span>
            <span aria-hidden="true">{"//"}</span>
            <span>{siteConfig.location}</span>
            <span aria-hidden="true">{"//"}</span>
            <LocalTime timeZone={siteConfig.timeZone} />
          </p>

          <h1
            id="hero-heading"
            className="mt-7 font-hud text-[3.2rem] font-semibold uppercase leading-[0.95] tracking-[-0.01em] sm:text-7xl xl:text-[5.5rem]"
          >
            {siteConfig.greeting}
          </h1>
          <p className="mt-5 max-w-xl text-xl leading-snug tracking-tight text-fg sm:text-2xl">
            {siteConfig.intro}
          </p>
          <p className="mt-5 max-w-xl leading-relaxed text-muted">{siteConfig.introDetail}</p>

          <p className="mt-6 font-mono text-sm text-muted">
            <span className="text-accent">currently</span> <span aria-hidden="true">▸</span>{" "}
            <Typewriter phrases={siteConfig.currently} />
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <Magnetic>
              <a href="#projects" className="btn-primary">
                See what I&apos;ve built
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </Magnetic>
            <Magnetic>
              <a href={siteConfig.resumePath} download className="btn-ghost">
                <FileDown className="h-3.5 w-3.5" aria-hidden="true" />
                Resume PDF
              </a>
            </Magnetic>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <a href={siteConfig.githubUrl} target="_blank" rel="noopener noreferrer" className={profileLink}>
              <Github className="h-4 w-4" aria-hidden="true" />
              GitHub
            </a>
            <a href={siteConfig.linkedinUrl} target="_blank" rel="noopener noreferrer" className={profileLink}>
              <Linkedin className="h-4 w-4" aria-hidden="true" />
              LinkedIn
            </a>
            <span className="hidden text-sm text-subtle sm:inline">
              Press{" "}
              <kbd className="rounded-sm border border-line-strong px-1.5 py-0.5 font-mono text-xs text-fg">/</kbd>{" "}
              to open my terminal
            </span>
          </div>
        </div>

        <div className="min-w-0 animate-rise [animation-delay:120ms] lg:col-span-5">
          <HeroCore readouts={readouts} photo={photo} />
        </div>
      </Frame>
    </section>
  );
}

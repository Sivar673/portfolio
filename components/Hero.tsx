import { ArrowRight, FileDown, Github, Linkedin } from "lucide-react";
import { siteConfig } from "@/data/content";
import { HeroModule } from "./HeroModule";
import { Frame } from "./ui/Section";

const profileLink =
  "inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-fg";

export function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="relative overflow-hidden">
      <div aria-hidden="true" className="dot-matrix absolute inset-0" />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(50rem_36rem_at_82%_20%,rgb(var(--accent)/0.11),transparent_70%)]"
      />
      <Frame className="grid items-center gap-14 py-14 sm:py-20 lg:min-h-[calc(100dvh-4rem)] lg:grid-cols-12 lg:gap-10 lg:py-16">
        <div className="animate-rise lg:col-span-6">
          <p className="label inline-flex items-center gap-2.5 rounded-sm border border-line-strong bg-canvas px-3 py-2 text-muted max-sm:tracking-normal">
            <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 bg-accent" />
            {siteConfig.availability}
          </p>

          <h1
            id="hero-heading"
            className="mt-8 text-[2.6rem] font-normal leading-[1.04] tracking-[-0.035em] sm:text-6xl lg:text-5xl xl:text-6xl"
          >
            {siteConfig.name}
            <span className="mt-2 block text-subtle [text-wrap:wrap]">{siteConfig.tagline}</span>
          </h1>

          <p className="mt-7 max-w-lg leading-relaxed text-muted sm:text-lg sm:leading-relaxed">
            {siteConfig.subheadline}
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#projects" className="btn-primary">
              View projects
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a href={siteConfig.resumePath} download className="btn-ghost">
              <FileDown className="h-3.5 w-3.5" aria-hidden="true" />
              Resume PDF
            </a>
          </div>

          <div className="mt-8 flex gap-6">
            <a
              href={siteConfig.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={profileLink}
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              GitHub
            </a>
            <a
              href={siteConfig.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={profileLink}
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
              LinkedIn
            </a>
          </div>
        </div>

        <div className="min-w-0 animate-rise [animation-delay:120ms] lg:col-span-6">
          <HeroModule />
        </div>
      </Frame>
    </section>
  );
}

import { siteConfig } from "@/data/content";
import { Frame, FrameTicks } from "./ui/Section";

export function Footer() {
  const year = new Date().getFullYear();
  const link = "py-2 transition-colors hover:text-fg";

  return (
    <footer className="border-t border-line">
      <Frame className="flex flex-col justify-between gap-5 py-8 text-sm text-subtle md:flex-row md:items-center">
        <FrameTicks />
        <p>
          &copy; {year} {siteConfig.name}. Built with Next.js &amp; Tailwind CSS.
        </p>
        <div className="flex flex-wrap gap-x-6">
          <a href={`mailto:${siteConfig.email}`} className={link}>
            Email
          </a>
          <a
            href={siteConfig.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={link}
          >
            GitHub
          </a>
          <a
            href={siteConfig.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={link}
          >
            LinkedIn
          </a>
          <a href={siteConfig.resumePath} download className={link}>
            Resume
          </a>
        </div>
      </Frame>
    </footer>
  );
}

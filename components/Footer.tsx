import { siteConfig } from "@/data/content";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-zinc-200 py-8 dark:border-zinc-800/80">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-6 text-xs text-zinc-500 sm:flex-row sm:px-8 dark:text-zinc-400">
        <p>
          &copy; {year} {siteConfig.name}. Built with Next.js &amp; Tailwind CSS.
        </p>
        <div className="flex items-center gap-5">
          <a
            href={`mailto:${siteConfig.email}`}
            className="transition-colors hover:text-zinc-950 dark:hover:text-zinc-100"
          >
            Email
          </a>
          <a
            href={siteConfig.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-zinc-950 dark:hover:text-zinc-100"
          >
            GitHub
          </a>
          <a
            href={siteConfig.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-zinc-950 dark:hover:text-zinc-100"
          >
            LinkedIn
          </a>
          <a
            href={siteConfig.resumePath}
            download
            className="transition-colors hover:text-zinc-950 dark:hover:text-zinc-100"
          >
            Resume
          </a>
        </div>
      </div>
    </footer>
  );
}

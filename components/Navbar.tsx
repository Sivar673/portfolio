"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { FileDown, Menu, X } from "lucide-react";
import { navLinks, siteConfig } from "@/data/content";
import { EASE } from "@/lib/motion";
import { ThemeToggle } from "./ThemeToggle";
import { ScrollProgress } from "./ui/ScrollProgress";

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [activeSection, setActiveSection] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!isHome) {
      setActiveSection(pathname.startsWith("/projects") ? "projects" : "");
      return;
    }

    // A section is active while it crosses a line just above mid-screen.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const { id } = entry.target;
          setActiveSection((current) =>
            entry.isIntersecting ? id : current === id ? "" : current
          );
        }
      },
      { rootMargin: "-40% 0px -59% 0px" }
    );

    for (const link of navLinks) {
      const section = document.getElementById(link.id);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, [isHome, pathname]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const hrefFor = (id: string) => (isHome ? `#${id}` : `/#${id}`);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-canvas/80 backdrop-blur-md">
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 max-w-frame items-center justify-between px-5 sm:px-8 md:grid md:grid-cols-[1fr_auto_1fr] lg:px-12"
      >
        <Link
          href="/"
          className="inline-flex items-center gap-3 justify-self-start font-mono text-xs uppercase tracking-widest"
        >
          <span aria-hidden="true" className="relative h-2 w-2 bg-accent">
            <span className="absolute inset-0 bg-accent motion-safe:animate-ping motion-safe:[animation-duration:2.4s]" />
          </span>
          {siteConfig.name}
        </Link>

        <div className="hidden h-full items-stretch md:flex">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <Link
                key={link.id}
                href={hrefFor(link.id)}
                aria-current={isActive ? "location" : undefined}
                className={`relative flex items-center px-4 text-sm transition-colors focus-visible:-outline-offset-2 ${
                  isActive ? "text-fg" : "text-muted hover:text-fg"
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active"
                    transition={{ duration: 0.4, ease: EASE }}
                    className="absolute inset-x-4 -bottom-px h-px bg-accent"
                  />
                )}
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-2 justify-self-end">
          <ThemeToggle />
          <a
            href={siteConfig.resumePath}
            download
            className="btn-solid hidden !h-9 !px-4 md:inline-flex"
          >
            Resume
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((value) => !value)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded border border-line text-muted transition-colors hover:border-line-strong hover:text-fg md:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>
      <ScrollProgress />

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: EASE }}
            className="absolute inset-x-0 top-full border-y border-line bg-canvas px-5 pb-5 md:hidden"
          >
            <div className="divide-y divide-line">
              {navLinks.map((link) => (
                <Link
                  key={link.id}
                  href={hrefFor(link.id)}
                  onClick={() => setMobileOpen(false)}
                  className={`block py-4 text-lg tracking-tight ${
                    activeSection === link.id ? "text-accent" : "text-fg"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>
            <a
              href={siteConfig.resumePath}
              download
              onClick={() => setMobileOpen(false)}
              className="btn-solid mt-3 w-full"
            >
              <FileDown className="h-3.5 w-3.5" aria-hidden="true" />
              Download resume
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

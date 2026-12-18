"use client";

import { motion } from "framer-motion";
import { ArrowDownRight, FileDown, Mail } from "lucide-react";
import { siteConfig } from "@/data/content";

export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="flex min-h-[calc(100vh-4rem)] flex-col justify-center py-20 sm:py-28"
    >
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="max-w-3xl"
      >
        <p className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-3.5 py-1 font-mono text-xs text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-400">
          <span
            className="h-2 w-2 rounded-full bg-accent-dark dark:bg-accent"
            aria-hidden="true"
          />
          UNC Chapel Hill &apos;28 &middot; Applied AI &amp; Modeling @ SAS
        </p>

        <h1
          id="hero-heading"
          className="mt-6 text-4xl font-semibold tracking-tight text-zinc-950 sm:text-6xl dark:text-zinc-50"
        >
          {siteConfig.name}
        </h1>

        <p className="mt-4 text-xl font-medium tracking-tight text-accent-dark sm:text-2xl dark:text-accent">
          {siteConfig.tagline}
        </p>

        <p className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-600 sm:text-lg dark:text-zinc-400">
          {siteConfig.subheadline}
        </p>

        <div className="mt-9 flex flex-wrap items-center gap-3">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 rounded-lg bg-accent-dark px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent-dark/90 dark:bg-accent dark:text-zinc-950 dark:hover:bg-accent-light"
          >
            View Projects
            <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
          </a>

          <a
            href={siteConfig.resumePath}
            download
            className="inline-flex items-center gap-2 rounded-lg border border-zinc-300 bg-white px-5 py-2.5 text-sm font-medium text-zinc-900 transition-colors hover:border-zinc-400 hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-900/50 dark:text-zinc-100 dark:hover:border-zinc-600 dark:hover:bg-zinc-900"
          >
            <FileDown className="h-4 w-4" aria-hidden="true" />
            Resume
          </a>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-lg border border-transparent px-4 py-2.5 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-200/70 hover:text-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-900 dark:hover:text-zinc-50"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            Contact
          </a>
        </div>
      </motion.div>
    </section>
  );
}

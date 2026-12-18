"use client";

import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { aboutContent, experience, siteConfig } from "@/data/content";

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-t border-zinc-200 py-24 dark:border-zinc-800/80"
    >
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="font-mono text-xs uppercase tracking-wider text-accent-dark dark:text-accent">
            01 / About
          </p>
          <h2
            id="about-heading"
            className="mt-3 text-2xl font-semibold tracking-tight text-zinc-950 sm:text-3xl dark:text-zinc-50"
          >
            {aboutContent.heading}
          </h2>

          <div className="mt-6 space-y-4 text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-400">
            {aboutContent.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-8 rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900/40">
            <div className="flex items-start gap-3">
              <GraduationCap
                className="mt-0.5 h-5 w-5 shrink-0 text-accent-dark dark:text-accent"
                aria-hidden="true"
              />
              <div>
                <h3 className="text-sm font-semibold text-zinc-950 dark:text-zinc-50">
                  {siteConfig.education.school}
                </h3>
                <p className="mt-0.5 text-sm text-zinc-700 dark:text-zinc-300">
                  {siteConfig.education.degree}
                </p>
                <p className="mt-0.5 font-mono text-xs text-zinc-500 dark:text-zinc-400">
                  {siteConfig.education.graduation}
                </p>
                <p className="mt-3 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                  Coursework: {siteConfig.education.coursework.join(" · ")}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <h3 className="font-mono text-xs uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            Experience Timeline
          </h3>

          <ol className="mt-6 space-y-8 border-l border-zinc-200 pl-6 dark:border-zinc-800">
            {experience.map((item, idx) => (
              <motion.li
                key={`${item.organization}-${item.role}`}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="relative"
              >
                <span
                  className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-zinc-50 bg-accent-dark dark:border-zinc-950 dark:bg-accent"
                  aria-hidden="true"
                />

                <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                  <h4 className="text-base font-semibold text-zinc-950 dark:text-zinc-50">
                    {item.role}{" "}
                    <span className="font-normal text-zinc-500 dark:text-zinc-400">
                      — {item.organization}
                    </span>
                  </h4>
                  <span className="shrink-0 font-mono text-xs text-zinc-500 dark:text-zinc-400">
                    {item.period}
                  </span>
                </div>

                <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                  {item.location}
                </p>

                <ul className="mt-3 space-y-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {item.highlights.map((bullet) => (
                    <li key={bullet} className="flex gap-2.5">
                      <span
                        className="mt-2 h-1 w-1 shrink-0 rounded-full bg-zinc-400 dark:bg-zinc-600"
                        aria-hidden="true"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {item.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-zinc-200 bg-zinc-100 px-2 py-0.5 font-mono text-[11px] text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { offTheClock } from "@/data/content";
import { EASE } from "@/lib/motion";

/** Personal cards that flip on hover, focus or tap. */
export function OffTheClock() {
  const [flipped, setFlipped] = useState<string | null>(null);

  return (
    <div className="mt-20">
      <p className="label text-subtle">
        <span className="text-accent">OFF.DUTY</span> {"//"} The parts that aren&apos;t on my resume
      </p>
      <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {offTheClock.map((card, i) => {
          const isOpen = flipped === card.code;
          return (
            <motion.li
              key={card.code}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.06, ease: EASE }}
              className="[perspective:1000px]"
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setFlipped(isOpen ? null : card.code)}
                onMouseEnter={() => setFlipped(card.code)}
                onMouseLeave={() => setFlipped((c) => (c === card.code ? null : c))}
                className="group relative block h-56 w-full text-left [transform-style:preserve-3d] focus-visible:outline-offset-4"
              >
                <span
                  className="absolute inset-0 transition-transform duration-500 ease-crisp [transform-style:preserve-3d] motion-reduce:transition-none"
                  style={{ transform: isOpen ? "rotateY(180deg)" : "none" }}
                >
                  <span className="reticle absolute inset-0 flex flex-col justify-between rounded-sm border border-line bg-panel p-5 [backface-visibility:hidden]">
                    <span className="label text-accent">{card.code}</span>
                    <span>
                      <span className="block font-hud text-xl font-semibold uppercase leading-tight tracking-wide">
                        {card.title}
                      </span>
                      <span className="mt-2 block text-sm leading-snug text-muted">{card.teaser}</span>
                    </span>
                    <span className="label text-subtle">Tap to open</span>
                  </span>
                  <span className="absolute inset-0 flex flex-col rounded-sm border border-accent/50 bg-well p-5 [backface-visibility:hidden] [transform:rotateY(180deg)]">
                    <span className="label text-accent">{card.title}</span>
                    <span className="mt-3 block text-sm leading-relaxed text-fg">{card.detail}</span>
                  </span>
                </span>
              </button>
            </motion.li>
          );
        })}
      </ul>
    </div>
  );
}

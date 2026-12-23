"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

/** Live local time, e.g. "3:42 PM". Renders a placeholder until mounted. */
export function LocalTime({ timeZone }: { timeZone: string }) {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const id = window.setInterval(() => setNow(new Date()), 15_000);
    return () => window.clearInterval(id);
  }, []);

  const text = now
    ? now.toLocaleTimeString("en-US", { timeZone, hour: "numeric", minute: "2-digit" })
    : "--:--";
  return (
    <time dateTime={now?.toISOString()} className="tabular-nums" suppressHydrationWarning>
      {text}
    </time>
  );
}

/** Types each phrase, holds it, deletes it, moves on. Static when motion is reduced. */
export function Typewriter({ phrases }: { phrases: readonly string[] }) {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [length, setLength] = useState(phrases[0]?.length ?? 0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reduce) {
      const id = window.setInterval(() => setIndex((i) => (i + 1) % phrases.length), 3500);
      return () => window.clearInterval(id);
    }
    const phrase = phrases[index];
    let delay = deleting ? 28 : 55;
    if (!deleting && length === phrase.length) delay = 2200;
    if (deleting && length === 0) delay = 300;
    const id = window.setTimeout(() => {
      if (!deleting && length === phrase.length) setDeleting(true);
      else if (deleting && length === 0) {
        setDeleting(false);
        setIndex((i) => (i + 1) % phrases.length);
      } else setLength((n) => n + (deleting ? -1 : 1));
    }, delay);
    return () => window.clearTimeout(id);
  }, [deleting, index, length, phrases, reduce]);

  const phrase = phrases[index] ?? "";
  return (
    <>
      <span className="sr-only">{phrases.join(", ")}</span>
      <span aria-hidden="true">
        {reduce ? phrase : phrase.slice(0, length)}
        <span className="ml-0.5 inline-block h-[1em] w-[0.55ch] translate-y-[0.15em] bg-accent motion-safe:animate-[blink_1s_steps(1)_infinite]" />
      </span>
    </>
  );
}

"use client";

import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { SquareTerminal, X } from "lucide-react";
import { experience, offTheClock, projects, siteConfig } from "@/data/content";
import { EASE } from "@/lib/motion";
import { setGlobalArcState } from "./hud/ArcCore";

type Line = { id: number; kind: "in" | "out" | "err" | "sys"; body: ReactNode };

const COMMANDS = [
  "help", "whoami", "projects", "open", "experience", "now", "life",
  "jarvis", "resume", "email", "socials", "theme", "clear", "exit",
] as const;

const linkClass = "text-accent underline decoration-accent/40 underline-offset-2 hover:decoration-accent";

function A({ href, children }: { href: string; children: ReactNode }) {
  const external = href.startsWith("http");
  return (
    <a href={href} className={linkClass} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      {children}
    </a>
  );
}

function Rows({ rows }: { rows: [ReactNode, ReactNode][] }) {
  return (
    <div className="grid grid-cols-[max-content_1fr] gap-x-4 gap-y-0.5">
      {rows.map(([a, b], i) => (
        <div key={i} className="contents">
          <span className="text-accent">{a}</span>
          <span className="text-muted">{b}</span>
        </div>
      ))}
    </div>
  );
}

export function Terminal() {
  const router = useRouter();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [lines, setLines] = useState<Line[]>([]);
  const history = useRef<string[]>([]);
  const cursor = useRef(-1);
  const nextId = useRef(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);

  const print = useCallback((kind: Line["kind"], body: ReactNode) => {
    setLines((prev) => [...prev.slice(-80), { id: nextId.current++, kind, body }]);
  }, []);

  const greet = useCallback(() => {
    setLines([]);
    print("sys", <>rithish.sh v1.0 // type <span className="text-accent">help</span> to see what I can do.</>);
  }, [print]);

  const show = useCallback(() => {
    setOpen(true);
    setGlobalArcState("LISTENING");
  }, []);
  const hide = useCallback(() => {
    setOpen(false);
    setGlobalArcState("IDLE");
    launcherRef.current?.focus();
  }, []);

  useEffect(() => {
    if (lines.length === 0) greet();
  }, [greet, lines.length]);

  useEffect(() => {
    const onKey = (event: globalThis.KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const typing = target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable);
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (open) hide();
        else show();
      } else if (event.key === "/" && !typing && !open) {
        event.preventDefault();
        show();
      } else if (event.key === "Escape" && open) {
        hide();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [hide, open, show]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight });
  }, [lines]);

  const goToSection = (id: string) => {
    if (pathname === "/") document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    else router.push(`/#${id}`);
  };

  const run = (raw: string) => {
    const text = raw.trim();
    print("in", text);
    if (!text) return;
    history.current = [text, ...history.current].slice(0, 50);
    cursor.current = -1;

    const [cmd, ...args] = text.split(/\s+/);
    const arg = args.join(" ").toLowerCase();

    if (/^sudo$/i.test(cmd) || /^rm$/i.test(cmd)) {
      setGlobalArcState("KILL_SWITCH");
      window.setTimeout(() => setGlobalArcState("LISTENING"), 1600);
      print("err", <>Refused. That&apos;s a never-tier action. Jarvis wouldn&apos;t run it either.</>);
      return;
    }

    setGlobalArcState("THINKING");
    window.setTimeout(() => setGlobalArcState("LISTENING"), 450);

    switch (cmd.toLowerCase()) {
      case "help":
        print("out", (
          <Rows rows={[
            ["whoami", "the short version of me"],
            ["projects", "everything I've built"],
            ["open <name>", "open a project, e.g. open jarvis"],
            ["experience", "where I've worked"],
            ["now", "what I'm up to right now"],
            ["life", "the stuff that isn't on my resume"],
            ["jarvis", "try Jarvis's permission broker"],
            ["resume", "download my resume"],
            ["email", "copy my email address"],
            ["socials", "GitHub and LinkedIn"],
            ["theme", "switch light and dark"],
            ["clear", "clear the screen"],
          ]} />
        ));
        break;
      case "whoami":
        print("out", <>{siteConfig.greeting} {siteConfig.intro} {siteConfig.introDetail}</>);
        break;
      case "ls":
      case "projects":
        print("out", (
          <Rows rows={projects.map((p) => [p.slug, p.oneLiner] as [ReactNode, ReactNode])} />
        ));
        print("sys", <>Try <span className="text-accent">open {projects[1]?.slug ?? projects[0].slug}</span></>);
        break;
      case "cd":
      case "cat":
      case "open": {
        const match = projects.find((p) => p.slug === arg || p.slug.startsWith(arg) || p.title.toLowerCase().startsWith(arg));
        if (!arg) print("err", "Open what? Try: open jarvis");
        else if (!match) print("err", `No project called "${arg}". Type projects to see the list.`);
        else {
          setGlobalArcState("EXECUTING");
          print("out", <>Opening <span className="text-accent">{match.title}</span>…</>);
          router.push(`/projects/${match.slug}`);
        }
        break;
      }
      case "experience":
        print("out", (
          <Rows rows={experience.map((e) => [e.period, `${e.role}, ${e.organization} (${e.location})`] as [ReactNode, ReactNode])} />
        ));
        break;
      case "now":
        print("out", <ul className="space-y-0.5">{siteConfig.currently.map((c) => <li key={c}>▸ {c}</li>)}</ul>);
        break;
      case "life":
        print("out", (
          <Rows rows={offTheClock.map((c) => [c.title, c.teaser] as [ReactNode, ReactNode])} />
        ));
        break;
      case "jarvis":
        print("out", "Taking you to the live permission broker. Try asking it to read your SSH key.");
        goToSection("jarvis-demo");
        break;
      case "resume":
        print("out", <>Here you go: <A href={siteConfig.resumePath}>resume.pdf</A></>);
        window.open(siteConfig.resumePath, "_blank", "noopener");
        break;
      case "email":
      case "contact":
        navigator.clipboard?.writeText(siteConfig.email).then(
          () => print("out", <>Copied <span className="text-accent">{siteConfig.email}</span> to your clipboard.</>),
          () => print("out", <>Email me at <A href={`mailto:${siteConfig.email}`}>{siteConfig.email}</A></>)
        );
        break;
      case "socials":
      case "github":
      case "linkedin":
        print("out", <Rows rows={[["GitHub", <A key="g" href={siteConfig.githubUrl}>{siteConfig.githubUrl.replace("https://", "")}</A>], ["LinkedIn", <A key="l" href={siteConfig.linkedinUrl}>{siteConfig.linkedinUrl.replace("https://", "")}</A>]]} />);
        break;
      case "theme": {
        const dark = !document.documentElement.classList.contains("dark");
        document.documentElement.classList.toggle("dark", dark);
        try {
          localStorage.setItem("theme", dark ? "dark" : "light");
        } catch {
          // storage may be unavailable
        }
        print("out", `Switched to ${dark ? "dark" : "light"} mode.`);
        break;
      }
      case "clear":
        greet();
        break;
      case "exit":
        hide();
        break;
      case "hello":
      case "hi":
      case "hey":
        print("out", "Hey! Type help, or just look around. Thanks for stopping by.");
        break;
      default:
        print("err", `command not found: ${cmd}. Type help.`);
    }
  };

  const complete = () => {
    const [cmd, ...rest] = input.split(" ");
    if (rest.length === 0) {
      const hit = COMMANDS.find((c) => c.startsWith(cmd.toLowerCase()));
      if (hit) setInput(hit + (hit === "open" ? " " : ""));
    } else if (cmd === "open") {
      const hit = projects.find((p) => p.slug.startsWith(rest.join(" ").toLowerCase()));
      if (hit) setInput(`open ${hit.slug}`);
    }
  };

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      run(input);
      setInput("");
    } else if (event.key === "Tab") {
      event.preventDefault();
      complete();
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      cursor.current = Math.min(cursor.current + 1, history.current.length - 1);
      setInput(history.current[cursor.current] ?? "");
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      cursor.current = Math.max(cursor.current - 1, -1);
      setInput(cursor.current === -1 ? "" : history.current[cursor.current]);
    } else if (event.key === "l" && event.ctrlKey) {
      event.preventDefault();
      greet();
    }
  };

  return (
    <>
      <button
        ref={launcherRef}
        type="button"
        onClick={() => (open ? hide() : show())}
        aria-expanded={open}
        aria-controls="site-terminal"
        aria-label={open ? "Close terminal" : "Open terminal"}
        className="chamfer fixed bottom-5 right-5 z-50 inline-flex h-12 items-center gap-2 border border-accent/50 bg-panel/90 px-4 font-mono text-xs uppercase tracking-wider text-accent shadow-[0_0_30px_-10px_rgb(var(--accent)/0.8)] backdrop-blur-md transition-colors hover:bg-well"
      >
        {open ? <X className="h-4 w-4" aria-hidden="true" /> : <SquareTerminal className="h-4 w-4" aria-hidden="true" />}
        <span className="hidden sm:inline">{open ? "Close" : "Terminal"}</span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            id="site-terminal"
            role="dialog"
            aria-label="Terminal"
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.25, ease: EASE }}
            className="reticle fixed bottom-20 right-3 z-50 flex h-[min(28rem,calc(100dvh-7rem))] w-[min(36rem,calc(100vw-1.5rem))] flex-col border border-line-strong bg-canvas/95 font-mono text-[13px] leading-relaxed shadow-2xl backdrop-blur-xl sm:right-5"
            onClick={() => inputRef.current?.focus()}
          >
            <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
              <span className="label text-subtle">
                <span className="text-accent">rithish@portfolio</span> {"//"} ~
              </span>
              <span className="label text-subtle">esc to close</span>
            </div>
            <div ref={scrollRef} className="flex-1 space-y-2 overflow-y-auto px-4 py-3" aria-live="polite">
              {lines.map((line) => (
                <div
                  key={line.id}
                  className={
                    line.kind === "in" ? "text-fg" : line.kind === "err" ? "text-crimson" : line.kind === "sys" ? "text-subtle" : "text-muted"
                  }
                >
                  {line.kind === "in" ? (
                    <>
                      <span className="text-accent">❯</span> {line.body}
                    </>
                  ) : (
                    line.body
                  )}
                </div>
              ))}
            </div>
            <label className="flex items-center gap-2 border-t border-line px-4 py-3">
              <span className="text-accent" aria-hidden="true">❯</span>
              <span className="sr-only">Command</span>
              <input
                ref={inputRef}
                value={input}
                onChange={(event) => setInput(event.target.value)}
                onKeyDown={onKeyDown}
                spellCheck={false}
                autoComplete="off"
                autoCapitalize="off"
                placeholder="type help"
                className="min-w-0 flex-1 bg-transparent text-base text-fg outline-none placeholder:text-subtle sm:text-[13px]"
              />
            </label>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

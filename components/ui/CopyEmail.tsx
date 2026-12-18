"use client";

import { useEffect, useState } from "react";
import { Check, Copy } from "lucide-react";
import { siteConfig } from "@/data/content";

export function CopyEmail() {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
    } catch {
      // Clipboard blocked: open a draft instead so the click still does something.
      window.location.href = `mailto:${siteConfig.email}`;
    }
  };

  return (
    <div className="flex items-center justify-between gap-3 rounded border border-line-strong bg-canvas py-1.5 pl-4 pr-1.5">
      <a
        href={`mailto:${siteConfig.email}`}
        className="min-w-0 truncate text-[15px] transition-colors hover:text-accent"
      >
        {siteConfig.email}
      </a>
      <button
        type="button"
        onClick={copy}
        aria-label="Copy email address"
        className="btn-solid !h-9 w-24 shrink-0 !px-0"
      >
        {copied ? (
          <Check className="h-3.5 w-3.5" aria-hidden="true" />
        ) : (
          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
        )}
        {copied ? "Copied" : "Copy"}
      </button>
      <span role="status" className="sr-only">
        {copied ? "Email address copied" : ""}
      </span>
    </div>
  );
}

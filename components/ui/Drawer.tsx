"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { EASE } from "@/lib/motion";

interface DrawerProps {
  open: boolean;
  onClose: () => void;
  /** id of the heading that names the dialog */
  labelledBy: string;
  header: ReactNode;
  children: ReactNode;
}

export function Drawer(props: DrawerProps) {
  return <AnimatePresence>{props.open && <Panel {...props} />}</AnimatePresence>;
}

function Panel({ onClose, labelledBy, header, children }: DrawerProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    const opener = document.activeElement as HTMLElement | null;
    const root = document.documentElement;
    const previousOverflow = root.style.overflow;

    // showModal gives us the focus trap, inert background and Escape handling.
    if (dialog && !dialog.open) dialog.showModal();
    root.style.overflow = "hidden";

    return () => {
      dialog?.close();
      root.style.overflow = previousOverflow;
      opener?.focus({ preventScroll: true });
    };
  }, []);

  return (
    <dialog
      ref={ref}
      aria-labelledby={labelledBy}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-hidden bg-transparent p-0 text-fg backdrop:bg-transparent"
    >
      <motion.div
        aria-hidden="true"
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
        className="absolute inset-0 bg-black/70"
      />
      <motion.div
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ duration: 0.45, ease: EASE }}
        className="absolute inset-y-0 right-0 flex w-full max-w-2xl flex-col border-l border-line-strong bg-panel"
      >
        <div className="flex h-14 shrink-0 items-center justify-between gap-4 border-b border-line px-5 sm:px-8">
          {header}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close details"
            className="-mr-2 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded text-muted transition-colors hover:text-fg"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto overscroll-contain px-5 py-8 sm:px-8 sm:py-10">
          {children}
        </div>
      </motion.div>
    </dialog>
  );
}

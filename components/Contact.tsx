"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, FileDown, Github, Linkedin, Send } from "lucide-react";
import { contactContent, siteConfig } from "@/data/content";
import { CopyEmail } from "./ui/CopyEmail";
import { Reveal } from "./ui/Reveal";
import { Frame, FrameTicks } from "./ui/Section";

type FormStatus = "idle" | "submitting" | "success" | "error";

export function Contact() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    // Honeypot check
    if (formData.get("_gotcha")) {
      setStatus("success");
      return;
    }

    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const message = String(formData.get("message") || "").trim();

    if (!name || !email || !message) {
      setStatus("error");
      setErrorMessage("Please fill out all fields before sending.");
      return;
    }

    // Fallback to mailto if Formspree ID is not configured yet
    if (!contactContent.formspreeId) {
      const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
      const body = encodeURIComponent(
        `${message}\n\nFrom: ${name} (${email})`
      );
      window.location.href = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
      setStatus("success");
      form.reset();
      return;
    }

    setStatus("submitting");
    setErrorMessage("");

    try {
      const response = await fetch(
        `https://formspree.io/f/${contactContent.formspreeId}`,
        {
          method: "POST",
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ name, email, message }),
        }
      );

      if (!response.ok) {
        throw new Error("Form submission failed");
      }

      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
      setErrorMessage(
        `Could not send message right now. Please email me directly at ${siteConfig.email}.`
      );
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-line"
    >
      <Frame className="py-20 sm:py-28 lg:py-32">
        <FrameTicks />
        <Reveal className="relative grid overflow-hidden rounded-md border border-line-strong bg-panel lg:grid-cols-2">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(38rem_26rem_at_0%_100%,rgb(var(--accent)/0.16),transparent_70%)]"
          />

          <div className="relative flex flex-col p-6 sm:p-10 lg:p-12">
            <p className="label text-subtle">
              <span className="text-accent">04</span> {"//"} Contact
            </p>
            <h2
              id="contact-heading"
              className="mt-5 text-4xl font-normal leading-[1.08] tracking-tight sm:text-5xl"
            >
              {contactContent.heading}
            </h2>
            <p className="mt-5 max-w-md leading-relaxed text-muted">
              {contactContent.description}
            </p>

            <div className="mt-10 max-w-md lg:mt-auto lg:pt-12">
              <CopyEmail />
              <div className="mt-3 grid grid-cols-2 gap-3">
                <a
                  href={siteConfig.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost"
                >
                  <Github className="h-3.5 w-3.5" aria-hidden="true" />
                  GitHub
                </a>
                <a
                  href={siteConfig.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost"
                >
                  <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
                  LinkedIn
                </a>
              </div>
              <a
                href={siteConfig.resumePath}
                download
                className="btn-ghost mt-3 w-full"
              >
                <FileDown className="h-3.5 w-3.5" aria-hidden="true" />
                Download resume (PDF)
              </a>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="relative border-t border-line p-6 sm:p-10 lg:border-l lg:border-t-0 lg:p-12"
          >
            {/* Hidden honeypot field for spam bots */}
            <input
              type="text"
              name="_gotcha"
              tabIndex={-1}
              autoComplete="off"
              className="hidden"
              aria-hidden="true"
            />

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="text-sm text-muted">
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  placeholder="Jane Doe"
                  className="field"
                />
              </div>
              <div>
                <label htmlFor="contact-email" className="text-sm text-muted">
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="jane@company.com"
                  className="field"
                />
              </div>
            </div>

            <div className="mt-5">
              <label htmlFor="contact-message" className="text-sm text-muted">
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={7}
                required
                placeholder="Tell me about what you are working on..."
                className="field resize-y"
              />
            </div>

            <button
              type="submit"
              disabled={status === "submitting"}
              className="btn-primary mt-6 w-full"
            >
              <Send className="h-3.5 w-3.5" aria-hidden="true" />
              {status === "submitting" ? "Sending..." : "Send message"}
            </button>

            {status === "success" && (
              <p
                role="status"
                className="mt-4 flex items-center gap-2 text-sm text-accent"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                {contactContent.formspreeId
                  ? "Message sent. Thanks for reaching out!"
                  : "Opened your email client with a draft."}
              </p>
            )}

            {status === "error" && (
              <p role="alert" className="mt-4 text-sm text-red-700 dark:text-red-400">
                {errorMessage}
              </p>
            )}
          </form>
        </Reveal>
      </Frame>
    </section>
  );
}

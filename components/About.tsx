import { aboutContent, experience, siteConfig } from "@/data/content";
import { OffTheClock } from "./OffTheClock";
import { Chip, EmphasizeMetrics } from "./ui/Primitives";
import { Reveal } from "./ui/Reveal";
import { Section } from "./ui/Section";

export function About() {
  const { education } = siteConfig;

  return (
    <Section
      id="about"
      index="03"
      label="Experience"
      title={aboutContent.heading}
    >
      <Reveal className="mt-12 grid gap-x-14 gap-y-10 lg:grid-cols-12">
        <div className="grid gap-x-10 gap-y-5 leading-relaxed text-muted md:grid-cols-2 lg:col-span-8">
          {aboutContent.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <div className="border-t border-line-strong pt-5 lg:col-span-4">
          <p className="label text-subtle">Education</p>
          <h3 className="mt-4 text-lg leading-snug tracking-tight">
            {education.school}
          </h3>
          <p className="mt-1 text-sm text-muted">{education.degree}</p>
          <p className="label mt-3 text-subtle">{education.graduation}</p>
          <p className="mt-4 text-sm leading-relaxed text-muted">
            Coursework: {education.coursework.join(", ")}
          </p>
        </div>
      </Reveal>

      <OffTheClock />

      <ol className="mt-20">
        {experience.map((item) => (
          <li key={`${item.organization}-${item.role}`}>
            <Reveal className="group grid gap-x-14 border-t border-line pt-8 transition-colors duration-300 hover:border-line-strong lg:grid-cols-12">
              <div className="lg:col-span-4">
                <div className="lg:sticky lg:top-24 lg:pb-12">
                  <p className="label text-accent">{item.period}</p>
                  <h3 className="mt-4 text-2xl leading-tight tracking-tight">
                    {item.organization}
                  </h3>
                  <p className="mt-1.5 text-[15px]">{item.role}</p>
                  <p className="mt-1 text-sm text-subtle">{item.location}</p>
                </div>
              </div>

              <div className="relative pb-12 pl-6 pt-6 sm:pl-9 lg:col-span-8 lg:pt-0">
                <span
                  aria-hidden="true"
                  className="absolute bottom-8 left-0 top-7 w-px bg-line transition-colors duration-300 group-hover:bg-accent/60 lg:top-1.5"
                />
                <span
                  aria-hidden="true"
                  className="absolute -left-1 top-7 h-[9px] w-[9px] border border-subtle bg-canvas transition-colors duration-300 group-hover:border-accent group-hover:bg-accent lg:top-1.5"
                />
                <p className="text-lg leading-snug tracking-tight">
                  {item.summary}
                </p>
                <ul className="mt-5 space-y-4 leading-relaxed text-muted">
                  {item.highlights.map((highlight) => (
                    <li key={highlight}>
                      <EmphasizeMetrics text={highlight} />
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-wrap gap-1.5">
                  {item.stack.map((tech) => (
                    <Chip key={tech}>{tech}</Chip>
                  ))}
                </div>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}

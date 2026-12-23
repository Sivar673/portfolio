import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BrokerPlayground } from "./BrokerPlayground";
import { Reveal } from "./ui/Reveal";
import { Section } from "./ui/Section";

export function JarvisDemo() {
  return (
    <Section
      id="jarvis-demo"
      index="02"
      label="Live system"
      title="Try to talk Jarvis into something."
      description="Jarvis is my personal assistant. Every action it takes goes through one permission broker first. Pick a request, change the mode, hit the kill switch, and watch it decide. This runs the same checks, in the same order, as the real thing."
      aside={
        <Link href="/projects/jarvis" className="btn-ghost shrink-0">
          How Jarvis works
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      }
    >
      <Reveal className="mt-12">
        <BrokerPlayground />
      </Reveal>
    </Section>
  );
}

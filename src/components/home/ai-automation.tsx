import Link from "next/link";
import { Container, Section } from "@/components/layout/section";
import { Reveal } from "@/components/animations/reveal";
import { SplitText } from "@/components/animations/split-text";
import { ParallaxMedia } from "@/components/animations/parallax-media";
import { AiGuardrails } from "@/components/diagrams/ai-guardrails";
import { TextLink } from "@/components/ui/text-link";
import { images } from "@/data/images";
import { findServiceGroup } from "@/data/services";
import { pad } from "@/lib/utils";

/**
 * The guardrails are the argument. Anyone can promise AI; being specific about
 * what has to be true before it reaches production is the differentiator.
 */
const GUARDRAILS = [
  {
    title: "Evaluated before release",
    body: "A test set and a regression suite, so a prompt change cannot quietly degrade output.",
  },
  {
    title: "Escalation designed in",
    body: "A defined path to a person, with the context needed to take over mid-task.",
  },
  {
    title: "Retrieval over governed content",
    body: "Answers grounded in your approved material, with the source attached.",
  },
  {
    title: "Auditable end to end",
    body: "Inputs, tool calls and decisions logged, so any output can be explained later.",
  },
];

export function AiAutomation() {
  const group = findServiceGroup("ai-automation");
  if (!group) return null;

  return (
    <Section id="ai-automation" tone="light" spacing="lg">
      <Container>
        <div className="grid items-start gap-y-12 lg:grid-cols-12 lg:gap-x-14">
          {/* --- Image, with the position stated over it ------------------ */}
          <Reveal
            variant="fade"
            className="relative lg:col-span-5 lg:sticky lg:top-32"
          >
            <ParallaxMedia
              src={images.circuitry}
              alt="Close detail of computing hardware"
              strength={0.1}
              sizes="(min-width: 1024px) 40vw, 100vw"
              overlay="strong"
              className="aspect-4/5 rounded-3xl"
            >
              <div className="flex h-full flex-col justify-end p-7 sm:p-9">
                <p className="on-dark max-w-sm text-[1.0625rem] leading-relaxed text-white">
                  Applied where judgement repeats and rules are hard to write.
                  Never where the answer cannot be checked.
                </p>
              </div>
            </ParallaxMedia>
          </Reveal>

          {/* --- Argument ------------------------------------------------- */}
          <div className="lg:col-span-7">
            <Reveal as="p" className="eyebrow mb-6 text-brand-700">
              AI &amp; Automation
            </Reveal>

            <SplitText
              as="h2"
              text="AI that holds up under *audit*, not just under demo conditions."
              className="text-display-md text-ink"
            />

            <Reveal as="p" delay={0.12} className="mt-7 max-w-2xl text-lg leading-relaxed text-ink-soft">
              {group.description}
            </Reveal>

            {/* Guardrails: the conditions, not the capabilities. */}
            <div className="mt-12 grid gap-x-10 gap-y-8 sm:grid-cols-2">
              {GUARDRAILS.map((item, i) => (
                <Reveal
                  key={item.title}
                  delay={i * 0.05}
                  className="border-t border-steel-950/10 pt-5"
                >
                  <span className="eyebrow text-brand-600">{pad(i + 1)}</span>
                  <h3 className="mt-3 text-[1.0625rem] font-medium text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-soft">
                    {item.body}
                  </p>
                </Reveal>
              ))}
            </div>

            {/* Where it gets applied, kept subordinate to the guardrails. */}
            <Reveal delay={0.1} className="mt-12">
              <p className="eyebrow mb-4 text-steel-400">Where we apply it</p>
              <ul className="flex flex-wrap gap-2">
                {group.services.map((service) => (
                  <li key={service.slug}>
                    <Link
                      href={`/services#${group.slug}`}
                      className="inline-flex rounded-full border border-steel-950/10 bg-canvas-muted px-3.5 py-1.5 text-[0.8125rem] text-ink-soft transition-colors duration-300 hover:border-brand-500/50 hover:bg-white hover:text-brand-700"
                    >
                      {service.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.14} className="mt-9">
              <TextLink href="/services#ai-automation">
                How we scope an AI engagement
              </TextLink>
            </Reveal>
          </div>
        </div>

        {/* The boundary drawn: where the model sits, and what it cannot do. */}
        <Reveal variant="fade" className="mt-20 sm:mt-24">
          <p className="eyebrow mb-7 text-steel-500">
            One task, bounded — with a person on the other side of the threshold
          </p>
          <AiGuardrails tone="light" />
        </Reveal>
      </Container>
    </Section>
  );
}

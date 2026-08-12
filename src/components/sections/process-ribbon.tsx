import type { ReactNode } from "react";
import { Container, Section, SectionBody, SectionHeader } from "@/components/layout/section";
import { Reveal } from "@/components/animations/reveal";
import { DeliveryFlow } from "@/components/diagrams/delivery-flow";
import { TextLink } from "@/components/ui/text-link";
import { processStages } from "@/data/process";
import { pad } from "@/lib/utils";

/**
 * Condensed view of the delivery method for pages where the full scroll-driven
 * journey would repeat the homepage. Each stage carries its exit condition,
 * which is the part that matters commercially.
 */
export function ProcessRibbon({
  id,
  eyebrow = "Method",
  title = "Every stage names the question it *has to answer*",
  lead,
  aside = <TextLink href="/about#how-we-work">See the full method</TextLink>,
  children,
}: {
  id?: string;
  eyebrow?: string;
  title?: string;
  lead?: string;
  aside?: ReactNode;
  /** Rendered under the stage ribbon — used on the About page for governance. */
  children?: ReactNode;
}) {
  return (
    <Section id={id} tone="muted" spacing="lg" className="scroll-mt-24">
      <Container>
        <SectionHeader
          eyebrow={eyebrow}
          title={title}
          lead={lead}
          aside={aside}
        />

        <SectionBody>
          {/* The gates between the stages are the part that does not fit in a
              card grid, so the drawing carries them. */}
          <Reveal
            variant="fade"
            className="mb-14 [--diagram-surface:var(--color-canvas-muted)] sm:mb-16"
          >
            <DeliveryFlow />
          </Reveal>

          <ol className="grid gap-px overflow-hidden rounded-3xl border border-steel-950/8 bg-steel-950/8 lg:grid-cols-5">
            {processStages.map((stage, i) => (
              <Reveal
                as="li"
                key={stage.id}
                delay={i * 0.05}
                className="flex flex-col bg-white p-7"
              >
                <div className="flex items-baseline justify-between gap-3">
                  <span className="font-mono text-[0.6875rem] text-brand-700">
                    {pad(i + 1)}
                  </span>
                  <span
                    aria-hidden
                    className="h-px flex-1 bg-steel-950/10"
                  />
                </div>

                <h3 className="mt-6 text-[1.0625rem] font-medium text-ink">
                  {stage.name}
                </h3>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-soft">
                  {stage.question}
                </p>

                <p className="mt-auto pt-7">
                  <span className="eyebrow block text-steel-500">Output</span>
                  <span className="mt-2 block text-[0.8125rem] leading-relaxed text-ink-soft/90">
                    {stage.output}
                  </span>
                </p>
              </Reveal>
            ))}
          </ol>

          {children}
        </SectionBody>
      </Container>
    </Section>
  );
}

import { Info } from "lucide-react";
import { Container, Section } from "@/components/layout/section";
import { Reveal } from "@/components/animations/reveal";
import { Counter } from "@/components/animations/counter";
import { MediaFrame } from "@/components/sections/media-frame";
import { images } from "@/data/images";
import { industries } from "@/data/industries";
import { processStages } from "@/data/process";
import { allServices, serviceGroups } from "@/data/services";

/**
 * Only figures that can be substantiated: leadership experience and the shape
 * of our own practice. Client outcome metrics are deliberately absent until
 * there are real ones to publish.
 */
const FIGURES = [
  {
    value: 7,
    suffix: "+",
    label: "Years DevOps engineering",
    detail: "Hands-on pipeline, container and cloud operation in production.",
  },
  {
    value: serviceGroups.length,
    label: "Practice areas",
    detail: "Enterprise platforms, AI, software, cloud, and ongoing support.",
  },
  {
    value: allServices.length,
    label: "Defined services",
    detail: "Each with a stated problem, deliverables and exit condition.",
  },
  {
    value: industries.length,
    label: "Industries covered",
    detail: "Sector-specific process knowledge, not a generic template.",
  },
];

export function Proof() {
  return (
    <Section id="proof" tone="muted" spacing="md">
      <Container>
        <div className="grid gap-y-12 lg:grid-cols-12 lg:gap-x-14">
          <div className="lg:col-span-4">
            <Reveal as="p" className="eyebrow mb-5 text-brand-700">
              What we can state today
            </Reveal>
            <Reveal as="p" delay={0.08} className="max-w-sm text-lg leading-relaxed text-ink-soft">
              Verifiable facts about our own capability, and a{" "}
              {processStages.length}-stage delivery model that names what
              finished looks like at every step.
            </Reveal>

            <Reveal
              variant="fade"
              delay={0.14}
              className="mt-8 flex max-w-sm gap-3 border-l border-steel-950/12 pl-4"
            >
              <Info aria-hidden className="mt-0.5 size-4 shrink-0 text-steel-400" />
              <p className="text-[0.8125rem] leading-relaxed text-steel-500">
                Client outcome figures are not published here yet. When
                engagements complete and clients approve release, measured
                results will replace this note.
              </p>
            </Reveal>

            <MediaFrame
              src={images.officeMeeting}
              aspect="aspect-4/3"
              sizes="(min-width: 1024px) 30vw, 100vw"
              className="mt-10 max-w-sm"
            />
          </div>

          <dl className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:col-span-8 lg:gap-y-12">
            {FIGURES.map((figure, i) => (
              <Reveal key={figure.label} delay={i * 0.06} className="border-t border-steel-950/12 pt-6">
                <dd className="text-display-lg leading-none font-medium tracking-[-0.03em] text-ink">
                  <Counter value={figure.value} suffix={figure.suffix} />
                </dd>
                <dt className="mt-5 text-[1.0625rem] font-medium text-ink">
                  {figure.label}
                </dt>
                <p className="mt-2 max-w-xs text-[0.9375rem] leading-relaxed text-ink-soft">
                  {figure.detail}
                </p>
              </Reveal>
            ))}
          </dl>
        </div>
      </Container>
    </Section>
  );
}

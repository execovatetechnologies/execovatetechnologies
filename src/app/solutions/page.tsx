import { Container, Section, SectionBody, SectionHeader } from "@/components/layout/section";
import { PageHero } from "@/components/layout/page-hero";
import { StackDiagram } from "@/components/solutions/stack-diagram";
import { PlatformStack } from "@/components/diagrams/platform-stack";
import { PatternDiagram } from "@/components/diagrams/pattern-diagram";
import { SchematicCard } from "@/components/diagrams/schematic-card";
import { ProcessRibbon } from "@/components/sections/process-ribbon";
import { Cta } from "@/components/sections/cta";
import { Reveal } from "@/components/animations/reveal";
import { SplitText } from "@/components/animations/split-text";
import { MediaBackdrop } from "@/components/sections/media-backdrop";
import { MediaFrame } from "@/components/sections/media-frame";
import { IconTile } from "@/components/ui/card";
import { TextLink } from "@/components/ui/text-link";
import { referencePatterns, selectionCriteria } from "@/data/solutions";
import { techCategories } from "@/data/technologies";
import { images } from "@/data/images";
import { pageMetadata } from "@/lib/seo";
import { pad } from "@/lib/utils";

export const metadata = pageMetadata({
  title: "Solutions & technology — the stack, and why each layer is in it",
  description:
    "SAP and Oracle, AI and language models, AWS/Azure/GCP, Kubernetes, React and Next.js, Node, Python and FastAPI, Flutter, PostgreSQL — grouped by the job each layer does.",
  path: "/solutions",
});

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Solutions & technology"
        title="A stack is an argument about *trade-offs*"
        lead="Nothing here is a standing preference we apply to every client. Each layer is selected against cost of ownership, the team that will operate it, and what it costs to leave."
        primary={{ label: "Request an architecture review", href: "/contact" }}
        secondary={{ label: "See the practices", href: "/services" }}
        meta={[
          { label: "Layers", value: `${techCategories.length} in the stack` },
          { label: "System of record", value: "SAP · Oracle" },
          { label: "Cloud", value: "AWS · Azure · GCP" },
          { label: "Selection", value: "Per workload" },
        ]}
        image={{ src: images.circuitry, alt: "" }}
      />

      {/* --- The stack --------------------------------------------------- */}
      <Section tone="darker" spacing="lg" id="stack">
        <MediaBackdrop src={images.dataCentre} veil="whisper" desaturate>
          <div className="absolute inset-0 bg-[radial-gradient(56%_48%_at_78%_8%,rgba(112,214,209,0.13),transparent_66%)]" />
          <div className="absolute inset-0 bg-linear-to-b from-[#070c16] via-transparent to-[#070c16]" />
        </MediaBackdrop>

        <Container>
          <SectionHeader
            eyebrow="Technology ecosystem"
            tone="dark"
            title="Read it in the order the decisions get *made*"
            lead="The system of record is chosen first because everything reconciles to it. Presentation comes last, which is the opposite of how most projects are scoped."
          />

          <SectionBody>
            {/* The drawing states the shape; the list underneath carries the
                detail. Both are needed — one is scannable, the other is text. */}
            <Reveal variant="fade" className="mb-14 [--diagram-surface:#070c16]">
              <PlatformStack tone="dark" />
            </Reveal>

            <StackDiagram />

            <Reveal variant="fade" className="mt-12">
              <p className="max-w-2xl text-[0.8125rem] leading-relaxed text-steel-500">
                We integrate with what you already run. Presence on this list
                means we have taken it into production and operated it — not that
                we hold a vendor badge for it.
              </p>
            </Reveal>
          </SectionBody>
        </Container>
      </Section>

      {/* --- Selection criteria ----------------------------------------- */}
      <Section spacing="lg" id="selection">
        <Container>
          <div className="grid gap-y-12 lg:grid-cols-12 lg:gap-x-14">
            <div className="lg:col-span-4">
              <Reveal as="p" className="eyebrow text-brand-700">
                How anything gets chosen
              </Reveal>
              <SplitText
                as="h2"
                text="Five questions, asked *before* the demo"
                className="mt-7 text-title-lg text-ink"
              />
              <Reveal as="p" delay={0.1} className="mt-7 leading-relaxed text-ink-soft">
                Vendor material answers the first one and rarely the rest. These
                are the questions that decide whether a platform is still the
                right call in year three.
              </Reveal>

              <MediaFrame
                src={images.engineeringDrawings}
                aspect="aspect-4/3"
                sizes="(min-width: 1024px) 30vw, 100vw"
                className="mt-11"
              />
            </div>

            <ol className="lg:col-span-8">
              {selectionCriteria.map((criterion, i) => (
                <Reveal
                  as="li"
                  key={criterion.title}
                  delay={i * 0.05}
                  className="group/row border-t border-steel-950/10 py-7 last:border-b"
                >
                  <div className="grid gap-x-10 gap-y-3 sm:grid-cols-12">
                    <div className="flex items-start gap-4 sm:col-span-5">
                      <span className="mt-1.5 font-mono text-[0.6875rem] text-brand-700/70">
                        {pad(i + 1)}
                      </span>
                      <div className="flex items-start gap-3.5">
                        <IconTile icon={criterion.icon} tone="light" size="sm" />
                        <h3 className="mt-1.5 text-[1.0625rem] leading-snug font-medium text-ink">
                          {criterion.title}
                        </h3>
                      </div>
                    </div>
                    <p className="text-[0.9375rem] leading-relaxed text-ink-soft sm:col-span-7">
                      {criterion.body}
                    </p>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
        </Container>
      </Section>

      {/* --- Reference architectures ------------------------------------ */}
      <Section tone="muted" spacing="lg" id="patterns">
        <Container>
          <SectionHeader
            eyebrow="Reference architectures"
            title="Six shapes that cover *most* of the work"
            lead="Described generically, because the pattern is what transfers between organisations. Each drawing is the shape we would start from; the evidence for how they behave in practice is in the case studies."
            aside={<TextLink href="/case-studies">See them delivered</TextLink>}
          />

          <SectionBody>
            <div className="grid gap-6 lg:grid-cols-2">
              {referencePatterns.map((pattern, i) => (
                <SchematicCard
                  key={pattern.slug}
                  index={i + 1}
                  title={pattern.name}
                  signal={pattern.signal}
                  use={pattern.when}
                  delay={(i % 2) * 0.06}
                  diagram={<PatternDiagram slug={pattern.slug} />}
                >
                  <p className="mt-1 text-[0.9375rem] leading-relaxed text-ink-soft">
                    {pattern.summary}
                  </p>

                  <dl className="mt-4 grid gap-x-6 gap-y-3.5 border-t border-steel-950/8 pt-5 sm:grid-cols-2">
                    {pattern.components.map((component) => (
                      <div key={component.label}>
                        <dt className="font-mono text-[0.625rem] tracking-[0.1em] text-steel-500 uppercase">
                          {component.label}
                        </dt>
                        <dd className="mt-1 text-[0.8125rem] leading-relaxed text-ink-soft">
                          {component.detail}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </SchematicCard>
              ))}
            </div>
          </SectionBody>
        </Container>
      </Section>

      <ProcessRibbon
        eyebrow="Getting there"
        title="Architecture decisions belong in *stage two*"
        lead="Platform selection lands after the current state is measured. Choosing the stack first is how organisations end up defending a decision instead of solving a problem."
      />

      <Cta
        eyebrow="Architecture review"
        title="An honest map of what talks to *what*"
        lead="A bounded assessment that inventories the estate as it actually is — including the file drops and the scheduled scripts on someone's workstation — and states a position on what to change."
        primary={{ label: "Request a review", href: "/contact" }}
        secondary={{ label: "Read the insights", href: "/insights" }}
      />
    </>
  );
}

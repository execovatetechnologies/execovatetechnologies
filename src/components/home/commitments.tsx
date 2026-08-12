import { Quote } from "lucide-react";
import { Container, Section } from "@/components/layout/section";
import { Reveal } from "@/components/animations/reveal";
import { SplitText } from "@/components/animations/split-text";
import { MediaFrame } from "@/components/sections/media-frame";
import { principles } from "@/data/company";
import { images } from "@/data/images";
import { pad } from "@/lib/utils";

/**
 * Stands in for testimonials. Inventing client quotes was not an option, and a
 * page of empty quotation marks says nothing — so this slot carries the
 * commitments a prospective client can actually hold us to instead.
 */
export function Commitments() {
  return (
    <Section id="commitments" tone="light" spacing="lg">
      <Container>
        <div className="grid gap-y-12 lg:grid-cols-12 lg:gap-x-14">
          <div className="lg:col-span-5">
            <Reveal as="p" className="eyebrow mb-6 text-brand-700">
              In place of testimonials
            </Reveal>

            <SplitText
              as="h2"
              text="We would rather be *accountable* than quoted."
              className="text-display-sm text-ink"
            />

            <Reveal as="p" delay={0.12} className="mt-7 max-w-md text-lg leading-relaxed text-ink-soft">
              Client quotations will appear here when engagements complete and
              clients approve attribution. Until then, here is what you can hold
              us to from the first conversation.
            </Reveal>

            <Reveal
              variant="fade"
              delay={0.18}
              className="mt-10 flex max-w-md gap-3 border-l border-steel-950/12 pl-4"
            >
              <Quote aria-hidden className="mt-0.5 size-4 shrink-0 text-steel-400" />
              <p className="text-[0.8125rem] leading-relaxed text-steel-500">
                TODO (client): supply approved references and quotations. This
                section is designed to hold them without redesign.
              </p>
            </Reveal>

            <MediaFrame
              src={images.officeInterior}
              aspect="aspect-3/2"
              sizes="(min-width: 1024px) 38vw, 100vw"
              className="mt-12 max-w-md"
            />
          </div>

          <ol className="lg:col-span-7">
            {principles.map((principle, i) => (
              <Reveal
                as="li"
                key={principle.title}
                delay={i * 0.05}
                className="border-t border-steel-950/10 py-7 last:border-b"
              >
                <div className="grid gap-x-8 gap-y-3 sm:grid-cols-[2.5rem_1fr]">
                  <span className="font-mono text-[0.625rem] text-brand-600 sm:pt-1.5">
                    {pad(i + 1)}
                  </span>
                  <div>
                    <h3 className="text-[1.125rem] leading-snug font-medium tracking-[-0.014em] text-ink">
                      {principle.title}
                    </h3>
                    <p className="mt-2.5 max-w-xl leading-relaxed text-ink-soft">
                      {principle.body}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </Container>
    </Section>
  );
}

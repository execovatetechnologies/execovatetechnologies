import { Container, Section } from "@/components/layout/section";
import { Reveal } from "@/components/animations/reveal";
import { SplitText } from "@/components/animations/split-text";
import { MediaFrame } from "@/components/sections/media-frame";
import { positioning } from "@/data/company";
import { images } from "@/data/images";
import { pad } from "@/lib/utils";

/**
 * The argument. Purely typographic and deliberately asymmetric — this is the
 * section that has to sound like a point of view rather than marketing.
 */
export function Positioning() {
  return (
    <Section id="positioning" tone="muted" spacing="lg">
      <Container>
        <div className="lg:grid lg:grid-cols-12 lg:gap-x-12">
          <Reveal as="p" className="eyebrow mb-8 text-brand-700 lg:col-span-2 lg:mb-0">
            The gap
          </Reveal>

          <div className="lg:col-span-10">
            <SplitText
              as="h2"
              text={positioning.problem}
              className="max-w-[52rem] text-title-xl text-ink"
            />

            <div className="mt-14 grid gap-x-12 gap-y-10 sm:mt-16 lg:grid-cols-2">
              {positioning.detail.map((paragraph, i) => (
                <Reveal
                  key={i}
                  delay={i * 0.08}
                  className="border-t border-steel-950/10 pt-6"
                >
                  <span className="eyebrow block text-steel-400">
                    {pad(i + 1)}
                  </span>
                  <p className="mt-4 leading-relaxed text-ink-soft">{paragraph}</p>
                </Reveal>
              ))}
            </div>

            {/* The drawing stage: where intent is still only on paper. */}
            <MediaFrame
              src={images.engineeringDrawings}
              aspect="aspect-16/9 sm:aspect-21/9"
              sizes="(min-width: 1024px) 78vw, 100vw"
              caption="A drawing is a decision recorded. It is not yet a system anyone can run."
              className="mt-14 sm:mt-16"
            />

            {/* The belief, set apart. One idea, given room. */}
            <Reveal delay={0.16} className="mt-16 sm:mt-20">
              <blockquote className="relative max-w-3xl border-l-2 border-brand-400 pl-7 sm:pl-9">
                <p className="text-title-sm text-ink">
                  {positioning.belief}
                </p>
              </blockquote>
            </Reveal>
          </div>
        </div>
      </Container>
    </Section>
  );
}

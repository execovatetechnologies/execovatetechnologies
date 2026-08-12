import { Container, Section } from "@/components/layout/section";
import { Reveal } from "@/components/animations/reveal";
import { SplitText } from "@/components/animations/split-text";
import { MediaFrame } from "@/components/sections/media-frame";
import { TextLink } from "@/components/ui/text-link";
import { images } from "@/data/images";
import { outcomes } from "@/data/outcomes";
import { pad } from "@/lib/utils";

/**
 * The first section after the hero answers "what do we get", not "what do you
 * sell". Deliberately an indexed editorial ledger rather than a card grid, so
 * the outcomes read as a list of commitments.
 */
export function Outcomes() {
  return (
    <Section id="outcomes" tone="light" spacing="lg">
      <Container>
        <div className="grid gap-y-14 lg:grid-cols-12 lg:gap-x-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <Reveal as="p" className="eyebrow mb-6 text-brand-700">
                What changes
              </Reveal>

              <SplitText
                as="h2"
                text="Outcomes first. *Technology* is how we get there."
                className="text-display-sm text-ink"
              />

              <Reveal as="p" delay={0.12} className="mt-6 max-w-md text-lg leading-relaxed text-ink-soft">
                Every engagement is defined by the operating change it is meant
                to produce, and measured against the baseline we record before
                anything is built.
              </Reveal>

              <Reveal delay={0.2} className="mt-8">
                <TextLink href="/services">
                  See how each outcome is delivered
                </TextLink>
              </Reveal>
            </div>
          </div>

          <ol className="lg:col-span-8">
            {outcomes.map((outcome, i) => (
              <Reveal
                as="li"
                key={outcome.title}
                delay={i * 0.04}
                className="group relative border-t border-steel-950/8 last:border-b"
              >
                {/* Hover rule: a teal hairline that draws in from the left. */}
                <span
                  aria-hidden
                  className="absolute -top-px left-0 h-px w-full origin-left scale-x-0 bg-brand-500 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
                />

                <div className="grid grid-cols-[2rem_1fr] gap-x-4 py-7 sm:grid-cols-[3rem_1fr_13rem] sm:gap-x-8 sm:py-8">
                  <span className="pt-1 font-mono text-[0.6875rem] text-steel-400 transition-colors duration-400 group-hover:text-brand-600">
                    {pad(i + 1)}
                  </span>

                  <div>
                    <h3 className="text-title-2xs font-medium text-ink">
                      {outcome.title}
                    </h3>
                    <p className="mt-2.5 max-w-xl leading-relaxed text-ink-soft">
                      {outcome.description}
                    </p>
                  </div>

                  <div className="col-start-2 mt-4 flex items-start gap-2.5 sm:col-start-3 sm:mt-1 sm:justify-end">
                    <outcome.icon
                      aria-hidden
                      strokeWidth={1.6}
                      className="mt-px size-4 shrink-0 text-brand-600"
                    />
                    <span className="text-[0.8125rem] leading-snug text-steel-500 sm:text-right">
                      {outcome.signal}
                    </span>
                  </div>
                </div>
              </Reveal>
            ))}
          </ol>

          {/* Closes the ledger with a held image rather than another rule. */}
          <MediaFrame
            src={images.architectureWhite}
            aspect="aspect-16/7 sm:aspect-21/9"
            sizes="(min-width: 1024px) 66vw, 100vw"
            caption="Outcomes are structural. They hold up whatever gets built on them."
            className="lg:col-span-8 lg:col-start-5"
          />
        </div>
      </Container>
    </Section>
  );
}

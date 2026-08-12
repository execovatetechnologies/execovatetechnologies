import { Container, Section, SectionBody, SectionHeader } from "@/components/layout/section";
import { Reveal } from "@/components/animations/reveal";
import { IconTile } from "@/components/ui/card";
import { TextLink } from "@/components/ui/text-link";
import { engagements } from "@/data/engagements";
import { pad } from "@/lib/utils";

/**
 * Engagement shapes. Presented as a horizontal ledger — the useful comparison
 * is across rows, so the layout puts the four shapes in one readable column of
 * rules rather than four disconnected cards.
 */
export function EngagementModels() {
  return (
    <Section tone="dark" spacing="lg" id="engagements">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="grid-blueprint mask-fade-y absolute inset-0 opacity-50" />
        <div className="absolute inset-0 bg-[radial-gradient(50%_44%_at_82%_10%,rgba(107,142,173,0.16),transparent_68%)]" />
      </div>

      <Container>
        <SectionHeader
          eyebrow="How engagements are structured"
          tone="dark"
          title="Four shapes of commitment, and the *honest* fit for each"
          lead="Most relationships start with an assessment because it is the cheapest way to find out whether the rest is worth doing."
        />

        <SectionBody>
          <ul>
            {engagements.map((engagement, i) => (
              <Reveal
                as="li"
                key={engagement.slug}
                delay={i * 0.04}
                className="group/row border-t border-white/10 last:border-b"
              >
                <div className="grid gap-x-10 gap-y-6 py-9 lg:grid-cols-12">
                  <div className="lg:col-span-4">
                    <div className="flex items-start gap-4">
                      <span className="mt-1 font-mono text-[0.6875rem] text-brand-400/70">
                        {pad(i + 1)}
                      </span>
                      <div>
                        <div className="flex items-center gap-3">
                          <IconTile
                            icon={engagement.icon}
                            tone="dark"
                            size="sm"
                          />
                          <h3 className="text-[1.125rem] font-medium text-white">
                            {engagement.name}
                          </h3>
                        </div>
                        <p className="mt-3 font-mono text-[0.6875rem] tracking-[0.1em] text-brand-300 uppercase">
                          {engagement.shape}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-5">
                    <p className="leading-relaxed text-steel-300">
                      {engagement.summary}
                    </p>
                    <p className="mt-4 text-[0.875rem] leading-relaxed text-steel-400">
                      <span className="text-steel-500">Suited to — </span>
                      {engagement.suitedTo}
                    </p>
                  </div>

                  <ul className="space-y-2 lg:col-span-3">
                    {engagement.includes.map((item) => (
                      <li
                        key={item}
                        className="flex gap-2.5 text-[0.875rem] text-steel-300"
                      >
                        <span
                          aria-hidden
                          className="mt-2 size-1 shrink-0 rounded-full bg-brand-400"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </ul>

          <Reveal
            variant="fade"
            className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <p className="max-w-xl text-[0.8125rem] leading-relaxed text-steel-500">
              Commercial terms are set per engagement against scope. We do not
              publish a rate card, and we will tell you when a smaller
              engagement would answer the question.
            </p>
            <TextLink href="/contact" tone="dark">
              Ask which shape fits
            </TextLink>
          </Reveal>
        </SectionBody>
      </Container>
    </Section>
  );
}

import Link from "next/link";
import { Container, Section, SectionBody, SectionHeader } from "@/components/layout/section";
import { Reveal } from "@/components/animations/reveal";
import { MediaFrame } from "@/components/sections/media-frame";
import { Button } from "@/components/ui/button";
import { images } from "@/data/images";
import { findServiceGroup } from "@/data/services";
import { pad } from "@/lib/utils";

/**
 * Presented as a specification sheet: what it solves, and what is handed over.
 * A different rhythm from the surrounding sections on purpose — this is the
 * part of the site an engineering reader will scan for substance.
 */
export function SoftwareEngineering() {
  const group = findServiceGroup("software-engineering");
  if (!group) return null;

  return (
    <Section id="software-engineering" tone="muted" spacing="lg">
      <Container>
        <SectionHeader
          eyebrow="Software Engineering"
          title="Custom software, built to be *inherited*."
          lead={group.description}
          aside={
            <Button asChild variant="outline" size="md" withArrow>
              <Link href="/services#software-engineering">Engineering services</Link>
            </Button>
          }
        />

        <MediaFrame
          src={images.officeDesks}
          aspect="aspect-16/9 sm:aspect-21/8"
          sizes="100vw"
          caption="Written to be read by the next engineer, not only to pass today."
          className="mt-14 sm:mt-16"
        />

        <SectionBody>
          {/* Column headings, shown only where there are columns to head. */}
          <div className="hidden border-b border-steel-950/12 pb-4 lg:grid lg:grid-cols-[1.05fr_1.35fr_1.35fr] lg:gap-x-10">
            <span className="eyebrow text-steel-400">Discipline</span>
            <span className="eyebrow text-steel-400">The problem it removes</span>
            <span className="eyebrow text-steel-400">What you receive</span>
          </div>

          <div>
            {group.services.map((service, i) => (
              <Reveal
                key={service.slug}
                delay={i * 0.04}
                className="group grid gap-y-6 border-b border-steel-950/10 py-8 lg:grid-cols-[1.05fr_1.35fr_1.35fr] lg:gap-x-10 lg:py-9"
              >
                <div className="flex items-start gap-4">
                  <span className="mt-1.5 font-mono text-[0.625rem] text-brand-600">
                    {pad(i + 1)}
                  </span>
                  <div>
                    <h3 className="text-[1.1875rem] leading-snug font-medium tracking-[-0.014em] text-ink">
                      {service.name}
                    </h3>
                    <p className="mt-2 text-[0.8125rem] leading-relaxed text-steel-500">
                      {service.tagline}
                    </p>
                  </div>
                </div>

                <p className="leading-relaxed text-ink-soft">{service.solves}</p>

                <ul className="space-y-2">
                  {service.deliver.map((item) => (
                    <li
                      key={item}
                      className="flex gap-2.5 text-[0.9375rem] leading-relaxed text-ink-soft"
                    >
                      <span
                        aria-hidden
                        className="mt-2 size-1 shrink-0 rounded-full bg-brand-500"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </SectionBody>
      </Container>
    </Section>
  );
}

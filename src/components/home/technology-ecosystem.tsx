import { Container, Section, SectionBody, SectionHeader } from "@/components/layout/section";
import { Reveal } from "@/components/animations/reveal";
import { TechLogo } from "@/components/brand/tech-logo";
import { MediaFrame } from "@/components/sections/media-frame";
import { images } from "@/data/images";
import { techCategories } from "@/data/technologies";
import { pad } from "@/lib/utils";

/**
 * The stack as an architecture, read top to bottom in the order the decisions
 * are actually made — system of record first, presentation last.
 */
export function TechnologyEcosystem() {
  return (
    <Section id="technology" tone="muted" spacing="lg">
      <Container>
        <SectionHeader
          eyebrow="Technology ecosystem"
          title="Chosen per *workload*, not per fashion."
          lead="Every layer below earns its place by doing a job the layer above depends on. Where a supported product solves the problem, that is the recommendation."
        />

        <MediaFrame
          src={images.towers}
          aspect="aspect-16/9 sm:aspect-21/7"
          sizes="100vw"
          caption="Layers, in the order the decisions get made — system of record upward."
          className="mt-14 sm:mt-16"
        />

        <SectionBody>
          <div className="border-t border-steel-950/12">
            {techCategories.map((category, i) => (
              <Reveal
                key={category.slug}
                delay={i * 0.03}
                className="group relative border-b border-steel-950/10"
              >
                {/* Hover wash: reads as a highlighted row in a schematic. */}
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 bg-linear-to-r from-brand-400/[0.07] to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                />

                <div className="relative grid gap-x-10 gap-y-5 py-8 lg:grid-cols-12 lg:py-9">
                  <div className="flex items-start gap-4 lg:col-span-4">
                    <span className="mt-2 font-mono text-[0.625rem] text-brand-600">
                      {pad(i + 1)}
                    </span>
                    <div>
                      <h3 className="flex items-center gap-2.5 text-xl font-medium tracking-[-0.016em] text-ink">
                        <category.icon
                          aria-hidden
                          strokeWidth={1.6}
                          className="size-[1.125rem] text-brand-600"
                        />
                        {category.name}
                      </h3>
                    </div>
                  </div>

                  <p className="text-[0.9375rem] leading-relaxed text-ink-soft lg:col-span-4">
                    {category.rationale}
                  </p>

                  <ul className="flex flex-wrap items-start gap-x-4 gap-y-2 lg:col-span-4 lg:justify-end">
                    {category.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 text-[0.9375rem] font-medium text-steel-600 transition-colors duration-500 group-hover:text-ink"
                      >
                        <TechLogo name={item} className="size-4 text-steel-500" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </SectionBody>
      </Container>
    </Section>
  );
}

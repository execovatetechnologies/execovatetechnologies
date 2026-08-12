import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container, Section, SectionBody, SectionHeader } from "@/components/layout/section";
import { Reveal } from "@/components/animations/reveal";
import { ParallaxMedia } from "@/components/animations/parallax-media";
import { Button } from "@/components/ui/button";
import { caseStudies } from "@/data/case-studies";
import { cn, pad } from "@/lib/utils";

/** Editorial rows rather than cards: the imagery has to carry these. */
export function CaseStudiesPreview() {
  const featured = caseStudies.slice(0, 2);

  return (
    <Section id="case-studies" tone="light" spacing="lg">
      <Container>
        <SectionHeader
          eyebrow="Selected work"
          title="Engagement patterns, described *honestly*."
          lead="Named client references are not published yet. Each study below describes the shape of the work — the problem, the sequence and the result — and is labelled as representative until a client approves attribution."
          aside={
            <Button asChild variant="outline" size="md" withArrow>
              <Link href="/case-studies">All case studies</Link>
            </Button>
          }
        />

        <SectionBody className="space-y-16 sm:space-y-24">
          {featured.map((study, i) => (
            <article
              key={study.slug}
              className="group grid items-center gap-y-8 lg:grid-cols-12 lg:gap-x-14"
            >
              <Reveal
                variant="fade"
                className={cn(
                  "lg:col-span-7",
                  i % 2 === 1 && "lg:order-2",
                )}
              >
                <Link href={`/case-studies/${study.slug}`} className="block">
                  <ParallaxMedia
                    src={study.image}
                    alt={`${study.sector} setting representing ${study.title}`}
                    strength={0.12}
                    sizes="(min-width: 1024px) 58vw, 100vw"
                    className="aspect-16/10 rounded-3xl"
                    imageClassName="transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                  />
                </Link>
              </Reveal>

              <div className={cn("lg:col-span-5", i % 2 === 1 && "lg:order-1")}>
                <Reveal className="flex items-center gap-3">
                  <span className="font-mono text-[0.625rem] text-brand-600">
                    {pad(i + 1)}
                  </span>
                  <span className="eyebrow text-steel-400">{study.sector}</span>
                  <span
                    aria-hidden
                    className="h-3 w-px bg-steel-950/12"
                  />
                  <span className="font-mono text-[0.625rem] tracking-[0.1em] text-steel-400 uppercase">
                    Representative
                  </span>
                </Reveal>

                <h3 className="mt-5 text-title-lg font-medium text-ink">
                  <Link
                    href={`/case-studies/${study.slug}`}
                    className="transition-colors duration-300 hover:text-brand-700"
                  >
                    {study.title}
                  </Link>
                </h3>

                <Reveal as="p" delay={0.08} className="mt-5 leading-relaxed text-ink-soft">
                  {study.summary}
                </Reveal>

                <Reveal delay={0.12} className="mt-7">
                  <ul className="flex flex-wrap gap-1.5">
                    {study.disciplines.map((discipline) => (
                      <li
                        key={discipline}
                        className="rounded-full border border-steel-950/10 px-2.5 py-1 font-mono text-[0.625rem] tracking-[0.08em] text-steel-500 uppercase"
                      >
                        {discipline}
                      </li>
                    ))}
                  </ul>
                </Reveal>

                <Reveal delay={0.16} className="mt-8">
                  <Link
                    href={`/case-studies/${study.slug}`}
                    className="group/link inline-flex items-center gap-1.5 text-sm font-medium text-brand-700 transition-colors hover:text-brand-800"
                  >
                    Read the engagement
                    <ArrowUpRight
                      aria-hidden
                      className="size-4 transition-transform duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                    />
                  </Link>
                </Reveal>
              </div>
            </article>
          ))}
        </SectionBody>
      </Container>
    </Section>
  );
}

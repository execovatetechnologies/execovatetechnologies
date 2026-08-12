import Link from "next/link";
import { ArrowRight, FileText } from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { Container, Section, SectionBody, SectionHeader } from "@/components/layout/section";
import { CaseStudyCard } from "@/components/case-studies/case-study-card";
import { Cta } from "@/components/sections/cta";
import { Reveal } from "@/components/animations/reveal";
import { ParallaxMedia } from "@/components/animations/parallax-media";
import { SplitText } from "@/components/animations/split-text";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { caseStudies } from "@/data/case-studies";
import { images } from "@/data/images";
import { pageMetadata } from "@/lib/seo";
import { pad } from "@/lib/utils";

export const metadata = pageMetadata({
  title: "Case studies — representative engagements, written in full",
  description:
    "ERP consolidation, document intelligence in payables, offline field capture and release engineering: the constraint, the sequence, the technology and what changed.",
  path: "/case-studies",
});

export default function CaseStudiesPage() {
  const [featured, ...rest] = caseStudies;

  return (
    <>
      <PageHero
        eyebrow="Case studies"
        title="The work, described the way an *engineer* would describe it"
        lead="No transformation-journey narration and no invented percentages. Each study states the constraint we found, the order we changed things in, and what was true afterwards."
        aside={<DisclosurePanel />}
        image={{ src: images.architectureFacade, alt: "" }}
      />

      {/* --- Featured ---------------------------------------------------- */}
      <section className="relative isolate bg-canvas pt-20 pb-16 sm:pt-24">
        <Container>
          <Reveal as="p" className="eyebrow mb-10 text-brand-700">
            Lead engagement
          </Reveal>

          <Link
            href={`/case-studies/${featured.slug}`}
            className="group block"
          >
            <div className="relative overflow-hidden rounded-4xl">
              <ParallaxMedia
                src={featured.image}
                alt={`${featured.sector} setting representing ${featured.title}`}
                strength={0.14}
                sizes="100vw"
                priority
                className="aspect-4/3 sm:aspect-16/9 lg:aspect-[21/9]"
                imageClassName="transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                overlay="strong"
              >
                <div className="on-dark absolute inset-x-0 bottom-0 p-7 sm:p-10 lg:p-14">
                  <div className="flex flex-wrap items-center gap-3">
                    <Badge tone="brandDark" size="sm">
                      {featured.sector}
                    </Badge>
                    <span className="font-mono text-[0.625rem] tracking-[0.12em] text-steel-300 uppercase">
                      Representative engagement
                    </span>
                  </div>

                  <h2 className="mt-6 max-w-3xl text-display-md font-medium text-white">
                    {featured.title}
                  </h2>

                  <p className="mt-5 hidden max-w-2xl leading-relaxed text-steel-200 sm:block">
                    {featured.summary}
                  </p>

                  <span className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-brand-300">
                    Read the engagement
                    <ArrowRight
                      aria-hidden
                      className="size-4 transition-transform duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1"
                    />
                  </span>
                </div>
              </ParallaxMedia>
            </div>
          </Link>

          <dl className="mt-8 grid gap-x-8 gap-y-6 border-t border-steel-950/10 pt-7 sm:grid-cols-3">
            {[
              { label: "Region", value: featured.region },
              { label: "Shape", value: featured.duration },
              { label: "Disciplines", value: featured.disciplines.join(" · ") },
            ].map((item, i) => (
              <div key={item.label} className="flex gap-3">
                <span aria-hidden className="font-mono text-[0.625rem] text-brand-700/70">
                  {pad(i + 1)}
                </span>
                <div>
                  <dt className="text-[0.8125rem] text-ink-soft/70">{item.label}</dt>
                  <dd className="mt-1 text-[0.9375rem] font-medium text-ink">
                    {item.value}
                  </dd>
                </div>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* --- The rest ---------------------------------------------------- */}
      <Section tone="muted" spacing="lg">
        <Container>
          <SectionHeader
            eyebrow="Further engagements"
            title="Different constraints, the same *discipline*"
            lead="Automation in a payables function, offline capture on construction sites, and release engineering for a platform that only shipped at weekends."
          />

          <SectionBody>
            <div className="grid gap-6 md:grid-cols-3">
              {rest.map((study, i) => (
                <Reveal key={study.slug} delay={i * 0.06} className="h-full">
                  <CaseStudyCard study={study} className="h-full" />
                </Reveal>
              ))}
            </div>
          </SectionBody>
        </Container>
      </Section>

      {/* --- How these are written -------------------------------------- */}
      <Section spacing="md">
        <Container>
          <div className="grid gap-y-10 lg:grid-cols-12 lg:gap-x-14">
            <div className="lg:col-span-5">
              <SplitText
                as="h2"
                text="Why there are no *percentages* on this page"
                className="text-title-lg text-ink"
              />
            </div>

            <div className="space-y-5 leading-relaxed text-ink-soft lg:col-span-7">
              <Reveal as="p">
                Improvement figures are only meaningful against a baseline that
                was measured before the work started, using a definition both
                sides agreed. Where we hold that evidence for a named client, we
                will publish it with their approval and their name attached.
              </Reveal>
              <Reveal as="p" delay={0.06}>
                Until then, these studies describe the shape of the work
                accurately and claim nothing numerical. We would rather be
                verifiable than impressive.
              </Reveal>
              <Reveal delay={0.12} className="pt-2">
                <Button asChild variant="outline" withArrow>
                  <Link href="/contact">Ask for engagement references</Link>
                </Button>
              </Reveal>
            </div>
          </div>
        </Container>
      </Section>

      <Cta
        eyebrow="Your engagement"
        title="The next one of these could be *yours*"
        lead="Bring the process that costs the most to run. We will tell you what changing it involves, and whether the return justifies the work."
        primary={{ label: "Book a consultation", href: "/contact" }}
        secondary={{ label: "Explore services", href: "/services" }}
      />
    </>
  );
}

/**
 * Attribution disclosure, placed in the hero rather than in small print. It is
 * the first question an enterprise buyer asks about an unnamed case study.
 *
 * TODO (client): replace with named references once approvals are in place.
 */
function DisclosurePanel() {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-7 sm:p-8">
      <div className="flex items-center gap-3">
        <FileText aria-hidden strokeWidth={1.6} className="size-4 text-brand-400" />
        <p className="eyebrow text-steel-400">On attribution</p>
      </div>

      <p className="mt-6 leading-relaxed text-steel-300">
        Client names are not published on this site yet. Every study below is a
        representative engagement pattern: the problems, sequence and technology
        are real, the organisation is unnamed, and no metric is claimed that we
        cannot evidence.
      </p>

      <p className="mt-5 text-[0.8125rem] leading-relaxed text-steel-500">
        Reference calls can be arranged under NDA where a client has agreed to
        it. Ask us during the first conversation.
      </p>
    </div>
  );
}

import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, Quote } from "lucide-react";
import { Container, Section } from "@/components/layout/section";
import { Cta } from "@/components/sections/cta";
import { Reveal } from "@/components/animations/reveal";
import { ParallaxMedia } from "@/components/animations/parallax-media";
import { SplitText } from "@/components/animations/split-text";
import { Badge } from "@/components/ui/badge";
import { CaseStudyCard } from "@/components/case-studies/case-study-card";
import { caseStudies, findCaseStudy, type CaseStudy } from "@/data/case-studies";
import { pageMetadata } from "@/lib/seo";
import { pad } from "@/lib/utils";

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }: PageProps<"/case-studies/[slug]">) {
  const { slug } = await params;
  const study = findCaseStudy(slug);

  if (!study) return pageMetadata({
    title: "Case study not found",
    description: "This case study is no longer available.",
    path: "/case-studies",
    index: false,
  });

  return pageMetadata({
    title: study.title,
    description: study.summary,
    path: `/case-studies/${study.slug}`,
  });
}

export default async function CaseStudyPage({
  params,
}: PageProps<"/case-studies/[slug]">) {
  const { slug } = await params;
  const study = findCaseStudy(slug);

  if (!study) notFound();

  const index = caseStudies.findIndex((item) => item.slug === study.slug);
  const next = caseStudies[(index + 1) % caseStudies.length];
  const related = caseStudies.filter((item) => item.slug !== study.slug).slice(0, 3);

  return (
    <>
      <StudyHero study={study} />

      {/* --- Body -------------------------------------------------------- */}
      <Section spacing="lg">
        <Container>
          <div className="grid gap-x-14 gap-y-14 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <StudyFacts study={study} />
            </div>

            <div className="lg:col-span-8">
              <StudyBlock
                index={0}
                heading="The constraint"
                body={study.challenge}
              />

              <StudyBlock index={1} heading="Approach">
                <ol className="space-y-5">
                  {study.approach.map((step, i) => (
                    <li key={step} className="flex gap-4">
                      <span className="mt-1 font-mono text-[0.6875rem] text-brand-700/70">
                        {pad(i + 1)}
                      </span>
                      <span className="leading-relaxed text-ink-soft">{step}</span>
                    </li>
                  ))}
                </ol>
              </StudyBlock>

              <StudyBlock index={2} heading="What was built" body={study.solution} />

              <StudyBlock index={3} heading="Where it ended up">
                <ul className="space-y-4">
                  {study.outcome.map((item) => (
                    <li key={item} className="flex gap-3.5">
                      <Check
                        aria-hidden
                        strokeWidth={2}
                        className="mt-1 size-4 shrink-0 text-brand-600"
                      />
                      <span className="leading-relaxed text-ink-soft">{item}</span>
                    </li>
                  ))}
                </ul>
              </StudyBlock>

              <QuotePlaceholder />
            </div>
          </div>
        </Container>
      </Section>

      {/* --- Next -------------------------------------------------------- */}
      <section className="border-y border-steel-950/8 bg-canvas-muted py-14">
        <Container>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <Link
              href="/case-studies"
              className="group inline-flex items-center gap-2 text-sm font-medium text-ink-soft transition-colors hover:text-ink"
            >
              <ArrowLeft
                aria-hidden
                className="size-4 transition-transform duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-x-1"
              />
              All case studies
            </Link>

            <Link
              href={`/case-studies/${next.slug}`}
              className="group text-right sm:max-w-md"
            >
              <span className="eyebrow text-steel-500">Next engagement</span>
              <span className="mt-2.5 flex items-center justify-end gap-3 text-[1.0625rem] leading-snug font-medium text-ink transition-colors group-hover:text-brand-700">
                {next.title}
                <ArrowRight
                  aria-hidden
                  className="size-4 shrink-0 transition-transform duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1"
                />
              </span>
            </Link>
          </div>
        </Container>
      </section>

      <Section spacing="md">
        <Container>
          <p className="eyebrow mb-10 text-brand-700">Related engagements</p>
          <div className="grid gap-6 md:grid-cols-3">
            {related.map((item, i) => (
              <Reveal key={item.slug} delay={i * 0.06} className="h-full">
                <CaseStudyCard study={item} className="h-full" />
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <Cta
        eyebrow="Similar problem?"
        title="If this reads like *your* estate, the first call is short"
        lead="Describe the process and the systems involved. We will tell you what an assessment would look at and what it would cost to find out."
        primary={{ label: "Book a consultation", href: "/contact" }}
        secondary={{ label: "See services", href: "/services" }}
      />
    </>
  );
}

/* ==========================================================================
   Hero
   ========================================================================== */

function StudyHero({ study }: { study: CaseStudy }) {
  return (
    <section className="on-dark relative isolate overflow-hidden bg-steel-950 text-steel-100">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="grid-blueprint mask-fade-b absolute inset-0 opacity-60" />
        <div className="absolute inset-0 bg-[radial-gradient(60%_50%_at_78%_18%,rgba(112,214,209,0.14),transparent_68%)]" />
      </div>

      <Container className="pt-32 pb-14 sm:pt-40 sm:pb-16">
        <Reveal variant="fade" className="flex flex-wrap items-center gap-3">
          <Link
            href="/case-studies"
            className="eyebrow text-steel-500 transition-colors hover:text-brand-300"
          >
            Case studies
          </Link>
          <span aria-hidden className="h-3 w-px bg-white/15" />
          <Badge tone="brandDark" size="sm">
            {study.sector}
          </Badge>
          {study.placeholder ? (
            <span className="font-mono text-[0.625rem] tracking-[0.12em] text-steel-500 uppercase">
              Representative
            </span>
          ) : null}
        </Reveal>

        <SplitText
          as="h1"
          delay={0.1}
          text={study.title}
          className="mt-8 max-w-4xl text-display-lg text-white"
        />

        <Reveal
          as="p"
          variant="fade"
          delay={0.4}
          className="mt-8 max-w-2xl text-lg leading-relaxed text-steel-300"
        >
          {study.summary}
        </Reveal>
      </Container>

      {/* Full-bleed band, edge to edge — the page's one large image moment. */}
      <Reveal variant="fade" delay={0.2}>
        <ParallaxMedia
          src={study.image}
          alt={`${study.sector} setting representing ${study.title}`}
          strength={0.16}
          sizes="100vw"
          priority
          className="aspect-4/3 sm:aspect-16/9 lg:aspect-[21/8]"
          overlay="soft"
        />
      </Reveal>
    </section>
  );
}

/* ==========================================================================
   Facts rail
   ========================================================================== */

function StudyFacts({ study }: { study: CaseStudy }) {
  return (
    <div className="lg:sticky lg:top-28">
      <dl className="space-y-6">
        <Fact label="Sector" value={study.sector} />
        <Fact label="Region" value={study.region} />
        <Fact label="Delivery shape" value={study.duration} />
      </dl>

      <div className="mt-8 border-t border-steel-950/10 pt-7">
        <p className="eyebrow text-steel-500">Disciplines</p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {study.disciplines.map((item) => (
            <li
              key={item}
              className="rounded-full border border-steel-950/10 bg-canvas-muted px-3 py-1.5 font-mono text-[0.6875rem] text-ink-soft"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-7 border-t border-steel-950/10 pt-7">
        <p className="eyebrow text-steel-500">Technology</p>
        <ul className="mt-4 space-y-2">
          {study.technology.map((item) => (
            <li key={item} className="flex gap-2.5 text-[0.875rem] text-ink-soft">
              <span
                aria-hidden
                className="mt-2 size-1 shrink-0 rounded-full bg-brand-600"
              />
              {item}
            </li>
          ))}
        </ul>
      </div>

      {study.placeholder ? (
        <p className="mt-7 border-t border-steel-950/10 pt-7 text-[0.8125rem] leading-relaxed text-ink-soft/75">
          Representative engagement. The organisation is unnamed and no numerical
          result is claimed — see{" "}
          <Link
            href="/case-studies"
            className="font-medium text-brand-700 underline decoration-brand-700/30 underline-offset-4"
          >
            our note on attribution
          </Link>
          .
        </p>
      ) : null}
    </div>
  );
}

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-[0.8125rem] text-ink-soft/70">{label}</dt>
      <dd className="mt-1.5 text-[0.9375rem] font-medium text-ink">{value}</dd>
    </div>
  );
}

/* ==========================================================================
   Body blocks
   ========================================================================== */

function StudyBlock({
  index,
  heading,
  body,
  children,
}: {
  index: number;
  heading: string;
  body?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="border-t border-steel-950/10 py-10 first:border-t-0 first:pt-0">
      <div className="flex items-center gap-4">
        <span className="font-mono text-[0.6875rem] text-brand-700/70">
          {pad(index + 1)}
        </span>
        <h2 className="text-title-2xs font-medium text-ink">
          {heading}
        </h2>
      </div>

      <div className="mt-6">
        {body ? (
          <Reveal as="p" className="text-[1.0625rem] leading-relaxed text-ink-soft">
            {body}
          </Reveal>
        ) : null}
        {children}
      </div>
    </section>
  );
}

/**
 * Deliberately empty quote slot. An invented client quote would undermine
 * everything else on the page.
 *
 * TODO (client): replace with an approved quote, attributed name and role.
 */
function QuotePlaceholder() {
  return (
    <div className="mt-4 rounded-3xl border border-dashed border-steel-950/16 bg-canvas-muted p-7 sm:p-9">
      <Quote aria-hidden strokeWidth={1.6} className="size-5 text-steel-400" />
      <p className="mt-5 text-[1.0625rem] leading-relaxed text-ink-soft">
        A client quote belongs here. We have not written one, because a quote
        nobody said is worth less than the space it occupies.
      </p>
      <p className="mt-4 text-[0.8125rem] text-ink-soft/70">
        Awaiting client approval for attribution.
      </p>
    </div>
  );
}

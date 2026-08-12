import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Container, Section } from "@/components/layout/section";
import { Cta } from "@/components/sections/cta";
import { Reveal } from "@/components/animations/reveal";
import { ParallaxMedia } from "@/components/animations/parallax-media";
import { SplitText } from "@/components/animations/split-text";
import { Badge } from "@/components/ui/badge";
import { JsonLd } from "@/components/seo/json-ld";
import { insights, findInsight, type Insight } from "@/data/insights";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import { formatDate, slugify } from "@/lib/utils";

export function generateStaticParams() {
  return insights.map((insight) => ({ slug: insight.slug }));
}

export async function generateMetadata({ params }: PageProps<"/insights/[slug]">) {
  const { slug } = await params;
  const insight = findInsight(slug);

  if (!insight)
    return pageMetadata({
      title: "Article not found",
      description: "This article is no longer available.",
      path: "/insights",
      index: false,
    });

  return pageMetadata({
    title: insight.title,
    description: insight.excerpt,
    path: `/insights/${insight.slug}`,
    article: { publishedTime: insight.date },
  });
}

export default async function InsightPage({ params }: PageProps<"/insights/[slug]">) {
  const { slug } = await params;
  const insight = findInsight(slug);

  if (!insight) notFound();

  const headings = insight.sections
    .map((section) => section.heading)
    .filter((heading): heading is string => Boolean(heading));

  const related = insights
    .filter((item) => item.slug !== insight.slug)
    .sort((a, b) => {
      const sameCategory = Number(b.category === insight.category) -
        Number(a.category === insight.category);
      return sameCategory || b.date.localeCompare(a.date);
    })
    .slice(0, 2);

  return (
    <>
      {/* --- Header ------------------------------------------------------ */}
      <section className="on-dark relative isolate overflow-hidden bg-steel-950 text-steel-100">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <div className="grid-blueprint mask-fade-b absolute inset-0 opacity-60" />
          <div className="absolute inset-0 bg-[radial-gradient(58%_50%_at_20%_16%,rgba(112,214,209,0.14),transparent_66%)]" />
        </div>

        <Container width="narrow" className="pt-32 pb-14 sm:pt-40 sm:pb-16">
          <Reveal variant="fade" className="flex flex-wrap items-center gap-3">
            <Link
              href="/insights"
              className="eyebrow text-steel-500 transition-colors hover:text-brand-300"
            >
              Insights
            </Link>
            <span aria-hidden className="h-3 w-px bg-white/15" />
            <Badge tone="brandDark" size="sm">
              {insight.category}
            </Badge>
          </Reveal>

          <SplitText
            as="h1"
            delay={0.1}
            text={insight.title}
            className="mt-8 text-display-md text-white"
          />

          <Reveal
            as="p"
            variant="fade"
            delay={0.4}
            className="mt-7 text-lg leading-relaxed text-steel-300"
          >
            {insight.excerpt}
          </Reveal>

          <Reveal
            variant="fade"
            delay={0.5}
            className="mt-9 flex flex-wrap items-center gap-x-4 gap-y-2 text-[0.8125rem] text-steel-400"
          >
            <span>{insight.practice}</span>
            <span aria-hidden className="h-3 w-px bg-white/12" />
            <time dateTime={insight.date}>{formatDate(insight.date)}</time>
            <span aria-hidden className="h-3 w-px bg-white/12" />
            <span>{insight.readingMinutes} min read</span>
          </Reveal>
        </Container>
      </section>

      <Reveal variant="fade">
        <ParallaxMedia
          src={insight.image}
          alt=""
          strength={0.14}
          sizes="100vw"
          priority
          className="aspect-4/3 sm:aspect-16/9 lg:aspect-[21/8]"
          overlay="soft"
        />
      </Reveal>

      {/* --- Article ----------------------------------------------------- */}
      <Section spacing="lg">
        <Container>
          <div className="grid gap-x-14 gap-y-12 lg:grid-cols-12">
            {headings.length > 1 ? (
              <aside className="lg:col-span-3">
                <nav aria-label="On this page" className="lg:sticky lg:top-28">
                  <p className="eyebrow text-steel-500">On this page</p>
                  <ol className="mt-5 space-y-3">
                    {headings.map((heading) => (
                      <li key={heading}>
                        <a
                          href={`#${slugify(heading)}`}
                          className="text-[0.875rem] leading-snug text-ink-soft transition-colors hover:text-brand-700"
                        >
                          {heading}
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>
              </aside>
            ) : null}

            <article className="lg:col-span-8 lg:col-start-5">
              {insight.sections.map((section, i) => (
                <div
                  key={section.heading ?? i}
                  className="mt-12 first:mt-0"
                >
                  {section.heading ? (
                    <h2
                      id={slugify(section.heading)}
                      className="scroll-mt-28 text-title-sm font-medium text-ink"
                    >
                      {section.heading}
                    </h2>
                  ) : null}

                  <div className={section.heading ? "mt-5 space-y-5" : "space-y-5"}>
                    {section.paragraphs.map((paragraph) => (
                      <Reveal
                        as="p"
                        key={paragraph.slice(0, 48)}
                        className="text-[1.0625rem] leading-[1.7] text-ink-soft"
                      >
                        {paragraph}
                      </Reveal>
                    ))}
                  </div>

                  {section.list ? (
                    <ul className="mt-7 space-y-3.5 border-l border-brand-600/25 pl-6">
                      {section.list.map((item) => (
                        <li
                          key={item}
                          className="text-[1rem] leading-relaxed text-ink-soft"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              ))}

              {/* Attribution: the practice, not an invented author byline. */}
              <footer className="mt-14 border-t border-steel-950/10 pt-7">
                <p className="text-[0.875rem] leading-relaxed text-ink-soft/80">
                  Written by the {insight.practice} at {site.name}. If your
                  estate looks like the one described here,{" "}
                  <Link
                    href="/contact"
                    className="font-medium text-brand-700 underline decoration-brand-700/30 underline-offset-4 transition-colors hover:text-brand-800"
                  >
                    tell us where it hurts
                  </Link>
                  .
                </p>
              </footer>
            </article>
          </div>
        </Container>
      </Section>

      {/* --- Related ----------------------------------------------------- */}
      <section className="border-y border-steel-950/8 bg-canvas-muted py-16 sm:py-20">
        <Container>
          <div className="flex items-baseline justify-between gap-6">
            <p className="eyebrow text-brand-700">Read next</p>
            <Link
              href="/insights"
              className="group inline-flex items-center gap-2 text-[0.8125rem] font-medium text-ink-soft transition-colors hover:text-ink"
            >
              <ArrowLeft
                aria-hidden
                className="size-3.5 transition-transform duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-x-1"
              />
              All insights
            </Link>
          </div>

          <div className="mt-10 grid gap-x-12 gap-y-10 sm:grid-cols-2">
            {related.map((item) => (
              <RelatedInsight key={item.slug} insight={item} />
            ))}
          </div>
        </Container>
      </section>

      <Cta
        eyebrow="Apply it"
        title="Positions are cheap. *Delivery* is the hard part."
        lead="If the argument above matches something you are living with, a scoping conversation will tell you quickly whether it is fixable and what it would take."
        primary={{ label: "Book a consultation", href: "/contact" }}
        secondary={{ label: "See how we work", href: "/about#how-we-work" }}
      />

      <JsonLd data={articleJsonLd(insight)} />
    </>
  );
}

function RelatedInsight({ insight }: { insight: Insight }) {
  return (
    <Link href={`/insights/${insight.slug}`} className="group block">
      <p className="eyebrow text-steel-500">{insight.category}</p>
      <h2 className="mt-4 text-[1.1875rem] leading-snug font-medium text-ink transition-colors duration-300 group-hover:text-brand-700">
        {insight.title}
      </h2>
      <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-soft">
        {insight.excerpt}
      </p>
      <p className="mt-4 text-[0.8125rem] text-ink-soft/70">
        {insight.readingMinutes} min read
      </p>
    </Link>
  );
}

/** Article structured data. Attributed to the organisation, not a person. */
function articleJsonLd(insight: Insight) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: insight.title,
    description: insight.excerpt,
    datePublished: insight.date,
    inLanguage: "en",
    mainEntityOfPage: `${site.url}/insights/${insight.slug}`,
    author: { "@type": "Organization", name: site.name, url: site.url },
    publisher: { "@type": "Organization", name: site.name, url: site.url },
  };
}

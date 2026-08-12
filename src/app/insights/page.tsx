import Link from "next/link";
import { PageHero } from "@/components/layout/page-hero";
import { Container, Section } from "@/components/layout/section";
import { InsightRow } from "@/components/insights/insight-row";
import { Cta } from "@/components/sections/cta";
import { Reveal } from "@/components/animations/reveal";
import { ParallaxMedia } from "@/components/animations/parallax-media";
import { Badge } from "@/components/ui/badge";
import { images } from "@/data/images";
import { insightCategories, insights, type Insight } from "@/data/insights";
import { pageMetadata } from "@/lib/seo";
import { cn, formatDate } from "@/lib/utils";

export const metadata = pageMetadata({
  title: "Insights — enterprise platforms, AI, delivery",
  description:
    "Positions on ERP blueprinting, integration debt, production AI, build-versus-buy and delivery practice, written by the practice that does the work.",
  path: "/insights",
});

export default async function InsightsPage({
  searchParams,
}: PageProps<"/insights">) {
  const params = await searchParams;
  const requested = typeof params.category === "string" ? params.category : undefined;
  const active = insightCategories.find((category) => category === requested);

  const sorted = [...insights].sort((a, b) => b.date.localeCompare(a.date));
  const featured = sorted.find((insight) => insight.featured) ?? sorted[0];

  const listed = active
    ? sorted.filter((insight) => insight.category === active)
    : sorted.filter((insight) => insight.slug !== featured.slug);

  return (
    <>
      <PageHero
        eyebrow="Insights"
        title="Written by the people who *carry the pager*"
        lead="No trend commentary and no vendor summaries. These are positions we have arrived at by delivering the work, including the parts that went badly."
        meta={[
          { label: "Published by", value: "Practice teams" },
          { label: "Subjects", value: "ERP · AI · Cloud · Delivery" },
          { label: "Length", value: "5–8 minutes" },
          { label: "Cadence", value: "As we have something to say" },
        ]}
        image={{ src: images.workshop, alt: "" }}
      />

      {/* --- Featured ---------------------------------------------------- */}
      {!active ? <FeaturedInsight insight={featured} /> : null}

      {/* --- Index ------------------------------------------------------- */}
      <Section tone={active ? "light" : "muted"} spacing="lg">
        <Container>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-baseline sm:justify-between">
            <Reveal as="p" className="eyebrow text-brand-700">
              {active ? `Filed under ${active}` : "All writing"}
            </Reveal>

            <nav aria-label="Filter insights by subject">
              <ul className="flex flex-wrap gap-2">
                <FilterChip label="All" href="/insights" active={!active} />
                {insightCategories.map((category) => (
                  <FilterChip
                    key={category}
                    label={category}
                    href={`/insights?category=${encodeURIComponent(category)}`}
                    active={active === category}
                  />
                ))}
              </ul>
            </nav>
          </div>

          <div className="mt-12">
            {listed.length ? (
              listed.map((insight, i) => (
                <InsightRow key={insight.slug} insight={insight} index={i} />
              ))
            ) : (
              <p className="border-t border-steel-950/10 py-14 text-ink-soft">
                Nothing published under this subject yet.{" "}
                <Link
                  href="/insights"
                  className="font-medium text-brand-700 underline decoration-brand-700/30 underline-offset-4"
                >
                  See everything
                </Link>
                .
              </p>
            )}
          </div>
        </Container>
      </Section>

      <Cta
        eyebrow="Discuss it"
        title="Disagree with any of this? *Good.*"
        lead="These positions come from delivery, not from theory — and they get sharper when someone with a different estate pushes back on them."
        primary={{ label: "Start a conversation", href: "/contact" }}
        secondary={{ label: "See case studies", href: "/case-studies" }}
      />
    </>
  );
}

/* ==========================================================================
   Featured
   ========================================================================== */

function FeaturedInsight({ insight }: { insight: Insight }) {
  return (
    <section className="bg-canvas pt-20 pb-4 sm:pt-24">
      <Container>
        <Reveal as="p" className="eyebrow mb-10 text-brand-700">
          Latest position
        </Reveal>

        <Link
          href={`/insights/${insight.slug}`}
          className="group grid items-center gap-y-8 lg:grid-cols-12 lg:gap-x-14"
        >
          <Reveal variant="fade" className="lg:col-span-7">
            <ParallaxMedia
              src={insight.image}
              alt=""
              strength={0.12}
              sizes="(min-width: 1024px) 58vw, 100vw"
              priority
              className="aspect-16/10 rounded-3xl"
              imageClassName="transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
            />
          </Reveal>

          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <Badge tone="brand" size="sm">
                {insight.category}
              </Badge>
              <time
                dateTime={insight.date}
                className="text-[0.8125rem] text-ink-soft/70"
              >
                {formatDate(insight.date)}
              </time>
            </div>

            <h2 className="mt-6 text-title-lg font-medium text-ink transition-colors duration-300 group-hover:text-brand-700">
              {insight.title}
            </h2>

            <p className="mt-5 leading-relaxed text-ink-soft">{insight.excerpt}</p>

            <p className="mt-7 flex items-center gap-3 text-[0.8125rem] text-ink-soft/70">
              <span>{insight.practice}</span>
              <span aria-hidden className="h-3 w-px bg-steel-950/12" />
              <span>{insight.readingMinutes} min read</span>
            </p>
          </div>
        </Link>
      </Container>
    </section>
  );
}

function FilterChip({
  label,
  href,
  active,
}: {
  label: string;
  href: string;
  active: boolean;
}) {
  return (
    <li>
      <Link
        href={href}
        aria-current={active ? "true" : undefined}
        className={cn(
          "inline-flex rounded-full border px-3.5 py-1.5 font-mono text-[0.6875rem] tracking-[0.08em] uppercase transition-colors duration-300",
          active
            ? "border-transparent bg-steel-950 text-white"
            : "border-steel-950/12 bg-white text-ink-soft hover:border-steel-950/30 hover:text-ink",
        )}
      >
        {label}
      </Link>
    </li>
  );
}

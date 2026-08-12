import { PageHero } from "@/components/layout/page-hero";
import { Container, Section, SectionBody, SectionHeader } from "@/components/layout/section";
import { SectorRail } from "@/components/industries/sector-rail";
import { SectorArticle } from "@/components/industries/sector-article";
import { CaseStudyCard } from "@/components/case-studies/case-study-card";
import { Cta } from "@/components/sections/cta";
import { Reveal } from "@/components/animations/reveal";
import { ParallaxMedia } from "@/components/animations/parallax-media";
import { SplitText } from "@/components/animations/split-text";
import { Badge } from "@/components/ui/badge";
import { TextLink } from "@/components/ui/text-link";
import { caseStudies } from "@/data/case-studies";
import { images } from "@/data/images";
import { industries } from "@/data/industries";
import { pageMetadata } from "@/lib/seo";
import { pad } from "@/lib/utils";

export const metadata = pageMetadata({
  title: "Industries — sector context, not sector brochures",
  description:
    "Manufacturing, healthcare, finance, construction, retail, education, real estate, logistics, government and international groups: where enterprise transformation pays back first in each.",
  path: "/industries",
});

/** Presented separately: it is a delivery model rather than a vertical. */
const INTERNATIONAL_SLUG = "international";

const HERO_META = [
  { label: "Sectors", value: "Ten, in depth" },
  { label: "Approach", value: "Process before platform" },
  { label: "Constant", value: "The ledger reconciles" },
  { label: "Delivery", value: "UK · Gulf · APAC hours" },
];

export default function IndustriesPage() {
  const sectors = industries.filter((i) => i.slug !== INTERNATIONAL_SLUG);
  const international = industries.find((i) => i.slug === INTERNATIONAL_SLUG);

  return (
    <>
      <PageHero
        eyebrow="Industries"
        title="The technology repeats. The *constraints* do not."
        lead="A production line, a clinical rota and a construction programme all end up in the same ledger — but the way they get there is completely different. Sector knowledge is knowing which of those differences actually matters."
        primary={{ label: "Discuss your sector", href: "/contact" }}
        secondary={{ label: "See the method", href: "/about#how-we-work" }}
        meta={HERO_META}
        image={{ src: images.controlRoom, alt: "" }}
      />

      {/* --- Catalogue -------------------------------------------------- */}
      <Section spacing="lg">
        <Container>
          <div className="grid gap-x-12 gap-y-14 lg:grid-cols-12">
            <div className="lg:col-span-3">
              <SectorRail sectors={sectors} />
            </div>

            <div className="space-y-14 lg:col-span-9">
              {sectors.map((sector, i) => (
                <SectorArticle key={sector.slug} sector={sector} index={i} />
              ))}
            </div>
          </div>
        </Container>
      </Section>

      {/* --- International, as a delivery model ------------------------- */}
      {international ? (
        <section
          id={international.slug}
          className="on-dark relative isolate scroll-mt-24 overflow-hidden bg-steel-950 py-24 text-steel-100 sm:py-32"
        >
          <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
            <ParallaxMedia
              src={international.image}
              alt=""
              strength={0.08}
              sizes="100vw"
              className="absolute inset-0"
              imageClassName="opacity-25"
            />
            <div className="absolute inset-0 bg-linear-to-r from-steel-950 via-steel-950/92 to-steel-950/60" />
            <div className="grid-blueprint mask-fade-y absolute inset-0 opacity-40" />
          </div>

          <Container>
            <div className="max-w-3xl">
              <Reveal variant="fade">
                <Badge tone="brandDark" size="sm">
                  Cross-border delivery
                </Badge>
              </Reveal>

              <SplitText
                as="h2"
                text={`${international.name} — one operating model, *many* jurisdictions`}
                className="mt-7 text-display-md text-white"
              />

              <Reveal
                as="p"
                delay={0.14}
                className="mt-7 text-lg leading-relaxed text-steel-300"
              >
                {international.context}
              </Reveal>
            </div>

            <ol className="mt-16 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
              {international.opportunities.map((opportunity, i) => (
                <Reveal
                  as="li"
                  key={opportunity.title}
                  delay={i * 0.06}
                  className="border-t border-white/12 pt-6"
                >
                  <span className="font-mono text-[0.6875rem] text-brand-400/70">
                    {pad(i + 1)}
                  </span>
                  <h3 className="mt-4 text-[1rem] leading-snug font-medium text-white">
                    {opportunity.title}
                  </h3>
                  <p className="mt-3 text-[0.875rem] leading-relaxed text-steel-300">
                    {opportunity.description}
                  </p>
                </Reveal>
              ))}
            </ol>

            <Reveal variant="fade" className="mt-14">
              <div className="rule-hairline-dark" />
              <div className="flex flex-col gap-5 pt-6 sm:flex-row sm:items-center sm:justify-between">
                <ul className="flex flex-wrap gap-2">
                  {international.focus.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-white/12 px-3 py-1.5 font-mono text-[0.6875rem] text-steel-300"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
                <TextLink href="/contact" tone="dark">
                  Discuss a multi-territory programme
                </TextLink>
              </div>
            </Reveal>
          </Container>
        </section>
      ) : null}

      {/* --- Sector evidence -------------------------------------------- */}
      <Section tone="muted" spacing="lg">
        <Container>
          <SectionHeader
            eyebrow="Sector evidence"
            title="What this looks like as *delivered* work"
            lead="Representative engagements, written up in full: the constraint, the sequence, the technology and what changed operationally."
            aside={<TextLink href="/case-studies">All case studies</TextLink>}
          />

          <SectionBody>
            <div className="grid gap-6 md:grid-cols-3">
              {caseStudies.slice(0, 3).map((study, i) => (
                <Reveal key={study.slug} delay={i * 0.06} className="h-full">
                  <CaseStudyCard study={study} className="h-full" />
                </Reveal>
              ))}
            </div>
          </SectionBody>
        </Container>
      </Section>

      <Cta
        eyebrow="Your sector"
        title="Tell us the process that *costs the most* to run"
        lead="That is usually the fastest way into a useful conversation — more useful than a capability overview, and it tells us immediately whether we can help."
        primary={{ label: "Book a consultation", href: "/contact" }}
        secondary={{ label: "Explore services", href: "/services" }}
      />
    </>
  );
}

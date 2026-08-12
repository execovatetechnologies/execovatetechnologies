import Link from "next/link";
import { Check, Minus } from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { Container, Section, SectionBody, SectionHeader } from "@/components/layout/section";
import { ProcessRibbon } from "@/components/sections/process-ribbon";
import { Cta } from "@/components/sections/cta";
import { Reveal, RevealLine } from "@/components/animations/reveal";
import { ParallaxMedia } from "@/components/animations/parallax-media";
import { SplitText } from "@/components/animations/split-text";
import { Counter } from "@/components/animations/counter";
import { MediaBackdrop } from "@/components/sections/media-backdrop";
import { MediaFrame } from "@/components/sections/media-frame";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { IconTile } from "@/components/ui/card";
import { TextLink } from "@/components/ui/text-link";
import { credentials, governance, story } from "@/data/about";
import { capabilities, deliveryChain, leadership } from "@/data/company";
import { images } from "@/data/images";
import { pageMetadata } from "@/lib/seo";
import { pad } from "@/lib/utils";

export const metadata = pageMetadata({
  title: "About — business understanding, enterprise engineering",
  description:
    "Execovate Technologies pairs ACCA-qualified business leadership with enterprise engineering: one team from the commercial case through configuration, deployment and long-term operation.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Execovate"
        title="A partner that survives contact with your *finance* team"
        lead="Enterprise technology decisions are commercial decisions. We are built so that the people making the architecture call can also defend the business case behind it."
        primary={{ label: "Book a consultation", href: "/contact" }}
        secondary={{ label: "See how we work", href: "#how-we-work" }}
        aside={
          <ParallaxMedia
            src={images.workshop}
            alt="A delivery team working through a process map together"
            strength={0.1}
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="aspect-4/5 rounded-4xl"
            overlay="soft"
          />
        }
      />

      {/* --- Story ------------------------------------------------------- */}
      <Section spacing="lg">
        <Container>
          <div className="grid gap-y-12 lg:grid-cols-12 lg:gap-x-14">
            <div className="lg:col-span-5">
              <Reveal as="p" className="eyebrow text-brand-700">
                How the firm is set up
              </Reveal>
              <SplitText
                as="h2"
                text={story.headline}
                className="mt-7 text-title-xl text-ink"
              />

              <MediaFrame
                src={images.library}
                aspect="aspect-4/3 lg:aspect-4/5"
                sizes="(min-width: 1024px) 38vw, 100vw"
                caption="Two disciplines that usually sit in different firms, kept in one."
                className="mt-11"
              />
            </div>

            <div className="lg:col-span-7">
              <div className="space-y-6">
                {story.paragraphs.map((paragraph, i) => (
                  <Reveal
                    as="p"
                    key={i}
                    delay={i * 0.06}
                    className="text-[1.0625rem] leading-[1.7] text-ink-soft"
                  >
                    {paragraph}
                  </Reveal>
                ))}
              </div>

              {/* TODO (client): supply registered entity name, incorporation
                  details and office address for this note and the legal pages. */}
              <Reveal variant="fade" delay={0.2} className="mt-10">
                <div className="rule-hairline" />
                <p className="pt-6 text-[0.8125rem] leading-relaxed text-ink-soft/75">
                  Registered company details, office address and the full
                  leadership profiles are published on this page as they are
                  confirmed. Nothing on this site is asserted before then.
                </p>
              </Reveal>
            </div>
          </div>
        </Container>
      </Section>

      {/* --- Scope: the chain ------------------------------------------- */}
      <Section tone="dark" spacing="lg" id="scope">
        <MediaBackdrop src={images.architectureWhite} veil="whisper" desaturate>
          <div className="absolute inset-0 bg-[radial-gradient(52%_44%_at_88%_12%,rgba(112,214,209,0.14),transparent_66%)]" />
          <div className="absolute inset-0 bg-linear-to-b from-steel-950 via-transparent to-steel-950" />
        </MediaBackdrop>

        <Container>
          <SectionHeader
            eyebrow="What one team covers"
            tone="dark"
            title="Six stages, and *no* handover between them"
            lead="Most partners own two or three of these and subcontract the rest. The joins are where transformation programmes lose their reasoning."
          />

          <SectionBody>
            <ol className="grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
              {deliveryChain.map((link, i) => (
                <Reveal
                  as="li"
                  key={link.label}
                  delay={i * 0.05}
                  className="bg-[#080e1a] p-7"
                >
                  <div className="flex items-center justify-between gap-4">
                    <IconTile icon={link.icon} tone="dark" size="md" />
                    <span className="font-mono text-[0.6875rem] text-brand-400/60">
                      {pad(i + 1)}
                    </span>
                  </div>
                  <h3 className="mt-6 text-[1.125rem] font-medium text-white">
                    {link.label}
                  </h3>
                  <p className="mt-3 text-[0.9375rem] leading-relaxed text-steel-300">
                    {link.description}
                  </p>
                </Reveal>
              ))}
            </ol>
          </SectionBody>
        </Container>
      </Section>

      {/* --- Capability profile ------------------------------------------ */}
      <Section tone="muted" spacing="lg" id="capability">
        <Container>
          <SectionHeader
            eyebrow="Capability profile"
            title="Only what can be *evidenced*"
            lead="Two numbers appear on this page, and both are facts about our own team rather than claims about client outcomes."
          />

          <MediaFrame
            src={images.laboratory}
            aspect="aspect-16/9 sm:aspect-21/7"
            sizes="100vw"
            className="mt-14 sm:mt-16"
          />

          <SectionBody>
            <ul className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {capabilities.map((capability, i) => (
                <Reveal
                  as="li"
                  key={capability.label}
                  delay={i * 0.05}
                  className="border-t border-steel-950/12 pt-7"
                >
                  <div className="flex items-start justify-between gap-4">
                    <IconTile icon={capability.icon} tone="brand" size="sm" />
                    {capability.metric ? (
                      <span className="text-title-lg leading-none font-medium text-ink">
                        <Counter
                          value={capability.metric.value}
                          suffix={capability.metric.suffix}
                        />
                      </span>
                    ) : null}
                  </div>

                  <h3 className="mt-6 text-[1.0625rem] font-medium text-ink">
                    {capability.label}
                  </h3>
                  <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-soft">
                    {capability.detail}
                  </p>
                </Reveal>
              ))}
            </ul>
          </SectionBody>
        </Container>
      </Section>

      {/* --- Leadership -------------------------------------------------- */}
      <Section spacing="lg" id="leadership">
        <Container>
          <SectionHeader
            eyebrow="Leadership"
            title="Three accountabilities, named in the *engagement*"
            lead="Photographs and full biographies are pending. What is fixed is the division of accountability — every engagement has an owner for the commercial case, one for the architecture and one for the applications."
            aside={
              <Badge tone="muted" size="sm">
                Profiles pending
              </Badge>
            }
          />

          <SectionBody>
            <ul className="grid gap-6 lg:grid-cols-3">
              {leadership.map((leader, i) => (
                <Reveal as="li" key={leader.role} delay={i * 0.06}>
                  <article className="flex h-full flex-col rounded-3xl border border-steel-950/8 bg-canvas-muted p-7">
                    {/* Portrait slot, left intentionally abstract until real
                        photography is supplied. */}
                    <div
                      aria-hidden
                      className="grid-blueprint-light relative flex aspect-4/3 items-end overflow-hidden rounded-2xl border border-steel-950/8 bg-white p-5"
                    >
                      <span className="font-mono text-[0.6875rem] tracking-[0.12em] text-steel-400 uppercase">
                        Photograph to follow
                      </span>
                      <span className="absolute top-5 right-5 font-mono text-[0.6875rem] text-brand-700/60">
                        {pad(i + 1)}
                      </span>
                    </div>

                    <h3 className="mt-7 text-[1.125rem] leading-snug font-medium text-ink">
                      {leader.role}
                    </h3>

                    <ul className="mt-4 flex flex-wrap gap-1.5">
                      {leader.credentials.map((credential) => (
                        <li
                          key={credential}
                          className="rounded-full border border-steel-950/10 bg-white px-2.5 py-1 font-mono text-[0.625rem] tracking-[0.06em] text-ink-soft uppercase"
                        >
                          {credential}
                        </li>
                      ))}
                    </ul>

                    <p className="mt-6 text-[0.9375rem] leading-relaxed text-ink-soft">
                      {leader.focus}
                    </p>
                  </article>
                </Reveal>
              ))}
            </ul>
          </SectionBody>
        </Container>
      </Section>

      {/* --- Method + governance ---------------------------------------- */}
      <ProcessRibbon
        id="how-we-work"
        eyebrow="How we work"
        title="Five stages, each with an *exit condition*"
        lead="The failure mode in transformation programmes is moving to the next stage without satisfying the current one. Each stage below has to produce its output before the next begins."
        aside={<TextLink href="/case-studies">See it applied</TextLink>}
      >
        <div className="mt-14">
          <p className="eyebrow mb-8 text-brand-700">Engagement governance</p>

          <ul className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {governance.map((item, i) => (
              <Reveal as="li" key={item.title} delay={i * 0.05} className="flex gap-4">
                <IconTile icon={item.icon} tone="light" size="sm" />
                <div>
                  <h3 className="text-[1rem] leading-snug font-medium text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-soft">
                    {item.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </ProcessRibbon>

      {/* --- Credentials, both columns ----------------------------------- */}
      <Section spacing="lg" id="credentials">
        <Container>
          <SectionHeader
            eyebrow="Credentials"
            title="What we hold, and what we are *not* claiming"
            lead="Published side by side, because the second list is the one that usually gets omitted — and it is the one an enterprise procurement team will eventually ask about."
          />

          <SectionBody>
            <div className="grid gap-px overflow-hidden rounded-3xl border border-steel-950/8 bg-steel-950/8 lg:grid-cols-2">
              <div className="bg-white p-8 sm:p-10">
                <p className="eyebrow text-brand-700">Verified</p>
                <ul className="mt-7 space-y-4">
                  {credentials.held.map((item) => (
                    <li key={item} className="flex gap-3.5">
                      <Check
                        aria-hidden
                        strokeWidth={2}
                        className="mt-1 size-4 shrink-0 text-brand-600"
                      />
                      <span className="text-[0.9375rem] leading-relaxed text-ink-soft">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-canvas-muted p-8 sm:p-10">
                <p className="eyebrow text-steel-500">Not claimed</p>
                <ul className="mt-7 space-y-4">
                  {credentials.notClaimed.map((item) => (
                    <li key={item} className="flex gap-3.5">
                      <Minus
                        aria-hidden
                        strokeWidth={2}
                        className="mt-1 size-4 shrink-0 text-steel-400"
                      />
                      <span className="text-[0.9375rem] leading-relaxed text-ink-soft/85">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
                <p className="mt-8 border-t border-steel-950/10 pt-6 text-[0.8125rem] leading-relaxed text-ink-soft/70">
                  If any of these change, this page changes with them.
                </p>
              </div>
            </div>
          </SectionBody>
        </Container>
      </Section>

      {/* --- Careers teaser --------------------------------------------- */}
      <section className="relative isolate overflow-hidden border-y border-steel-950/8 bg-canvas-muted py-16 sm:py-20">
        <Container>
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <Reveal as="p" className="eyebrow text-brand-700">
                Careers
              </Reveal>
              <RevealLine
                as="h2"
                className="mt-5 text-title-md font-medium text-ink"
              >
                We hire for judgement, not for a list of logos
              </RevealLine>
              <Reveal as="p" delay={0.08} className="mt-4 leading-relaxed text-ink-soft">
                Engineers here sit in discovery sessions and go-live rooms. If
                you would rather be handed fully specified tickets, this is a
                poor fit — and we would rather say so now.
              </Reveal>
            </div>

            <Reveal variant="fade" delay={0.14} className="shrink-0">
              <Button asChild variant="primary" size="lg" withArrow>
                <Link href="/careers">See open roles</Link>
              </Button>
            </Reveal>
          </div>
        </Container>
      </section>

      <Cta
        eyebrow="Work with us"
        title="Bring the problem your last partner *handed back*"
        lead="Those conversations tend to be the most productive, because the constraint has already been discovered the expensive way."
        primary={{ label: "Book a consultation", href: "/contact" }}
        secondary={{ label: "Explore services", href: "/services" }}
      />
    </>
  );
}

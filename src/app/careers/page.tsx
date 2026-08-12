import { Container, Section, SectionBody, SectionHeader } from "@/components/layout/section";
import { PageHero } from "@/components/layout/page-hero";
import { RoleList } from "@/components/careers/role-list";
import { Cta } from "@/components/sections/cta";
import { Reveal } from "@/components/animations/reveal";
import { SplitText } from "@/components/animations/split-text";
import { MediaBackdrop } from "@/components/sections/media-backdrop";
import { MediaFrame } from "@/components/sections/media-frame";
import { benefits, hiringPrinciples, openRoles } from "@/data/careers";
import { images } from "@/data/images";
import { site } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";
import { pad } from "@/lib/utils";

export const metadata = pageMetadata({
  title: "Careers — enterprise problems, real ownership",
  description:
    "Open roles at Execovate Technologies across enterprise platforms, engineering, AI and delivery. We hire for judgement and expect engineers to sit with clients.",
  path: "/careers",
});

export default function CareersPage() {
  const disciplines = [...new Set(openRoles.map((role) => role.discipline))];

  return (
    <>
      <PageHero
        eyebrow="Careers"
        title="Small team. *Enterprise-scale* problems."
        lead="You will not be one of forty engineers on a delivery floor implementing someone else's design. You will be in the room where the design is argued about — and accountable for the result."
        primary={{ label: `Apply by email`, href: `mailto:${site.email}` }}
        secondary={{ label: "See open roles", href: "#roles" }}
        meta={[
          { label: "Open roles", value: `${openRoles.length} positions` },
          { label: "Disciplines", value: disciplines.join(" · ") },
          { label: "Base", value: "Karachi, Pakistan" },
          { label: "Arrangement", value: "Hybrid, genuinely flexible" },
        ]}
        image={{ src: images.officeDesks, alt: "" }}
      />

      {/* --- Hiring principles ------------------------------------------ */}
      <Section spacing="lg">
        <Container>
          <div className="grid gap-y-12 lg:grid-cols-12 lg:gap-x-14">
            <div className="lg:col-span-4">
              <Reveal as="p" className="eyebrow text-brand-700">
                How we hire
              </Reveal>
              <SplitText
                as="h2"
                text="Four things we are *actually* selecting for"
                className="mt-7 text-title-lg text-ink"
              />
              <Reveal as="p" delay={0.1} className="mt-7 leading-relaxed text-ink-soft">
                Read these before applying. They are the honest version of what
                the first conversation will be about.
              </Reveal>

              <MediaFrame
                src={images.workshop}
                aspect="aspect-4/3"
                sizes="(min-width: 1024px) 30vw, 100vw"
                caption="Engineers here sit in the discovery sessions, not just the sprint."
                className="mt-11"
              />
            </div>

            <ol className="lg:col-span-8">
              {hiringPrinciples.map((principle, i) => (
                <Reveal
                  as="li"
                  key={principle.title}
                  delay={i * 0.05}
                  className="group/row border-t border-steel-950/10 py-8 last:border-b"
                >
                  <div className="grid gap-x-10 gap-y-3 sm:grid-cols-12">
                    <div className="flex items-baseline gap-3 sm:col-span-5">
                      <span className="font-mono text-[0.6875rem] text-brand-700/70">
                        {pad(i + 1)}
                      </span>
                      <h3 className="text-[1.0625rem] leading-snug font-medium text-ink">
                        {principle.title}
                      </h3>
                    </div>
                    <p className="text-[0.9375rem] leading-relaxed text-ink-soft sm:col-span-7">
                      {principle.body}
                    </p>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
        </Container>
      </Section>

      {/* --- Open roles -------------------------------------------------- */}
      <Section tone="muted" spacing="lg" id="roles" className="scroll-mt-24">
        <Container>
          <SectionHeader
            eyebrow="Open roles"
            title="Currently *hiring* for"
            lead="Each role expands. If none of them fit but you think we should talk anyway, say so — that email gets read."
          />

          <SectionBody>
            <RoleList />

            {/* TODO (client): confirm which roles are actively open, and add
                compensation bands and start dates before publishing. */}
            <Reveal
              variant="fade"
              className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <p className="max-w-xl text-[0.8125rem] leading-relaxed text-ink-soft/75">
                Compensation is discussed in the first conversation rather than
                after three rounds. Bands are set against experience and the
                territory you are working from.
              </p>
              <a
                href={`mailto:${site.email}?subject=${encodeURIComponent(
                  "Speculative application",
                )}`}
                className="text-sm font-medium text-brand-700 underline decoration-brand-700/30 underline-offset-4 transition-colors hover:text-brand-800"
              >
                Send a speculative application
              </a>
            </Reveal>
          </SectionBody>
        </Container>
      </Section>

      {/* --- What you get ----------------------------------------------- */}
      <Section tone="dark" spacing="md">
        <MediaBackdrop src={images.officeInterior} veil="whisper" desaturate>
          <div className="absolute inset-0 bg-[radial-gradient(48%_44%_at_12%_16%,rgba(107,142,173,0.18),transparent_66%)]" />
          <div className="absolute inset-0 bg-linear-to-b from-steel-950 via-transparent to-steel-950" />
        </MediaBackdrop>

        <Container>
          <div className="grid gap-y-10 lg:grid-cols-12 lg:gap-x-14">
            <div className="lg:col-span-4">
              <Reveal as="p" className="eyebrow text-brand-400">
                What the job gives you
              </Reveal>
            </div>

            <ul className="grid gap-x-10 gap-y-7 lg:col-span-8 sm:grid-cols-2">
              {benefits.map((benefit, i) => (
                <Reveal
                  as="li"
                  key={benefit}
                  delay={i * 0.05}
                  className="border-t border-white/12 pt-5"
                >
                  <span className="font-mono text-[0.625rem] text-brand-400/70">
                    {pad(i + 1)}
                  </span>
                  <p className="mt-3 leading-relaxed text-steel-200">{benefit}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </Container>
      </Section>

      <Cta
        eyebrow="Applying"
        title="One email. *No* nine-stage funnel."
        lead="Send what you have worked on and what you want to work on next. If there is a fit, the first conversation is with someone who will actually work alongside you."
        primary={{ label: "Email your application", href: `mailto:${site.email}` }}
        secondary={{ label: "Read about the firm", href: "/about" }}
      />
    </>
  );
}

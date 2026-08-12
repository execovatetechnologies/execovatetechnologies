import Link from "next/link";
import { Info } from "lucide-react";
import { Container } from "@/components/layout/container";
import { Reveal } from "@/components/animations/reveal";
import { SplitText } from "@/components/animations/split-text";
import { ErpIntegration } from "@/components/diagrams/erp-integration";
import { MediaBackdrop } from "@/components/sections/media-backdrop";
import { Button } from "@/components/ui/button";
import { images } from "@/data/images";
import { findServiceGroup } from "@/data/services";
import { pad } from "@/lib/utils";

/** Nominative reference only — no partner status is claimed anywhere here. */
const PLATFORMS = [
  {
    name: "SAP",
    summary:
      "Finance, controlling, procurement and logistics configured against a process baseline your controllers recognise.",
    scope: ["Implementation", "Fit-gap", "Data migration", "Hypercare"],
  },
  {
    name: "Oracle",
    summary:
      "ERP, database and application work — including bringing heavy customisation back to supported extension patterns.",
    scope: ["Implementation", "Upgrade", "Tuning", "Consolidation"],
  },
];

const ENGAGEMENT = [
  "Consulting",
  "Implementation",
  "Integration",
  "Modernisation",
  "Support",
];

export function EnterprisePlatforms() {
  const group = findServiceGroup("enterprise-platforms");
  if (!group) return null;

  return (
    <section
      id="enterprise-platforms"
      className="on-dark relative isolate overflow-hidden bg-[#070c16] py-24 text-steel-100 sm:py-32 lg:py-40"
    >
      {/* Ambience: cabling at a whisper, an engineering grid, one wash. */}
      <MediaBackdrop src={images.networkCables} veil="soft">
        <div className="absolute inset-0 bg-[radial-gradient(58%_50%_at_18%_18%,rgba(112,214,209,0.15),transparent_66%)]" />
        <div className="absolute inset-0 bg-linear-to-b from-[#070c16] via-transparent to-[#070c16]" />
      </MediaBackdrop>

      <Container>
        <div className="grid gap-y-16 lg:grid-cols-12 lg:gap-x-14">
          {/* --- Argument ------------------------------------------------- */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <Reveal variant="fade" className="flex items-center gap-3">
                <span className="eyebrow text-brand-400">Flagship</span>
                <span aria-hidden className="h-px w-10 bg-brand-400/40" />
                <span className="eyebrow text-steel-500">{group.eyebrow}</span>
              </Reveal>

              <SplitText
                as="h2"
                delay={0.08}
                text="SAP and Oracle are *business* systems. We treat them that way."
                className="mt-7 text-display-md text-white"
              />

              <Reveal as="p" delay={0.16} className="mt-7 max-w-lg text-lg leading-relaxed text-steel-300">
                {group.description}
              </Reveal>

              <Reveal delay={0.24} className="mt-9">
                <Button asChild variant="light" size="lg" withArrow>
                  <Link href="/services#enterprise-platforms">
                    Enterprise platform services
                  </Link>
                </Button>
              </Reveal>

              {/* Honesty note. Deliberately visible — it is a trust signal. */}
              <Reveal
                variant="fade"
                delay={0.3}
                className="mt-10 flex max-w-md gap-3 border-l border-white/12 pl-4"
              >
                <Info aria-hidden className="mt-0.5 size-4 shrink-0 text-steel-500" />
                <p className="text-[0.8125rem] leading-relaxed text-steel-500">
                  Execovate is an independent consultancy. Product names are
                  referenced descriptively; we claim no partner status or
                  certification that has not been granted to us.
                </p>
              </Reveal>
            </div>
          </div>

          {/* --- Platforms and scope -------------------------------------- */}
          <div className="lg:col-span-7">
            <div className="grid gap-4 sm:grid-cols-2">
              {PLATFORMS.map((platform, i) => (
                <Reveal
                  key={platform.name}
                  variant="fade"
                  delay={i * 0.08}
                  className="group/panel relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.035] p-7 transition-colors duration-500 hover:border-brand-400/35 hover:bg-white/[0.06] sm:p-8"
                >
                  {/* Top hairline that lights up on hover. */}
                  <span
                    aria-hidden
                    className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-brand-400/60 to-transparent opacity-0 transition-opacity duration-500 group-hover/panel:opacity-100"
                  />

                  <div className="flex items-baseline justify-between gap-4">
                    <span className="text-title-lg leading-none font-semibold tracking-[-0.03em] text-white">
                      {platform.name}
                    </span>
                    <span className="font-mono text-[0.625rem] text-brand-400/70">
                      {pad(i + 1)}
                    </span>
                  </div>

                  <p className="mt-5 text-[0.9375rem] leading-relaxed text-steel-300">
                    {platform.summary}
                  </p>

                  <ul className="mt-7 flex flex-wrap gap-1.5">
                    {platform.scope.map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-white/10 px-2.5 py-1 font-mono text-[0.625rem] tracking-[0.1em] text-steel-400 uppercase"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              ))}
            </div>

            {/* Engagement scope, stated as a band rather than more cards. */}
            <Reveal variant="fade" delay={0.16} className="mt-10">
              <p className="eyebrow mb-5 text-steel-500">Engagement scope</p>
              <div className="rule-hairline-dark" />
              <ul className="flex flex-wrap gap-x-6 gap-y-3 pt-5">
                {ENGAGEMENT.map((item) => (
                  <li key={item} className="text-sm text-steel-200">
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>

            {/* The four services, as reasoning rather than a feature list. */}
            <ol className="mt-14 space-y-px">
              {group.services.map((service, i) => (
                <Reveal
                  as="li"
                  key={service.slug}
                  delay={i * 0.05}
                  className="group/row relative border-t border-white/10 last:border-b"
                >
                  <div className="grid gap-x-8 gap-y-4 py-7 sm:grid-cols-[1fr_1.15fr]">
                    <div className="flex gap-4">
                      <span className="mt-1 font-mono text-[0.625rem] text-brand-400/70">
                        {pad(i + 1)}
                      </span>
                      <div>
                        <h3 className="text-[1.0625rem] font-medium text-white">
                          {service.name}
                        </h3>
                        <p className="mt-2 text-[0.8125rem] leading-relaxed text-steel-400">
                          {service.tagline}
                        </p>
                      </div>
                    </div>
                    <p className="text-[0.9375rem] leading-relaxed text-steel-300">
                      {service.matters}
                    </p>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>

        {/* The integration argument is spatial, so it is drawn rather than
            described: nothing reaches the ERP core except through a contract. */}
        <Reveal variant="fade" className="mt-20 [--diagram-surface:#070c16] sm:mt-24">
          <p className="eyebrow mb-7 text-steel-500">
            Nothing touches the core directly
          </p>
          <ErpIntegration tone="dark" />
        </Reveal>
      </Container>
    </section>
  );
}

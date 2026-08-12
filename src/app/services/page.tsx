import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { Container } from "@/components/layout/container";
import { PracticeIndex } from "@/components/services/practice-index";
import {
  PracticeBlock,
  type PracticeVariant,
} from "@/components/services/practice-block";
import { EngagementModels } from "@/components/services/engagement-models";
import { ProcessRibbon } from "@/components/sections/process-ribbon";
import { Cta } from "@/components/sections/cta";
import { Reveal } from "@/components/animations/reveal";
import { serviceGroups } from "@/data/services";
import { images } from "@/data/images";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Services — enterprise platforms, AI, software, cloud",
  description:
    "Five practices under one accountable team: SAP and Oracle enterprise platforms, AI and automation, software engineering, cloud and DevOps, and long-term support.",
  path: "/services",
});

/** Each practice gets a different composition; the flagship carries the weight. */
const VARIANTS: Record<string, PracticeVariant> = {
  "enterprise-platforms": "flagship",
  "ai-automation": "spec",
  "software-engineering": "grid",
  "cloud-devops": "spec",
  "experience-support": "compact",
};

/** One photograph per practice, chosen for the work rather than the mood. */
const PRACTICE_IMAGES: Record<string, string> = {
  "enterprise-platforms": images.networkCables,
  "ai-automation": images.circuitry,
  "software-engineering": images.officeDesks,
  "cloud-devops": images.dataCentre,
  "experience-support": images.controlRoom,
};

const HERO_META = [
  { label: "Practices", value: "Five, one team" },
  { label: "Flagship", value: "SAP & Oracle" },
  { label: "Scope", value: "Strategy to support" },
  { label: "Engagements", value: "Assessment to managed" },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Consulting that *stays* for the build, and the run"
        lead="Most partners hand over at the point where risk concentrates — between the decision and the deployment. We are structured so that handover never happens."
        detail="Five practices, one accountable team, one commercial conversation. Where a package or a process change is the better answer, that is what we will recommend."
        primary={{ label: "Book a consultation", href: "/contact" }}
        secondary={{ label: "See engagement shapes", href: "#engagements" }}
        meta={HERO_META}
        image={{ src: images.engineeringDrawings, alt: "" }}
      />

      <PracticeIndex />

      {serviceGroups.map((group, i) => (
        <PracticeBlock
          key={group.slug}
          group={group}
          index={i}
          variant={VARIANTS[group.slug] ?? "spec"}
          image={
            PRACTICE_IMAGES[group.slug]
              ? { src: PRACTICE_IMAGES[group.slug], alt: "" }
              : undefined
          }
        />
      ))}

      <ScopeNote />

      <EngagementModels />

      <ProcessRibbon
        lead="The same five stages apply whether the work is an ERP programme or a single integration. What changes is the depth of each one."
      />

      <Cta
        eyebrow="Next step"
        title="Start with the *assessment*. Decide the rest afterwards."
        lead="A short, bounded piece of work that produces a written position on what to change and what to leave alone — including the option of not proceeding."
        primary={{ label: "Request an assessment", href: "/contact" }}
        secondary={{ label: "See case studies", href: "/case-studies" }}
      />
    </>
  );
}

/**
 * A deliberate honesty note between the practice stack and the commercial
 * section. Enterprise buyers read this kind of statement as a credibility
 * signal, and it is true.
 */
function ScopeNote() {
  return (
    <section className="border-y border-steel-950/8 bg-canvas py-16 sm:py-20">
      <Container>
        <div className="grid gap-y-8 lg:grid-cols-12 lg:gap-x-14">
          <Reveal as="p" className="eyebrow text-brand-700 lg:col-span-3">
            What we will not do
          </Reveal>

          <div className="lg:col-span-9">
            <Reveal
              as="p"
              delay={0.06}
              className="max-w-3xl text-title-xs text-ink"
            >
              We do not claim vendor partner status we have not been granted, we
              do not staff an engagement with people you never met at the pitch,
              and we do not recommend a build when a supported configuration
              will do the same job.
            </Reveal>

            <Reveal
              as="p"
              delay={0.12}
              className="mt-6 max-w-2xl leading-relaxed text-ink-soft"
            >
              If a certification or partnership becomes relevant to your
              procurement process, we will tell you exactly what we hold and
              what we do not.
            </Reveal>

            <Reveal variant="fade" delay={0.18} className="mt-8">
              <Link
                href="/about"
                className="group inline-flex items-center gap-2 text-sm font-medium text-brand-700 transition-colors hover:text-brand-800"
              >
                How we are set up
                <ArrowRight
                  aria-hidden
                  className="size-4 transition-transform duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1"
                />
              </Link>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}

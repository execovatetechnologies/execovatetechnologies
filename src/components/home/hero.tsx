import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Container } from "@/components/layout/container";
import { Reveal } from "@/components/animations/reveal";
import { SplitText } from "@/components/animations/split-text";
import { Magnetic } from "@/components/animations/magnetic";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { HeroLattice } from "@/components/home/hero-lattice";
import { deliveryChain } from "@/data/company";
import { site } from "@/lib/site";
import { pad } from "@/lib/utils";

/** Only claims that have been verified. No invented metrics. */
const CREDENTIALS = [
  "Strategy to support, one team",
  "SAP & Oracle at the core",
  "7+ years DevOps engineering",
];

export function Hero() {
  return (
    <section className="on-dark relative isolate overflow-hidden bg-steel-950 text-steel-100">
      <HeroBackdrop />

      <Container className="relative flex min-h-svh flex-col pt-32 pb-10 sm:pt-36 lg:pt-36">
        <div className="grid flex-1 items-center gap-y-14 lg:grid-cols-12 lg:gap-x-6">
          {/* --- Message ------------------------------------------------- */}
          <div className="lg:col-span-6">
            <Reveal variant="fade">
              <Badge tone="brandDark" dot>
                {site.tagline}
              </Badge>
            </Reveal>

            <SplitText
              as="h1"
              delay={0.12}
              text="Transformation fails in the gap between *strategy* and execution."
              className="mt-8 text-display-lg text-white"
            />

            <Reveal as="p" variant="fade" delay={0.5} className="mt-8 max-w-xl text-lg leading-relaxed text-steel-300 sm:text-xl">
              We work on both sides of it. The people who read your close cycle
              and your commercial case are the people who configure the ERP and
              run the pipeline that ships it.
            </Reveal>

            <Reveal
              variant="fade"
              delay={0.62}
              className="mt-11 flex flex-col items-start gap-4 sm:flex-row sm:items-center"
            >
              <Magnetic strength={7}>
                <Button asChild variant="brand" size="lg" withArrow>
                  <Link href="/contact">Book a consultation</Link>
                </Button>
              </Magnetic>

              <Button asChild variant="outlineDark" size="lg">
                <Link href="/services">Explore solutions</Link>
              </Button>
            </Reveal>

            {/* Trust indicators: verified facts only, kept to one quiet line. */}
            <Reveal variant="fade" delay={0.72} className="mt-9">
              <ul className="flex flex-wrap items-center gap-x-5 gap-y-2.5">
                {CREDENTIALS.map((item, i) => (
                  <li
                    key={item}
                    className="flex items-center gap-5 text-[0.8125rem] text-steel-400"
                  >
                    {item}
                    {i < CREDENTIALS.length - 1 ? (
                      <span aria-hidden className="h-3 w-px bg-white/12" />
                    ) : null}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          {/* --- Centrepiece -------------------------------------------- */}
          <div className="lg:col-span-6">
            <div className="relative lg:pl-2 xl:-mr-8">
              <div className="mb-5 flex items-center justify-between gap-4 border-b border-white/10 pb-3">
                <span className="eyebrow text-steel-500">
                  Execovate delivery model
                </span>
                <span className="font-mono text-[0.625rem] tracking-[0.12em] text-brand-400 uppercase">
                  Four layers · one team
                </span>
              </div>
              <HeroLattice />
            </div>
          </div>
        </div>

        {/* --- Scope chain + scroll cue ---------------------------------- */}
        <Reveal variant="fade" delay={0.9} className="mt-12 lg:mt-14">
          <div className="rule-hairline-dark" />
          <div className="flex flex-col gap-7 pt-6 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
            <ol className="grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-3 lg:flex lg:items-center lg:gap-x-2">
              {deliveryChain.map((link, i) => (
                <li key={link.label} className="flex items-center gap-2">
                  <span className="flex items-baseline gap-2">
                    <span className="font-mono text-[0.625rem] text-brand-400/70">
                      {pad(i + 1)}
                    </span>
                    <span className="text-sm font-medium text-steel-200">
                      {link.label}
                    </span>
                  </span>
                  {i < deliveryChain.length - 1 ? (
                    <ChevronRight
                      aria-hidden
                      className="hidden size-3.5 shrink-0 text-steel-600 lg:ml-1 lg:block"
                    />
                  ) : null}
                </li>
              ))}
            </ol>

            <ScrollCue />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

/** Layered ambience: engineering grid, two brand washes, a settling vignette. */
function HeroBackdrop() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
      <div className="grid-blueprint mask-fade-b absolute inset-0 opacity-70" />
      <div className="absolute inset-0 bg-[radial-gradient(62%_54%_at_72%_26%,rgba(112,214,209,0.16),transparent_68%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(48%_46%_at_6%_88%,rgba(107,142,173,0.14),transparent_70%)]" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-linear-to-b from-transparent to-steel-950" />
    </div>
  );
}

function ScrollCue() {
  return (
    <div className="flex shrink-0 items-center gap-3 lg:justify-end">
      <span className="eyebrow text-steel-500">Scroll</span>
      <span
        aria-hidden
        className="relative block h-10 w-px overflow-hidden bg-white/12"
      >
        <span className="animate-cue absolute inset-0 bg-linear-to-b from-transparent via-brand-400 to-transparent" />
      </span>
    </div>
  );
}

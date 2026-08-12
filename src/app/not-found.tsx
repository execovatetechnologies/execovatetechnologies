import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/layout/container";
import { Reveal } from "@/components/animations/reveal";
import { SplitText } from "@/components/animations/split-text";
import { Magnetic } from "@/components/animations/magnetic";
import { Button } from "@/components/ui/button";
import { site } from "@/lib/site";
import { pad } from "@/lib/utils";

// `not-found.tsx` does not honour a metadata export — Next.js serves the root
// defaults and injects `noindex` itself for 404 responses.
const destinations = [
  {
    label: "Services",
    href: "/services",
    note: "Five practices, from ERP to cloud operations",
  },
  {
    label: "Industries",
    href: "/industries",
    note: "Ten sectors and what transformation means in each",
  },
  {
    label: "Technology ecosystem",
    href: "/solutions",
    note: "The platforms and stack we build and operate on",
  },
  {
    label: "Case studies",
    href: "/case-studies",
    note: "Representative engagement patterns, end to end",
  },
  {
    label: "Insights",
    href: "/insights",
    note: "Written positions on enterprise delivery",
  },
  {
    label: "Contact",
    href: "/contact",
    note: "Book a consultation, or reach us directly",
  },
];

export default function NotFound() {
  return (
    <section className="on-dark relative isolate flex min-h-[86vh] items-center overflow-hidden bg-steel-950 text-steel-100">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="grid-blueprint mask-fade-y absolute inset-0 opacity-70" />
        <div className="absolute inset-0 bg-[radial-gradient(58%_52%_at_78%_16%,rgba(112,214,209,0.14),transparent_68%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(44%_42%_at_2%_88%,rgba(107,142,173,0.12),transparent_70%)]" />
      </div>

      {/* Oversized status code, set as architecture rather than illustration. */}
      <span
        aria-hidden
        className="pointer-events-none absolute -right-6 bottom-[-3vw] -z-10 font-mono text-[34vw] leading-none font-medium tracking-[-0.04em] text-white/[0.035] select-none sm:right-4 sm:text-[24vw] lg:text-[17vw]"
      >
        404
      </span>

      <Container className="py-32 sm:py-40">
        <div className="grid gap-x-16 gap-y-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Reveal as="p" variant="fade" className="eyebrow text-brand-400">
              Error 404
            </Reveal>

            <SplitText
              as="h1"
              delay={0.1}
              text="Nothing is *deployed* at this address."
              className="mt-7 max-w-2xl text-display-md text-white"
            />

            <Reveal
              as="p"
              variant="fade"
              delay={0.42}
              className="mt-8 max-w-xl text-lg leading-relaxed text-steel-300"
            >
              The page moved, the link is stale, or the URL picked up a typo on
              the way here. None of that is yours to debug — pick a destination,
              or send us the link you followed and we will fix the route.
            </Reveal>

            <Reveal
              variant="fade"
              delay={0.52}
              className="mt-11 flex flex-col items-start gap-4 sm:flex-row sm:items-center"
            >
              <Magnetic strength={7}>
                <Button asChild variant="brand" size="lg" withArrow>
                  <Link href="/">Back to the homepage</Link>
                </Button>
              </Magnetic>
              <Button asChild variant="outlineDark" size="lg">
                <a
                  href={`mailto:${site.email}?subject=${encodeURIComponent(
                    "Broken link on execovate.com",
                  )}`}
                >
                  Report the broken link
                </a>
              </Button>
            </Reveal>
          </div>

          {/* Index of destinations, laid out as a routing table. */}
          <nav aria-label="Suggested pages" className="lg:col-span-6 lg:pl-8">
            <Reveal
              as="p"
              variant="fade"
              delay={0.3}
              className="eyebrow text-steel-500"
            >
              Where you were probably going
            </Reveal>

            <ul className="mt-7">
              {destinations.map((destination, i) => (
                <Reveal
                  as="li"
                  key={destination.href}
                  variant="fade"
                  delay={0.34 + i * 0.05}
                  className="border-t border-white/12 last:border-b"
                >
                  <Link
                    href={destination.href}
                    className="group flex items-baseline gap-4 py-5 transition-colors"
                  >
                    <span
                      aria-hidden
                      className="font-mono text-[0.625rem] text-brand-400/60"
                    >
                      {pad(i + 1)}
                    </span>
                    <span className="flex-1">
                      <span className="flex items-center gap-2 text-[1.0625rem] leading-snug font-medium text-white transition-colors duration-300 group-hover:text-brand-300">
                        {destination.label}
                        <ArrowUpRight
                          aria-hidden
                          className="size-3.5 shrink-0 text-brand-400/70 transition-transform duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                      </span>
                      <span className="mt-1.5 block text-[0.875rem] leading-relaxed text-steel-400">
                        {destination.note}
                      </span>
                    </span>
                  </Link>
                </Reveal>
              ))}
            </ul>
          </nav>
        </div>
      </Container>
    </section>
  );
}

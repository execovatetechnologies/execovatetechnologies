import Link from "next/link";
import { ArrowDownRight } from "lucide-react";
import { Container } from "@/components/layout/container";
import { Reveal } from "@/components/animations/reveal";
import { serviceGroups } from "@/data/services";
import { pad } from "@/lib/utils";

/**
 * Jump index for the practice sections below. Reads as a table of contents
 * rather than a card grid — the page's first impression is structure, not
 * decoration.
 */
export function PracticeIndex() {
  return (
    <section className="relative isolate border-b border-steel-950/8 bg-canvas-muted py-14 sm:py-16">
      <Container>
        <div className="flex flex-col gap-8 sm:flex-row sm:items-baseline sm:justify-between">
          <Reveal as="p" className="eyebrow text-brand-700">
            Five practices
          </Reveal>
          <Reveal
            as="p"
            delay={0.08}
            className="max-w-md text-[0.9375rem] leading-relaxed text-ink-soft"
          >
            One engagement can draw on any of them. Most start with an
            assessment and pick up the others as the sequence demands.
          </Reveal>
        </div>

        <ol className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-steel-950/8 bg-steel-950/8 sm:grid-cols-2 lg:grid-cols-5">
          {serviceGroups.map((group, i) => (
            <li key={group.slug}>
              <Link
                href={`#${group.slug}`}
                className="group flex h-full flex-col justify-between gap-8 bg-white p-6 transition-colors duration-400 hover:bg-canvas-muted"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="font-mono text-[0.6875rem] text-brand-700">
                    {pad(i + 1)}
                  </span>
                  <ArrowDownRight
                    aria-hidden
                    strokeWidth={1.6}
                    className="size-4 shrink-0 text-steel-400 transition-transform duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:text-brand-700"
                  />
                </div>

                <div>
                  <p className="text-[1.0625rem] leading-snug font-medium text-ink">
                    {group.name}
                  </p>
                  <p className="mt-2 text-[0.8125rem] text-ink-soft/80">
                    {group.services.length} services
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

import Link from "next/link";
import { ParallaxMedia } from "@/components/animations/parallax-media";
import { Reveal } from "@/components/animations/reveal";
import { IconTile } from "@/components/ui/card";
import type { Industry } from "@/data/industries";
import { pad } from "@/lib/utils";

/**
 * One sector, presented as an editorial entry: the operational reality first,
 * then where transformation tends to pay back, then the systems involved.
 */
export function SectorArticle({
  sector,
  index,
}: {
  sector: Industry;
  index: number;
}) {
  return (
    <article
      id={sector.slug}
      className="scroll-mt-24 border-t border-steel-950/10 pt-12 first:border-t-0 first:pt-0"
    >
      <div className="grid gap-x-10 gap-y-8 lg:grid-cols-12">
        {/* --- Identity + image ----------------------------------------- */}
        <div className="lg:col-span-5">
          <div className="flex items-center gap-4">
            <span className="font-mono text-[0.6875rem] text-brand-700/70">
              {pad(index + 1)}
            </span>
            <IconTile icon={sector.icon} tone="brand" size="sm" />
          </div>

          <h2 className="mt-6 text-title-md font-medium text-ink">
            {sector.name}
          </h2>
          <p className="mt-3 text-[1.0625rem] text-brand-700">
            {sector.tagline}
          </p>

          <Reveal variant="scale-in" className="mt-8">
            <ParallaxMedia
              src={sector.image}
              alt={`${sector.name} — representative operating environment`}
              strength={0.1}
              sizes="(min-width: 1024px) 34vw, 100vw"
              className="aspect-[16/10] rounded-2xl"
              overlay="soft"
            />
          </Reveal>
        </div>

        {/* --- Argument -------------------------------------------------- */}
        <div className="lg:col-span-7">
          <p className="text-[1.0625rem] leading-relaxed text-ink-soft">
            {sector.context}
          </p>

          <p className="eyebrow mt-10 text-steel-500">Where it pays back first</p>

          <ol className="mt-6 grid gap-x-8 gap-y-7 sm:grid-cols-2">
            {sector.opportunities.map((opportunity) => (
              <li key={opportunity.title} className="group/opp">
                <h3 className="text-[0.9375rem] font-medium text-ink">
                  {opportunity.title}
                </h3>
                <span
                  aria-hidden
                  className="mt-3 block h-px w-10 origin-left bg-brand-600/60 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/opp:scale-x-[2]"
                />
                <p className="mt-3 text-[0.875rem] leading-relaxed text-ink-soft">
                  {opportunity.description}
                </p>
              </li>
            ))}
          </ol>

          <div className="mt-10 flex flex-wrap items-center gap-2">
            {sector.focus.map((item) => (
              <span
                key={item}
                className="rounded-full border border-steel-950/10 bg-canvas-muted px-3 py-1.5 font-mono text-[0.6875rem] tracking-[0.02em] text-ink-soft"
              >
                {item}
              </span>
            ))}
            <Link
              href="/contact"
              className="ml-1 text-[0.8125rem] font-medium text-brand-700 underline decoration-brand-700/30 underline-offset-4 transition-colors hover:text-brand-800"
            >
              Discuss this sector
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}

import { Reveal } from "@/components/animations/reveal";
import { TechLogo } from "@/components/brand/tech-logo";
import { techCategories } from "@/data/technologies";
import { pad } from "@/lib/utils";

/**
 * The stack drawn as a stack. Each layer is inset a little further than the one
 * above it, so the section reads as an architecture diagram rather than a list —
 * the grouping is the argument, and depth makes it legible at a glance.
 */
export function StackDiagram() {
  return (
    <ol className="relative">
      {techCategories.map((category, i) => (
        <Reveal
          as="li"
          key={category.slug}
          delay={i * 0.04}
          className="group/layer relative"
        >
          {/* Progressive inset, capped so the lowest layers stay readable. */}
          <div
            id={category.slug}
            className="scroll-mt-28"
            style={{
              marginInlineStart: `calc(${Math.min(i, 5)} * 0.75rem)`,
              marginInlineEnd: `calc(${Math.min(techCategories.length - 1 - i, 5)} * 0.375rem)`,
            }}
          >
            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.025] transition-colors duration-500 group-hover/layer:border-brand-400/30 group-hover/layer:bg-white/[0.055]">
              {/* Left edge accent, filling on hover. */}
              <span
                aria-hidden
                className="absolute inset-y-0 left-0 w-px origin-bottom scale-y-[0.15] bg-brand-400/70 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/layer:scale-y-100"
              />

              <div className="grid gap-x-8 gap-y-4 p-5 sm:p-6 lg:grid-cols-12 lg:items-center">
                <div className="flex items-center gap-3.5 lg:col-span-4">
                  <span className="font-mono text-[0.625rem] text-brand-400/60">
                    {pad(i + 1)}
                  </span>
                  <category.icon
                    aria-hidden
                    strokeWidth={1.6}
                    className="size-[1.125rem] shrink-0 text-brand-300"
                  />
                  <h3 className="text-[1.0625rem] leading-snug font-medium text-white">
                    {category.name}
                  </h3>
                </div>

                <p className="text-[0.875rem] leading-relaxed text-steel-400 lg:col-span-5">
                  {category.rationale}
                </p>

                <ul className="flex flex-wrap gap-x-3 gap-y-1.5 lg:col-span-3 lg:justify-end">
                  {category.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-1.5 text-[0.8125rem] font-medium text-steel-300 transition-colors duration-500 group-hover/layer:text-white"
                    >
                      <TechLogo name={item} className="size-3.5 text-steel-400" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Connector between layers. */}
          {i < techCategories.length - 1 ? (
            <span
              aria-hidden
              className="mx-auto block h-3 w-px bg-linear-to-b from-brand-400/40 to-transparent"
            />
          ) : null}
        </Reveal>
      ))}
    </ol>
  );
}

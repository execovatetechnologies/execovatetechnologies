"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { industries } from "@/data/industries";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { EASE_OUT_EXPO } from "@/lib/motion";
import { cn, pad } from "@/lib/utils";

/**
 * Vertical tablist wired to a single detail panel. Implemented as a real
 * tablist — arrow keys move between industries, and only the active tab is in
 * the tab sequence — because a decorative selector that keyboard users cannot
 * operate is not an interaction, it is an obstacle.
 */
export function IndustriesExplorer() {
  const [activeSlug, setActiveSlug] = useState(industries[0].slug);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const reduced = useReducedMotion();

  const activeIndex = Math.max(
    0,
    industries.findIndex((industry) => industry.slug === activeSlug),
  );
  const industry = industries[activeIndex];

  function focusTab(index: number) {
    const next = (index + industries.length) % industries.length;
    setActiveSlug(industries[next].slug);
    tabRefs.current[next]?.focus();
  }

  function onKeyDown(event: React.KeyboardEvent) {
    const keys: Record<string, number> = {
      ArrowDown: activeIndex + 1,
      ArrowRight: activeIndex + 1,
      ArrowUp: activeIndex - 1,
      ArrowLeft: activeIndex - 1,
      Home: 0,
      End: industries.length - 1,
    };

    if (!(event.key in keys)) return;
    event.preventDefault();
    focusTab(keys[event.key]);
  }

  const transition = reduced
    ? { duration: 0 }
    : { duration: 0.55, ease: EASE_OUT_EXPO };

  return (
    <div className="grid gap-y-10 lg:grid-cols-12 lg:gap-x-12">
      {/* --- Selector -------------------------------------------------- */}
      <div
        role="tablist"
        aria-label="Industries"
        aria-orientation="vertical"
        onKeyDown={onKeyDown}
        className={cn(
          "flex gap-1 lg:col-span-4 lg:flex-col lg:gap-0",
          // On small screens this becomes a horizontal strip that scrolls.
          "-mx-5 overflow-x-auto px-5 pb-2 lg:mx-0 lg:overflow-visible lg:px-0 lg:pb-0",
        )}
      >
        {industries.map((item, i) => {
          const selected = item.slug === activeSlug;

          return (
            <button
              key={item.slug}
              ref={(node) => {
                tabRefs.current[i] = node;
              }}
              role="tab"
              type="button"
              id={`industry-tab-${item.slug}`}
              aria-selected={selected}
              aria-controls={`industry-panel-${item.slug}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActiveSlug(item.slug)}
              className={cn(
                "group relative flex shrink-0 items-center gap-3 rounded-full px-4 py-2.5 text-left whitespace-nowrap transition-colors duration-300",
                "lg:w-full lg:rounded-none lg:border-t lg:border-white/10 lg:px-0 lg:py-4",
                selected
                  ? "bg-white/[0.07] text-white lg:bg-transparent"
                  : "text-steel-400 hover:text-steel-100",
              )}
            >
              {/* Active marker: a teal rule that scales in from the left. */}
              <span
                aria-hidden
                className={cn(
                  "absolute -top-px left-0 hidden h-px w-full origin-left bg-brand-400 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] lg:block",
                  selected ? "scale-x-100" : "scale-x-0",
                )}
              />
              <span className="font-mono text-[0.625rem] text-brand-400/70 lg:w-6">
                {pad(i + 1)}
              </span>
              <item.icon
                aria-hidden
                strokeWidth={1.6}
                className={cn(
                  "size-4 shrink-0 transition-colors duration-300",
                  selected ? "text-brand-400" : "text-steel-500",
                )}
              />
              <span className="text-[0.9375rem] font-medium">{item.name}</span>
            </button>
          );
        })}
      </div>

      {/* --- Panel ----------------------------------------------------- */}
      <div className="lg:col-span-8">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={industry.slug}
            role="tabpanel"
            id={`industry-panel-${industry.slug}`}
            aria-labelledby={`industry-tab-${industry.slug}`}
            tabIndex={0}
            initial={{ opacity: 0, y: reduced ? 0 : 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reduced ? 0 : -8 }}
            transition={transition}
            className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03]"
          >
            {/* Taller crop on phones: the caption sits inside the image, and a
                16:7 band leaves it nothing to breathe into. */}
            <div className="relative aspect-3/2 w-full overflow-hidden bg-steel-900 sm:aspect-16/7">
              <Image
                src={industry.image}
                alt={`${industry.name} operating environment`}
                fill
                sizes="(min-width: 1024px) 60vw, 100vw"
                className="object-cover opacity-60"
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-linear-to-t from-steel-950 via-steel-950/55 to-steel-950/10"
              />
              <div className="absolute inset-x-0 bottom-0 p-7 sm:p-9">
                <p className="eyebrow text-brand-400">{industry.tagline}</p>
                <h3 className="mt-3 text-2xl font-medium tracking-[-0.02em] text-white sm:text-3xl">
                  {industry.name}
                </h3>
              </div>
            </div>

            <div className="p-7 sm:p-9">
              <p className="max-w-2xl leading-relaxed text-steel-300">
                {industry.context}
              </p>

              <p className="eyebrow mt-10 mb-5 text-steel-500">
                Where transformation pays back first
              </p>
              <div className="grid gap-x-10 gap-y-7 sm:grid-cols-2">
                {industry.opportunities.map((opportunity) => (
                  <div key={opportunity.title}>
                    <h4 className="flex gap-2.5 text-[0.9375rem] font-medium text-white">
                      <span
                        aria-hidden
                        className="mt-2 size-1 shrink-0 rounded-full bg-brand-400"
                      />
                      {opportunity.title}
                    </h4>
                    <p className="mt-2 pl-[0.875rem] text-[0.875rem] leading-relaxed text-steel-400">
                      {opportunity.description}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4 border-t border-white/10 pt-6">
                <ul className="flex flex-wrap gap-1.5">
                  {industry.focus.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-white/10 px-2.5 py-1 font-mono text-[0.625rem] tracking-[0.08em] text-steel-400 uppercase"
                    >
                      {item}
                    </li>
                  ))}
                </ul>

                <Link
                  href="/industries"
                  className="group/link ml-auto inline-flex items-center gap-1.5 text-sm font-medium text-brand-300 transition-colors hover:text-brand-200"
                >
                  Industry detail
                  <ArrowUpRight
                    aria-hidden
                    className="size-4 transition-transform duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                  />
                </Link>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

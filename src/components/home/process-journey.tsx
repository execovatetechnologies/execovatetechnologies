"use client";

import { useRef, useState } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/motion";
import { processStages } from "@/data/process";
import { cn, pad } from "@/lib/utils";

/**
 * Scroll-driven journey. The stages are ordinary flow content — the storytelling
 * is a sticky index whose active item and progress rail track the scroll, which
 * keeps the section readable without JavaScript and avoids pinning (and the
 * layout jumps that come with it).
 */
export function ProcessJourney() {
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      const stages = gsap.utils.toArray<HTMLElement>("[data-stage]", root.current);

      stages.forEach((stage, i) => {
        ScrollTrigger.create({
          trigger: stage,
          start: "top 62%",
          end: "bottom 62%",
          onToggle: (self) => {
            if (self.isActive) setActive(i);
          },
        });
      });

      gsap.fromTo(
        "[data-rail]",
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          transformOrigin: "top center",
          scrollTrigger: {
            trigger: root.current,
            start: "top 62%",
            end: "bottom 62%",
            scrub: 0.4,
          },
        },
      );
    },
    { scope: root },
  );

  return (
    <div ref={root} className="grid lg:grid-cols-12 lg:gap-x-14">
      {/* --- Sticky index -------------------------------------------------- */}
      <div aria-hidden className="hidden lg:col-span-4 lg:block">
        <div className="sticky top-32">
          <p className="eyebrow mb-7 text-steel-400">Delivery journey</p>

          <div className="relative pl-6">
            {/* Rail: a static track with a scroll-driven fill. */}
            <span className="absolute top-1 left-0 h-[calc(100%-0.5rem)] w-px bg-steel-950/10" />
            <span
              data-rail
              className="absolute top-1 left-0 h-[calc(100%-0.5rem)] w-px scale-y-0 bg-brand-500"
            />

            <ol className="space-y-5">
              {processStages.map((stage, i) => (
                <li
                  key={stage.id}
                  className={cn(
                    "flex items-baseline gap-3 transition-colors duration-500",
                    i === active ? "text-ink" : "text-steel-400",
                  )}
                >
                  <span
                    className={cn(
                      "font-mono text-[0.625rem] transition-colors duration-500",
                      i === active ? "text-brand-600" : "text-steel-300",
                    )}
                  >
                    {pad(i + 1)}
                  </span>
                  <span
                    className={cn(
                      "text-lg tracking-[-0.012em] transition-all duration-500",
                      i === active ? "font-medium" : "",
                    )}
                  >
                    {stage.name}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>

      {/* --- Stages -------------------------------------------------------- */}
      <ol className="lg:col-span-8">
        {processStages.map((stage, i) => (
          <li
            key={stage.id}
            data-stage
            data-animate="fade-up"
            className="border-t border-steel-950/10 py-12 first:border-t-0 first:pt-0 sm:py-14"
          >
            <div className="flex items-baseline gap-4">
              <span className="font-mono text-[0.6875rem] text-brand-600">
                {pad(i + 1)}
              </span>
              <h3 className="text-2xl font-medium tracking-[-0.02em] text-ink sm:text-3xl">
                {stage.name}
              </h3>
            </div>

            <p className="accent-serif mt-5 max-w-xl text-xl leading-snug text-ink sm:text-2xl">
              {stage.question}
            </p>

            <p className="mt-5 max-w-2xl leading-relaxed text-ink-soft">
              {stage.summary}
            </p>

            <ul className="mt-8 grid gap-x-10 gap-y-3 sm:grid-cols-2">
              {stage.activities.map((activity) => (
                <li
                  key={activity}
                  className="flex gap-2.5 text-[0.9375rem] leading-relaxed text-ink-soft"
                >
                  <span
                    aria-hidden
                    className="mt-2 size-1 shrink-0 rounded-full bg-steel-300"
                  />
                  {activity}
                </li>
              ))}
            </ul>

            <p className="mt-8 flex flex-wrap items-baseline gap-x-3 gap-y-1 border-l-2 border-brand-400 pl-4">
              <span className="eyebrow text-steel-400">You receive</span>
              <span className="text-[0.9375rem] font-medium text-ink">
                {stage.output}
              </span>
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
}

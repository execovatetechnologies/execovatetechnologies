"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";

type CounterProps = {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  className?: string;
};

/**
 * Counts up to `value` when scrolled into view. The final value is rendered on
 * the server, then reset to zero inside `useGSAP` (which runs before paint) so
 * there is no flash and the number is still correct without JavaScript.
 */
export function Counter({
  value,
  prefix,
  suffix,
  decimals = 0,
  className,
}: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el || prefersReducedMotion()) return;

      const counter = { n: 0 };
      el.textContent = (0).toFixed(decimals);

      gsap.to(counter, {
        n: value,
        duration: 1.9,
        ease: "power2.out",
        onUpdate: () => {
          el.textContent = counter.n.toFixed(decimals);
        },
        scrollTrigger: { trigger: el, start: "top 92%", once: true },
      });
    },
    { dependencies: [value, decimals] },
  );

  return (
    <span className={cn("tabular-nums", className)}>
      {prefix}
      <span ref={ref}>{value.toFixed(decimals)}</span>
      {suffix}
    </span>
  );
}

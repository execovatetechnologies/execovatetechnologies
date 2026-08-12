import type { Transition } from "framer-motion";

/**
 * Shared motion vocabulary. GSAP and Framer Motion express easing differently,
 * so both dialects of the same curve live here to keep the site's motion
 * feeling like one system rather than two libraries.
 */

/** cubic-bezier(0.16, 1, 0.3, 1) — the site's signature deceleration. */
export const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;
export const EASE_OUT_QUINT = [0.22, 1, 0.36, 1] as const;
export const EASE_IN_OUT_QUINT = [0.83, 0, 0.17, 1] as const;

export const GSAP_EASE = {
  out: "expo.out",
  inOut: "expo.inOut",
  soft: "power3.out",
} as const;

export const DURATION = {
  fast: 0.24,
  base: 0.4,
  slow: 0.7,
  reveal: 0.95,
} as const;

export const transition = {
  fast: { duration: DURATION.fast, ease: EASE_OUT_QUINT },
  base: { duration: DURATION.base, ease: EASE_OUT_EXPO },
  slow: { duration: DURATION.slow, ease: EASE_OUT_EXPO },
  spring: { type: "spring", stiffness: 260, damping: 30, mass: 0.6 },
  springSoft: { type: "spring", stiffness: 140, damping: 20, mass: 0.8 },
} satisfies Record<string, Transition>;

/**
 * Single source of truth for the motion gate. The CSS entry states in
 * `globals.css` are keyed on the same media query, so this is what every
 * client animation must check before it hides or moves anything.
 */
export function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/** Panel enter/exit used by the mega menu and mobile navigation. */
export const panelVariants = {
  hidden: { opacity: 0, y: -8, filter: "blur(6px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)" },
} as const;

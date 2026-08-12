import type { CSSProperties } from "react";
import {
  BrandLogo,
  MARK_FRACTION,
  WORDMARK_CLIP,
} from "@/components/brand/brand-logo";
import { InfinityTrace, TRACE_ASPECT } from "@/components/brand/infinity-trace";
import { site } from "@/lib/site";

/**
 * The splash view. Markup only — everything that moves is driven by
 * SplashToNavbarTransition, which finds the parts by data attribute. Keeping the
 * timeline out of here means the composition can be adjusted without touching
 * the choreography.
 *
 * It is server-rendered, so a cold visit paints the splash immediately rather
 * than the page underneath. Every element therefore ships in its pre-animation
 * state: the first paint is a clean white screen, and the reveal starts from
 * there once GSAP takes over.
 */

/** How far the trace orbits outside the mark, relative to the mark's width. */
const TRACE_SCALE = 1.34;

const flyerStyle = {
  opacity: 0,
  "--brand-clip": WORDMARK_CLIP,
} as CSSProperties;

export function SplashScreen() {
  return (
    <div
      data-splash-overlay
      aria-hidden
      className="fixed inset-0 z-200 overflow-hidden"
    >
      {/* A layer of its own: the veil dissolves during the flight to reveal the
          page while the logo is still travelling. */}
      <div data-splash-veil className="absolute inset-0 bg-white" />

      <div className="absolute inset-0 flex flex-col items-center justify-center px-6">
        <div data-splash-flyer className="relative" style={flyerStyle}>
          <BrandLogo variant="splash" className="h-15 sm:h-20 lg:h-26" />

          {/* Centred on the mark, not on the lockup: for most of the splash the
              wordmark is still clipped away. */}
          <span
            data-splash-trace
            aria-hidden
            className="pointer-events-none absolute top-1/2 -translate-x-1/2 -translate-y-1/2"
            style={{
              left: `${MARK_FRACTION * 50}%`,
              width: `${MARK_FRACTION * TRACE_SCALE * 100}%`,
              aspectRatio: TRACE_ASPECT,
            }}
          >
            <InfinityTrace />
          </span>
        </div>

        <p
          data-splash-caption
          className="mt-9 text-center font-mono text-[0.625rem] tracking-[0.26em] text-steel-500 uppercase opacity-0 sm:mt-11 sm:text-[0.6875rem] sm:tracking-[0.3em]"
        >
          {site.tagline}
        </p>
      </div>
    </div>
  );
}

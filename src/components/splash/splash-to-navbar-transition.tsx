"use client";

import { useEffect, useRef, useState } from "react";
import { MARK_CENTRING } from "@/components/brand/brand-logo";
import { TRACE_HEAD, TRACE_LENGTH } from "@/components/brand/infinity-trace";
import { SplashScreen } from "@/components/splash/splash-screen";
import { useSmoothScroll } from "@/components/animations/smooth-scroll";
import { EASE_FLIGHT, Flip, ScrollTrigger, gsap } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/motion";

/**
 * Drives the splash and hands its logo over to the navbar.
 *
 * The handoff is a genuine shared element rather than a cross-fade of two logos:
 * the navbar logo is laid out from the first paint — so nothing shifts — but
 * held at zero opacity while the splash owns the only visible lockup. Flip.fit
 * then flies the splash logo onto the navbar logo's measured rect, and the two
 * swap in the single frame where they are pixel-identical.
 *
 * Whether the splash runs at all is decided before paint by the gate script in
 * the document head (see src/lib/splash.ts). This component only reads the
 * resulting attribute, which keeps the decision out of React and avoids both a
 * hydration mismatch and a flash of the page underneath.
 */

/** Seconds. Total ≈ 2.1s, of which the last 0.8s is the flight. */
const T = {
  reveal: 0.62,
  traceAt: 0.16,
  trace: 0.9,
  sheenAt: 0.26,
  sheen: 0.85,
  sheenReturnAt: 0.74,
  captionAt: 0.38,
  caption: 0.55,
  wordmarkAt: 0.64,
  wordmark: 0.72,
  exitAt: 1.22,
  exit: 0.3,
  flightAt: 1.3,
  flight: 0.8,
} as const;

/**
 * Kept outside React deliberately. A remount — strict mode in development, or a
 * fast refresh — must resume the run rather than abandon it half-played, which
 * would both drop the animation and leave the page scroll-locked.
 */
const run = { mounts: 0, claimed: false, settled: false };

/** Waits for the logo to decode so the reveal never plays on an empty box. */
async function whenLogoReady(root: HTMLElement, timeout = 600) {
  const decoded = Array.from(root.querySelectorAll("img")).map((image) =>
    image.decode?.().catch(() => undefined),
  );

  await Promise.race([
    Promise.all(decoded),
    new Promise((resolve) => setTimeout(resolve, timeout)),
  ]);
}

export function SplashToNavbarTransition() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [present, setPresent] = useState(true);
  const { setLocked } = useSmoothScroll();

  useEffect(() => {
    const mount = ++run.mounts;
    const html = document.documentElement;
    const root = rootRef.current;

    /** Gives the page back: no splash, nothing locked, no markup left over. */
    const abandon = () => {
      html.removeAttribute("data-splash");
      setLocked(false);
      setPresent(false);
    };

    // A repeat visit, a reduced-motion preference or a deep link: the gate
    // already kept the overlay from painting, so all that is left is to drop
    // the markup.
    const eligible = html.dataset.splash === "pending" || run.claimed;

    if (!root || run.settled || !eligible || prefersReducedMotion()) {
      abandon();
      return;
    }

    run.claimed = true;
    // A previous mount's teardown may have cleared it.
    html.dataset.splash = "pending";

    const q = gsap.utils.selector(root);
    const flyer = q("[data-splash-flyer]")[0];
    const lightCut = q("[data-brand-cut='light']")[0];
    const darkCut = q("[data-brand-cut='dark']")[0];
    const sheen = q("[data-brand-sheen]")[0];
    const trace = q("[data-splash-trace]")[0];
    const traceLine = q("[data-trace-line]")[0];
    const traceHead = q("[data-trace-head]")[0];
    const caption = q("[data-splash-caption]")[0];
    const veil = q("[data-splash-veil]")[0];

    setLocked(true);

    /**
     * The swap. Both writes land in the same frame, with the flying logo already
     * sitting on the navbar logo's pixels, so there is no moment at which zero
     * or two logos are visible.
     */
    const settle = (target?: HTMLElement) => {
      if (run.settled) return;
      run.settled = true;

      if (target) {
        target.style.opacity = "1";
        // Tidy up after Flip: the navbar keeps this element for the life of the
        // page, so it should not carry the bookkeeping of a one-off animation.
        target.removeAttribute("data-flip-id");
        for (const property of ["translate", "rotate", "scale"]) {
          target.style.removeProperty(property);
        }
      }
      root.style.display = "none";

      html.removeAttribute("data-splash");
      setLocked(false);
      // ScrollTrigger measured the document while scrolling was blocked.
      ScrollTrigger.refresh();
      setPresent(false);
    };

    const flight = () => {
      const target = document.querySelector<HTMLElement>("[data-navbar-logo]");

      if (!target) {
        settle();
        return;
      }

      // Brings in the navbar's own chrome, staggered, while the logo is still
      // in the air.
      html.dataset.splash = "handoff";

      // The page is revealed under the moving logo rather than after it.
      gsap.to(veil, {
        opacity: 0,
        duration: T.flight * 0.65,
        delay: T.flight * 0.12,
        ease: "power2.inOut",
      });

      // Every page opens on a dark hero, so the logo normally has to arrive as
      // the reverse cut. Read it rather than assume it: a restored scroll
      // position can leave the navbar in its light state.
      //
      // Timed to trail the veil: inverting any earlier would put a white logo on
      // a still-white background.
      if (target.dataset.tone === "dark") {
        const invert = {
          duration: T.flight * 0.45,
          delay: T.flight * 0.35,
          ease: "power2.inOut",
        };

        gsap.to(darkCut, { opacity: 1, ...invert });
        gsap.to(lightCut, { opacity: 0, ...invert });
      }

      Flip.fit(flyer, target, {
        duration: T.flight,
        ease: EASE_FLIGHT,
        scale: true,
        onComplete: () => settle(target),
      });
    };

    // The mark, not the whole lockup, is what sits in the middle of the screen
    // until the wordmark unclips.
    gsap.set(flyer, { xPercent: MARK_CENTRING });

    const timeline = gsap.timeline({
      paused: true,
      defaults: { ease: "expo.out" },
    });

    timeline
      .fromTo(
        flyer,
        { scale: 0.9, y: 14 },
        { autoAlpha: 1, scale: 1, y: 0, duration: T.reveal },
        0,
      )
      // The loading language: one pass along the lemniscate, led by a bright
      // head. No ring, no bar, no counter.
      .to(
        traceLine,
        { strokeDashoffset: 0, duration: T.trace, ease: "power2.inOut" },
        T.traceAt,
      )
      .to(
        traceHead,
        {
          strokeDashoffset: TRACE_HEAD - TRACE_LENGTH,
          duration: T.trace,
          ease: "power2.inOut",
        },
        T.traceAt,
      )
      // Full strength for the whole traverse: the gradient's own transparent
      // ends do the fading, and the band is parked outside the masked box
      // between passes.
      .fromTo(
        sheen,
        { xPercent: -130, opacity: 1 },
        { xPercent: 270, duration: T.sheen, ease: "power1.inOut" },
        T.sheenAt,
      )
      .fromTo(
        caption,
        { y: 10 },
        { autoAlpha: 1, y: 0, duration: T.caption },
        T.captionAt,
      )
      // The wordmark unclips while the lockup settles from mark-centred to fully
      // centred, so the growth reads as a single movement. The variable is set on
      // the flyer and inherited by the clip, so there is one owner for it.
      .to(flyer, { "--brand-clip": "0%", duration: T.wordmark }, T.wordmarkAt)
      .fromTo(
        flyer,
        { xPercent: MARK_CENTRING },
        { xPercent: 0, duration: T.wordmark },
        T.wordmarkAt,
      )
      // Second pass, now carrying the wordmark as well.
      .fromTo(
        sheen,
        { xPercent: -130, opacity: 1 },
        { xPercent: 270, duration: T.sheen, ease: "power1.inOut" },
        T.sheenReturnAt,
      )
      .to(
        caption,
        { autoAlpha: 0, y: -8, duration: T.exit, ease: "power2.in" },
        T.exitAt,
      )
      .to(
        [trace, sheen],
        { opacity: 0, duration: T.exit, ease: "power2.in" },
        T.exitAt,
      )
      .add(flight, T.flightAt);

    /**
     * The impatient get the same landing, sooner: compressing the timeline keeps
     * the choreography intact where cutting straight to the flight would drop
     * the logo mid-reveal.
     */
    const hurry = () => {
      if (timeline.time() >= T.flightAt) return;
      gsap.to(timeline, { timeScale: 2.4, duration: 0.3, overwrite: true });
    };

    const events = ["pointerdown", "keydown", "wheel", "touchmove"] as const;
    for (const event of events) {
      window.addEventListener(event, hurry, { passive: true });
    }

    let live = true;
    void whenLogoReady(root).then(() => {
      if (live) timeline.play(0);
    });

    return () => {
      live = false;
      for (const event of events) window.removeEventListener(event, hurry);
      timeline.kill();

      if (run.settled) return;

      // Either a remount is about to pick the run back up, or the tree is going
      // away for good — which is what the next frame tells us. Nothing may be
      // left locked in the second case.
      requestAnimationFrame(() => {
        if (run.mounts !== mount) return;
        run.claimed = false;
        abandon();
      });
    };
  }, [setLocked]);

  if (!present) return null;

  return (
    <div ref={rootRef} className="contents">
      <SplashScreen />
    </div>
  );
}

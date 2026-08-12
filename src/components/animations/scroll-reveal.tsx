"use client";

import { usePathname } from "next/navigation";
import { gsap, ScrollTrigger, SplitText, useGSAP } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/motion";

/**
 * One controller drives every scroll reveal on the page.
 *
 * Sections stay server-rendered and only declare intent through data
 * attributes (`data-animate`, `data-split`, `data-parallax`). This keeps the
 * client bundle free of per-section animation code and, more importantly,
 * batches ScrollTriggers instead of creating one per element — a page with 120
 * revealed elements ends up with a handful of triggers rather than 120.
 *
 * Re-runs on route change with `revertOnUpdate`, so triggers never point at
 * elements from the previous page.
 */
export function ScrollReveal() {
  const pathname = usePathname();

  useGSAP(
    () => {
      // With reduced motion, the CSS entry states never apply, so content is
      // already visible and there is nothing to animate.
      if (prefersReducedMotion()) return;

      const delayOf = (el: Element) =>
        Number((el as HTMLElement).dataset.revealDelay) || 0;

      /* --- Simple reveals, batched by variant ---------------------------- */

      ScrollTrigger.batch("[data-animate='fade-up']", {
        start: "top 88%",
        once: true,
        interval: 0.08,
        batchMax: 8,
        onEnter: (batch) =>
          gsap.to(batch, {
            opacity: 1,
            y: 0,
            duration: 0.95,
            ease: "expo.out",
            overwrite: true,
            delay: (i, el) => delayOf(el) + i * 0.07,
          }),
      });

      ScrollTrigger.batch("[data-animate='fade']", {
        start: "top 90%",
        once: true,
        interval: 0.08,
        batchMax: 10,
        onEnter: (batch) =>
          gsap.to(batch, {
            opacity: 1,
            duration: 1.1,
            ease: "power2.out",
            overwrite: true,
            delay: (i, el) => delayOf(el) + i * 0.06,
          }),
      });

      ScrollTrigger.batch("[data-animate='scale-in']", {
        start: "top 88%",
        once: true,
        interval: 0.1,
        batchMax: 4,
        onEnter: (batch) =>
          gsap.to(batch, {
            opacity: 1,
            scale: 1,
            duration: 1.4,
            ease: "expo.out",
            overwrite: true,
            delay: (i, el) => delayOf(el) + i * 0.08,
          }),
      });

      // Single-line mask reveal: the child slides up out of a clipped parent.
      ScrollTrigger.batch("[data-animate='clip-up']", {
        start: "top 90%",
        once: true,
        interval: 0.08,
        batchMax: 8,
        onEnter: (batch) =>
          batch.forEach((el, i) =>
            gsap.to(el.children, {
              yPercent: 0,
              duration: 1,
              ease: "expo.out",
              overwrite: true,
              delay: delayOf(el) + i * 0.06,
            }),
          ),
      });

      /* --- Schematics assemble themselves -------------------------------- */

      // Batched per diagram rather than per element: one trigger draws a whole
      // drawing, so a page of schematics costs a handful of triggers.
      ScrollTrigger.batch("[data-schematic]", {
        start: "top 86%",
        once: true,
        interval: 0.1,
        batchMax: 4,
        onEnter: (batch) =>
          batch.forEach((svg, index) => {
            const strokes = gsap.utils.toArray<SVGGeometryElement>(
              "[data-draw]",
              svg,
            );
            const nodes = gsap.utils.toArray<SVGGElement>("[data-node]", svg);
            const start = index * 0.12;

            strokes.forEach((stroke, i) => {
              // A stroke that is dashed by design cannot also be drawn by
              // offsetting its dashes, so it simply fades up.
              const patterned = stroke.hasAttribute("stroke-dasharray");
              const length = patterned ? 0 : (stroke.getTotalLength?.() ?? 0);

              gsap.to(stroke, {
                opacity: 1,
                duration: patterned ? 0.6 : 0.3,
                ease: "none",
                delay: start + i * 0.045,
                overwrite: true,
              });

              if (patterned || !length) return;

              gsap.fromTo(
                stroke,
                { strokeDasharray: length, strokeDashoffset: length },
                {
                  strokeDashoffset: 0,
                  duration: 0.9,
                  ease: "power2.inOut",
                  delay: start + i * 0.045,
                  // Leaving the dash pattern on rounds hairlines oddly at rest.
                  onComplete: () => stroke.removeAttribute("stroke-dasharray"),
                },
              );
            });

            gsap.to(nodes, {
              opacity: 1,
              y: 0,
              duration: 0.7,
              ease: "expo.out",
              stagger: 0.05,
              delay: start + 0.22,
              overwrite: true,
            });
            gsap.from(nodes, {
              y: 10,
              duration: 0.7,
              ease: "expo.out",
              stagger: 0.05,
              delay: start + 0.22,
            });
          }),
      });

      /* --- Headline line reveals ---------------------------------------- */

      // `autoSplit` re-splits on font load and container resize; returning the
      // tween from `onSplit` lets GSAP rebuild it without leaking triggers.
      const splits = gsap.utils.toArray<HTMLElement>("[data-split]").map((el) =>
        SplitText.create(el, {
          type: "lines",
          mask: "lines",
          linesClass: "split-line",
          autoSplit: true,
          aria: "auto",
          onSplit: (self) =>
            gsap.from(self.lines, {
              yPercent: 108,
              duration: 1.05,
              ease: "expo.out",
              stagger: 0.085,
              delay: Number(el.dataset.splitDelay) || 0,
              scrollTrigger: { trigger: el, start: "top 88%", once: true },
            }),
        }),
      );

      /* --- Parallax ------------------------------------------------------ */

      // Scrubbed parallax is the most expensive effect on the page and reads as
      // drift rather than depth on a narrow screen, so phones skip it. The
      // frames are oversized and centred, so the un-animated state still covers.
      const mm = gsap.matchMedia();

      mm.add("(min-width: 768px)", () => {
        gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
          const shift = (Number(el.dataset.parallax) || 0.12) * 100;
          gsap.fromTo(
            el,
            { yPercent: -shift / 2 },
            {
              yPercent: shift / 2,
              ease: "none",
              scrollTrigger: {
                trigger: el.parentElement ?? el,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            },
          );
        });
      });

      /* --- Keep trigger positions honest -------------------------------- */

      // Late-loading images change document height after triggers are built.
      const images = Array.from(document.images).filter((img) => !img.complete);
      let pending = images.length;
      const onImage = () => {
        if (--pending <= 0) ScrollTrigger.refresh();
      };
      images.forEach((img) => {
        img.addEventListener("load", onImage, { once: true });
        img.addEventListener("error", onImage, { once: true });
      });

      return () => {
        images.forEach((img) => {
          img.removeEventListener("load", onImage);
          img.removeEventListener("error", onImage);
        });
        splits.forEach((split) => split.revert());
        mm.revert();
      };
    },
    { dependencies: [pathname], revertOnUpdate: true },
  );

  return null;
}

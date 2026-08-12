"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { Flip } from "gsap/Flip";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

/**
 * cubic-bezier(0.76, 0, 0.24, 1) — the long, weighted curve used for whole-view
 * moves such as the splash logo travelling into the navbar. Slower in and out
 * than the site's standard deceleration, which is what makes it read as
 * deliberate rather than snappy.
 */
export const EASE_FLIGHT = "brand-flight";

/**
 * Plugin registration happens once, at module evaluation, in a client module.
 * Every animated component imports gsap from here rather than from "gsap"
 * directly, which guarantees plugins are registered before first use.
 */
let registered = false;

if (typeof window !== "undefined" && !registered) {
  gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText, Flip, CustomEase);

  CustomEase.create(EASE_FLIGHT, "M0,0 C0.76,0 0.24,1 1,1");

  ScrollTrigger.config({
    // Resize-only refresh avoids the expensive recalculation that mobile
    // browsers trigger when the address bar collapses during scroll.
    autoRefreshEvents: "visibilitychange,DOMContentLoaded,load,resize",
  });

  gsap.defaults({ ease: "power3.out", duration: 0.8 });

  registered = true;
}

export { CustomEase, Flip, gsap, ScrollTrigger, SplitText, useGSAP };

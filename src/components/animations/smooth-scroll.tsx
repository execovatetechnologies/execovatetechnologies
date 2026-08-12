"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  type ReactNode,
} from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/lib/gsap";

type SmoothScrollApi = {
  /** Scrolls to an element or offset through Lenis so easing stays consistent. */
  scrollTo: (target: string | HTMLElement | number, offset?: number) => void;
  /** Freezes scrolling — used while the mobile navigation is open. */
  setLocked: (locked: boolean) => void;
};

const SmoothScrollContext = createContext<SmoothScrollApi | null>(null);

export function useSmoothScroll() {
  const ctx = useContext(SmoothScrollContext);

  // Falls back to native scrolling so consumers work even outside the provider.
  return (
    ctx ?? {
      scrollTo: (target: string | HTMLElement | number) => {
        if (typeof target === "number") {
          window.scrollTo({ top: target, behavior: "smooth" });
          return;
        }
        const el =
          typeof target === "string" ? document.querySelector(target) : target;
        el?.scrollIntoView({ behavior: "smooth", block: "start" });
      },
      setLocked: () => {},
    }
  );
}

export function SmoothScroll({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const pathname = usePathname();
  const settledPath = useRef(pathname);

  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.11,
      wheelMultiplier: 1,
      touchMultiplier: 1.6,
      // GSAP's ticker drives the loop instead, so scroll and animation share a
      // single rAF and ScrollTrigger never reads a stale scroll position.
      autoRaf: false,
      anchors: { offset: -96 },
      // Lenis disables smoothing itself when the visitor opts out.
      respectReducedMotion: true,
    });

    lenisRef.current = lenis;

    const onScroll = () => ScrollTrigger.update();
    lenis.on("scroll", onScroll);

    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    // Without this, GSAP throttles after a tab regains focus and Lenis jumps.
    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.off("scroll", onScroll);
      gsap.ticker.remove(raf);
      gsap.ticker.lagSmoothing(500, 33);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // App Router restores scroll position itself, but Lenis holds its own
  // animated value which must be reset in step with the new route. The first
  // pass is skipped so an inbound deep link keeps its position.
  useEffect(() => {
    if (settledPath.current === pathname) return;
    settledPath.current = pathname;

    lenisRef.current?.scrollTo(0, { immediate: true, force: true });
    ScrollTrigger.refresh();
  }, [pathname]);

  const scrollTo = useCallback(
    (target: string | HTMLElement | number, offset = -96) => {
      const lenis = lenisRef.current;
      if (!lenis) return;
      lenis.scrollTo(target, { offset, duration: 1.1 });
    },
    [],
  );

  const setLocked = useCallback((locked: boolean) => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (locked) lenis.stop();
    else lenis.start();
  }, []);

  return (
    <SmoothScrollContext.Provider value={{ scrollTo, setLocked }}>
      {children}
    </SmoothScrollContext.Provider>
  );
}

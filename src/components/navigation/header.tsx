"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, useScroll, useSpring } from "framer-motion";
import { Mail, Phone } from "lucide-react";
import { site } from "@/lib/site";
import { EASE_OUT_EXPO } from "@/lib/motion";
import { cn, toTelHref } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { DesktopNav } from "@/components/navigation/desktop-nav";
import { Logo } from "@/components/navigation/logo";
import { MobileNav } from "@/components/navigation/mobile-nav";

/** Scroll distance after which the bar leaves its transparent overlay state. */
const SOLID_AT = 24;

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > SOLID_AT);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Every page opens on a dark hero band, so the overlay state is always the
  // light-on-dark treatment. Deriving it this way avoids a first-paint flash.
  const solid = scrolled || megaOpen;
  const tone = solid ? "light" : "dark";

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-80 transition-[background-color,border-color,backdrop-filter] duration-500",
        !solid && "border-b border-transparent bg-transparent",
        // The open mega panel is opaque, so the bar above it has to match or
        // the two surfaces read as different whites.
        solid && megaOpen && "border-b border-steel-950/8 bg-white",
        solid && !megaOpen && "border-b border-steel-950/8 bg-white/85 backdrop-blur-2xl",
      )}
    >
      {/* Utility strip: contact details, retracted once the visitor scrolls. */}
      {/* `inert` matters here: the strip only collapses to zero height, so
          without it the contact links stay in the tab order while invisible. */}
      <motion.div
        aria-hidden={solid}
        inert={solid}
        initial={false}
        animate={{ height: solid ? 0 : 38, opacity: solid ? 0 : 1 }}
        transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
        className="hidden overflow-hidden border-b border-white/10 lg:block"
      >
        {/* The marker sits on the content, not on the animated wrapper: framer
            motion writes the wrapper's opacity inline, which would win over the
            splash gate's hidden state. */}
        <div
          data-navbar-chrome="strip"
          className="mx-auto flex h-[38px] w-full max-w-[96rem] items-center justify-between px-12"
        >
          <p className="font-mono text-[0.6875rem] tracking-[0.14em] text-steel-400 uppercase">
            {site.tagline}
          </p>
          <div className="flex items-center gap-6">
            {site.phones.map((phone) => (
              <a
                key={phone}
                href={toTelHref(phone)}
                className="flex items-center gap-2 text-xs text-steel-300 transition-colors duration-300 hover:text-brand-300"
              >
                <Phone aria-hidden className="size-3" strokeWidth={1.8} />
                {phone}
              </a>
            ))}
            <a
              href={`mailto:${site.email}`}
              className="flex items-center gap-2 text-xs text-steel-300 transition-colors duration-300 hover:text-brand-300"
            >
              <Mail aria-hidden className="size-3" strokeWidth={1.8} />
              {site.email}
            </a>
          </div>
        </div>
      </motion.div>

      <div className="mx-auto flex w-full max-w-[96rem] items-center justify-between gap-8 px-5 py-3.5 sm:px-8 lg:px-12">
        {/* The splash logo flies onto this one — see SplashToNavbarTransition. */}
        <Logo tone={tone} isTransitionTarget />

        <DesktopNav tone={tone} onOpenChange={setMegaOpen} />

        <div data-navbar-chrome="actions" className="flex items-center gap-2">
          <Button
            asChild
            variant={tone === "dark" ? "brand" : "primary"}
            size="sm"
            withArrow
            className="hidden sm:inline-flex"
          >
            <Link href="/contact">Book a Consultation</Link>
          </Button>
          <MobileNav tone={tone} />
        </div>
      </div>

      {/* Reading progress — a single hairline, only meaningful once scrolling. */}
      <motion.div
        aria-hidden
        style={{ scaleX: progress }}
        className="h-px origin-left bg-linear-to-r from-brand-400 via-brand-500 to-steel-400"
      />
    </header>
  );
}

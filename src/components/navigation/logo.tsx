import Link from "next/link";
import { BrandLogo, type BrandTone } from "@/components/brand/brand-logo";
import { cn } from "@/lib/utils";
import { site } from "@/lib/site";

type LogoProps = {
  tone?: BrandTone;
  className?: string;
  /** Adds the tagline beneath the lockup (footer treatment). */
  stacked?: boolean;
  /**
   * Marks this instance as the landing target of the splash-to-navbar handoff.
   * Exactly one instance per page may claim it — the navbar's.
   */
  isTransitionTarget?: boolean;
};

export function Logo({
  tone = "light",
  className,
  stacked = false,
  isTransitionTarget = false,
}: LogoProps) {
  return (
    <Link
      href="/"
      aria-label={`${site.name} — home`}
      className={cn(
        "group/logo inline-flex flex-col gap-3 transition-opacity duration-300 hover:opacity-80",
        className,
      )}
    >
      <BrandLogo
        tone={tone}
        alt={site.name}
        transitionTarget={isTransitionTarget}
        className={stacked ? "h-10 sm:h-11" : "h-7 sm:h-[1.875rem]"}
      />

      {/* Live text rather than part of the image: the tagline in the source
          export is ~9px tall and would be unreadable at lockup scale. */}
      {stacked ? (
        <span
          className={cn(
            "font-mono text-[0.625rem] tracking-[0.18em] uppercase transition-colors duration-500",
            tone === "dark" ? "text-brand-400" : "text-brand-700",
          )}
        >
          {site.tagline.replace(/\.$/, "")}
        </span>
      ) : null}
    </Link>
  );
}

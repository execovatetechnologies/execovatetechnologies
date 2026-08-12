import type { ReactNode } from "react";
import { ParallaxMedia } from "@/components/animations/parallax-media";
import { cn } from "@/lib/utils";

/** Photography behind a dark section is texture, never subject matter. */
const veils = {
  whisper: "opacity-[0.08]",
  quiet: "opacity-[0.12]",
  soft: "opacity-[0.16]",
} as const;

type MediaBackdropProps = {
  src?: string;
  veil?: keyof typeof veils;
  /** Drops the photograph's colour so it cannot fight the brand palette. */
  desaturate?: boolean;
  /** The engineering grid that runs behind most dark sections. */
  grid?: boolean;
  className?: string;
  /** Section-specific washes and edge fades, painted over the photograph. */
  children?: ReactNode;
};

/**
 * Shared ambience layer for dark sections: a photograph held at a whisper, the
 * engineering grid, and whatever gradients the section adds on top. Sections
 * differ in their washes, so those stay with the section and only the common
 * base lives here.
 */
export function MediaBackdrop({
  src,
  veil = "quiet",
  desaturate = false,
  grid = true,
  className,
  children,
}: MediaBackdropProps) {
  return (
    <div
      aria-hidden
      className={cn("pointer-events-none absolute inset-0 -z-10", className)}
    >
      {src ? (
        <ParallaxMedia
          src={src}
          alt=""
          strength={0.08}
          sizes="100vw"
          className="absolute inset-0"
          imageClassName={cn(veils[veil], desaturate && "grayscale")}
        />
      ) : null}

      {grid ? (
        <div className="grid-blueprint mask-fade-y absolute inset-0 opacity-60" />
      ) : null}

      {children}
    </div>
  );
}

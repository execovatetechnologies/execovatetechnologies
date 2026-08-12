import { Reveal } from "@/components/animations/reveal";
import { ParallaxMedia } from "@/components/animations/parallax-media";
import { cn } from "@/lib/utils";

type MediaFrameProps = {
  src: string;
  /**
   * Empty by default: this photography is editorial texture beside copy that
   * already carries the meaning, so announcing it would only add noise.
   */
  alt?: string;
  /** Aspect utility for the frame, e.g. `aspect-16/7`. */
  aspect?: string;
  /** Short note set under the frame, on a hairline. */
  caption?: string;
  tone?: "light" | "dark";
  sizes?: string;
  className?: string;
};

/**
 * A photograph given an intentional frame — rounded, parallaxed, optionally
 * captioned — so imagery reads as part of the composition rather than as
 * decoration dropped between two blocks of text.
 */
export function MediaFrame({
  src,
  alt = "",
  aspect = "aspect-16/9",
  caption,
  tone = "light",
  sizes = "100vw",
  className,
}: MediaFrameProps) {
  const dark = tone === "dark";

  return (
    <Reveal variant="fade" className={className}>
      <ParallaxMedia
        src={src}
        alt={alt}
        strength={0.1}
        sizes={sizes}
        className={cn("rounded-3xl", aspect)}
      />

      {caption ? (
        <p
          className={cn(
            "mt-4 flex gap-3 border-t pt-4 text-[0.8125rem] leading-relaxed",
            dark
              ? "border-white/10 text-steel-400"
              : "border-steel-950/10 text-steel-500",
          )}
        >
          <span
            aria-hidden
            className={cn(
              "mt-1.5 h-px w-6 shrink-0",
              dark ? "bg-brand-400/60" : "bg-brand-600/60",
            )}
          />
          {caption}
        </p>
      ) : null}
    </Reveal>
  );
}

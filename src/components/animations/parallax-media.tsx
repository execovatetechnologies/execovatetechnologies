import Image from "next/image";
import { cn } from "@/lib/utils";

type ParallaxMediaProps = {
  src: string;
  alt: string;
  /** Parallax travel as a fraction of element height. 0 disables it. */
  strength?: number;
  sizes?: string;
  priority?: boolean;
  className?: string;
  imageClassName?: string;
  /** Darkening veil so overlaid text keeps its contrast. */
  overlay?: "none" | "soft" | "strong" | "brand";
  children?: React.ReactNode;
};

const overlays = {
  none: null,
  soft: "bg-linear-to-t from-steel-950/70 via-steel-950/20 to-transparent",
  strong: "bg-linear-to-t from-steel-950/90 via-steel-950/55 to-steel-950/25",
  brand:
    "bg-linear-to-br from-steel-950/85 via-steel-950/55 to-brand-950/60 mix-blend-multiply",
} as const;

/**
 * Image inside a clipped frame that drifts against the scroll. The inner image
 * is oversized so the parallax travel never exposes an edge.
 */
export function ParallaxMedia({
  src,
  alt,
  strength = 0.14,
  sizes = "100vw",
  priority = false,
  className,
  imageClassName,
  overlay = "none",
  children,
}: ParallaxMediaProps) {
  return (
    <div className={cn("relative overflow-hidden", className)}>
      <div
        data-parallax={strength || undefined}
        className="absolute inset-0 -top-[12%] h-[124%] w-full"
      >
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className={cn("object-cover", imageClassName)}
        />
      </div>

      {overlays[overlay] ? (
        <div aria-hidden className={cn("absolute inset-0", overlays[overlay])} />
      ) : null}

      {/* Full height so overlaid content can be positioned within the frame. */}
      {children ? <div className="relative h-full">{children}</div> : null}
    </div>
  );
}

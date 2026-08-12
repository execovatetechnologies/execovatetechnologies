import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * The brand lockup, and the only place the logo assets are referenced.
 *
 * This component is deliberately shared between the navbar and the splash
 * screen: the splash-to-navbar handoff ends with the flying element sitting on
 * exactly the same pixels as the navbar logo, which only holds if both render
 * the same asset in the same box. Anything that needs to differ between the two
 * (scale, the wordmark reveal, the light sweep) is expressed as a prop rather
 * than as a second implementation.
 *
 * Assets come from scripts/generate-brand-assets.mjs. The reverse (all-white)
 * cut exists because the wordmark is deep navy and would vanish against the
 * dark hero overlay, the mobile drawer and the footer.
 */

/** Native pixel geometry of the generated lockup. */
export const LOCKUP = { width: 436, height: 88 } as const;
/** The infinity mark occupies the left of the lockup, before the wordmark. */
export const MARK = { width: 205, height: 88 } as const;
/** Share of the lockup's width taken by the mark — drives the wordmark clip. */
export const MARK_FRACTION = MARK.width / LOCKUP.width;
/** Clip inset that leaves the mark visible and the wordmark hidden. */
export const WORDMARK_CLIP = `${((1 - MARK_FRACTION) * 100).toFixed(3)}%`;
/**
 * Horizontal offset, as a percentage of the lockup's own width, that centres the
 * mark instead of the whole lockup. Expressed this way so it survives a resize
 * without being remeasured.
 */
export const MARK_CENTRING = (1 - MARK_FRACTION) * 50;

const LOCKUP_SRC = "/brand/execovate-lockup.png";
const LOCKUP_REVERSE_SRC = "/brand/execovate-lockup-reverse.png";

export type BrandTone = "light" | "dark";

type BrandLogoProps = {
  tone?: BrandTone;
  /** Empty for decorative instances — the splash logo is already announced. */
  alt?: string;
  /**
   * "splash" adds the two parts the opening animation drives — a clip for the
   * wordmark reveal and a masked light sweep — and drops the CSS tone
   * transition, since the timeline cross-fades the cuts itself and a transition
   * on top of that only makes the opacity lag behind.
   */
  variant?: "static" | "splash";
  /**
   * Marks this instance as the rect the splash logo flies to. The splash
   * controller finds it by attribute, so the navbar needs no other wiring.
   */
  transitionTarget?: boolean;
  className?: string;
};

export function BrandLogo({
  tone = "light",
  alt = "",
  variant = "static",
  transitionTarget = false,
  className,
}: BrandLogoProps) {
  const splash = variant === "splash";
  const cut = splash ? "" : "transition-opacity duration-500";

  return (
    <span
      data-brand-logo
      data-tone={tone}
      data-navbar-logo={transitionTarget ? "" : undefined}
      className={cn("relative block aspect-[436/88] h-7", className)}
    >
      <span
        data-brand-clip
        className="absolute inset-0 block"
        style={
          splash ? { clipPath: "inset(0 var(--brand-clip, 0%) 0 0)" } : undefined
        }
      >
        {/* Both cuts are rendered and cross-faded: the navbar flips tone on
            scroll, and swapping the src instead would flash on the first
            transition. */}
        <Image
          data-brand-cut="light"
          src={LOCKUP_SRC}
          alt={alt}
          width={LOCKUP.width}
          height={LOCKUP.height}
          priority
          className={cn(
            "absolute inset-0 h-full w-full object-contain object-left",
            cut,
            tone === "dark" && "opacity-0",
          )}
        />
        <Image
          data-brand-cut="dark"
          src={LOCKUP_REVERSE_SRC}
          alt=""
          aria-hidden
          width={LOCKUP.width}
          height={LOCKUP.height}
          priority
          className={cn(
            "absolute inset-0 h-full w-full object-contain object-left",
            cut,
            tone === "light" && "opacity-0",
          )}
        />

        {splash ? <BrandSheen /> : null}
      </span>
    </span>
  );
}

/**
 * A highlight travelling through the logo. Masked by the lockup's own alpha, so
 * the light is confined to the ribbon and the letterforms instead of sweeping
 * across the box as a rectangle.
 */
function BrandSheen() {
  return (
    <span
      aria-hidden
      className="absolute inset-0 overflow-hidden"
      style={{
        maskImage: `url(${LOCKUP_SRC})`,
        WebkitMaskImage: `url(${LOCKUP_SRC})`,
        maskSize: "100% 100%",
        WebkitMaskSize: "100% 100%",
        maskRepeat: "no-repeat",
        WebkitMaskRepeat: "no-repeat",
      }}
    >
      <span
        data-brand-sheen
        className="absolute inset-y-0 left-0 w-[30%] opacity-0"
        style={{
          background:
            "linear-gradient(102deg, transparent 4%, rgba(255,255,255,0.22) 26%, rgba(255,255,255,0.78) 48%, rgba(160,240,236,0.72) 62%, rgba(112,214,209,0.28) 76%, transparent 96%)",
        }}
      />
    </span>
  );
}

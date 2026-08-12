import { cn } from "@/lib/utils";

/**
 * A lemniscate orbiting the infinity mark, used as the splash screen's loading
 * indicator: the stroke draws itself once around the figure-eight, led by a short
 * bright head. That is the whole progress language — no ring, no bar, no counter —
 * and it borrows the mark's own geometry, so it reads as the brand rather than as
 * a widget bolted onto it.
 *
 * The path starts at the crossing point and traces the right loop first, which
 * puts the teal end of the gradient in front.
 */

/** Matches the viewBox below — callers size the box from this. */
export const TRACE_ASPECT = 240 / 104;
/**
 * `pathLength` normalises the dash units, so the undrawn state can be expressed
 * in the markup and nothing has to measure the geometry at runtime. It is coarse
 * on purpose: GSAP rounds pixel values, so a unit length of 1 would step rather
 * than draw.
 */
export const TRACE_LENGTH = 1000;
/** Length of the bright head, in the same normalised units. */
export const TRACE_HEAD = 56;

/** Reaches the edges of the viewBox, less half a stroke. */
const PATH = [
  "M120 52",
  "C134 26 152 4 178 4",
  "C212 4 238 24 238 52",
  "C238 80 212 100 178 100",
  "C152 100 134 78 120 52",
  "C106 26 88 4 62 4",
  "C28 4 2 24 2 52",
  "C2 80 28 100 62 100",
  "C88 100 106 78 120 52",
].join(" ");

export function InfinityTrace({
  id = "brand-infinity-trace",
  className,
}: {
  id?: string;
  className?: string;
}) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 240 104"
      fill="none"
      className={cn("h-full w-full overflow-visible", className)}
    >
      <defs>
        <linearGradient
          id={`${id}-stroke`}
          gradientUnits="userSpaceOnUse"
          x1="2"
          y1="52"
          x2="238"
          y2="52"
        >
          <stop offset="0" stopColor="#6B8EAD" />
          <stop offset="0.5" stopColor="#43BDB8" />
          <stop offset="1" stopColor="#70D6D1" />
        </linearGradient>
      </defs>

      {/* The track states the shape before the progress line arrives. */}
      <path
        d={PATH}
        stroke="#0B1220"
        strokeOpacity="0.06"
        strokeWidth="1"
        strokeLinecap="round"
      />

      <path
        data-trace-line
        d={PATH}
        pathLength={TRACE_LENGTH}
        strokeDasharray={TRACE_LENGTH}
        strokeDashoffset={TRACE_LENGTH}
        stroke={`url(#${id}-stroke)`}
        strokeOpacity="0.5"
        strokeWidth="1.4"
        strokeLinecap="round"
      />

      {/* Short bright segment pinned to the end of the drawn line. */}
      <path
        data-trace-head
        d={PATH}
        pathLength={TRACE_LENGTH}
        strokeDasharray={`${TRACE_HEAD} ${TRACE_LENGTH}`}
        strokeDashoffset={TRACE_HEAD}
        stroke="#70D6D1"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

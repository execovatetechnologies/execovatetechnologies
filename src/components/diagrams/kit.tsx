/**
 * Schematic kit — the shared drawing language for every technical diagram on the
 * site. One vocabulary of nodes, stores, gates and connectors so a pipeline on
 * the homepage and a reference architecture on /solutions read as pages from the
 * same engineering drawing set.
 *
 * Everything here is server-rendered SVG: the diagrams are content, so they ship
 * in the HTML and cost no client JavaScript. Motion is opt-in and declarative —
 * elements tagged `data-draw` / `data-node` are animated by the single
 * ScrollReveal controller once the frame scrolls into view.
 *
 * Coordinates are plain user units on an 8px module. Each diagram declares a
 * viewBox close to its rendered width so label sizes stay honest.
 */

import type { ReactNode } from "react";
import { MoveHorizontal } from "lucide-react";
import { cn } from "@/lib/utils";

export type DiagramTone = "light" | "dark";

type Palette = {
  /** Structural strokes: frames, connectors, grid. */
  line: string;
  /** Emphasised strokes: the node under discussion. */
  lineStrong: string;
  /** Node interiors, so connectors never show through a box. */
  surface: string;
  surfaceRaised: string;
  /** Primary label text. */
  label: string;
  /** Secondary label text. */
  muted: string;
  accent: string;
  accentSoft: string;
};

const PALETTES: Record<DiagramTone, Palette> = {
  light: {
    line: "#C3D2E0",
    lineStrong: "#8CA6BE",
    surface: "#FFFFFF",
    surfaceRaised: "#F4F7FA",
    label: "#111827",
    muted: "#517290",
    accent: "#2B9C98",
    accentSoft: "#ABEAE6",
  },
  dark: {
    line: "#31465C",
    lineStrong: "#5A7794",
    surface: "#0B1220",
    surfaceRaised: "#141F32",
    label: "#FFFFFF",
    muted: "#8BA6C0",
    accent: "#70D6D1",
    accentSoft: "#1E615F",
  },
};

export const paletteFor = (tone: DiagramTone) => PALETTES[tone];

/* ==========================================================================
   Frame
   ========================================================================== */

type SchematicProps = {
  /** Unique on the page — namespaces the marker and gradient ids. */
  id: string;
  /** Read out to assistive technology in place of the drawing. */
  label: string;
  width: number;
  height: number;
  tone?: DiagramTone;
  /** Faint blueprint field behind the drawing. */
  grid?: boolean;
  className?: string;
  children: ReactNode;
};

/**
 * The SVG shell. Holds the arrowhead markers every connector refers to and the
 * `data-schematic` hook the scroll controller batches on.
 */
export function Schematic({
  id,
  label,
  width,
  height,
  tone = "light",
  grid = false,
  className,
  children,
}: SchematicProps) {
  const c = paletteFor(tone);

  return (
    <svg
      data-schematic
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label={label}
      className={cn("h-auto w-full", className)}
    >
      <defs>
        <marker
          id={`${id}-arrow`}
          viewBox="0 0 10 10"
          refX="8.5"
          refY="5"
          markerWidth="7"
          markerHeight="7"
          orient="auto-start-reverse"
        >
          <path d="M1 1.5 L9 5 L1 8.5" fill="none" stroke={c.lineStrong} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </marker>
        <marker
          id={`${id}-arrow-accent`}
          viewBox="0 0 10 10"
          refX="8.5"
          refY="5"
          markerWidth="7"
          markerHeight="7"
          orient="auto-start-reverse"
        >
          <path d="M1 1.5 L9 5 L1 8.5" fill="none" stroke={c.accent} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </marker>
        {grid ? (
          <pattern id={`${id}-grid`} width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M24 0 H0 V24" fill="none" stroke={c.line} strokeOpacity="0.32" strokeWidth="0.6" />
          </pattern>
        ) : null}
      </defs>

      {grid ? (
        <rect width={width} height={height} fill={`url(#${id}-grid)`} opacity="0.7" />
      ) : null}

      {children}
    </svg>
  );
}

/* ==========================================================================
   Connectors
   ========================================================================== */

export type Point = { x: number; y: number };

/** Orthogonal polyline with rounded corners, so elbows read as drawn, not aliased. */
export function routePath(points: Point[], radius = 8) {
  /* Repeated points would divide by a zero-length segment below, so they are
     dropped rather than trusted — a caller stating the same coordinate twice
     means "no bend here". */
  const route = points.filter(
    (point, i) => i === 0 || point.x !== points[i - 1].x || point.y !== points[i - 1].y,
  );

  if (route.length < 2) return "";

  let d = `M${route[0].x} ${route[0].y}`;

  for (let i = 1; i < route.length - 1; i++) {
    const prev = route[i - 1];
    const corner = route[i];
    const next = route[i + 1];

    const inLength = Math.hypot(corner.x - prev.x, corner.y - prev.y);
    const outLength = Math.hypot(next.x - corner.x, next.y - corner.y);
    const r = Math.min(radius, inLength / 2, outLength / 2);

    const entry = {
      x: corner.x - ((corner.x - prev.x) / inLength) * r,
      y: corner.y - ((corner.y - prev.y) / inLength) * r,
    };
    const exit = {
      x: corner.x + ((next.x - corner.x) / outLength) * r,
      y: corner.y + ((next.y - corner.y) / outLength) * r,
    };

    d += ` L${entry.x} ${entry.y} Q${corner.x} ${corner.y} ${exit.x} ${exit.y}`;
  }

  const last = route[route.length - 1];
  return `${d} L${last.x} ${last.y}`;
}

type LinkProps = {
  /** Namespace of the parent Schematic — needed to reference its markers. */
  frame: string;
  points: Point[];
  tone?: DiagramTone;
  accent?: boolean;
  dashed?: boolean;
  /** Draws the arrowhead. Off for plain membership lines. */
  arrow?: boolean;
  radius?: number;
  /** Mono caption placed at the midpoint of the first segment. */
  caption?: string;
};

export function Link({
  frame,
  points,
  tone = "light",
  accent = false,
  dashed = false,
  arrow = true,
  radius = 8,
  caption,
}: LinkProps) {
  const c = paletteFor(tone);
  const stroke = accent ? c.accent : c.lineStrong;
  const mid = points[Math.floor((points.length - 1) / 2)];
  const next = points[Math.floor((points.length - 1) / 2) + 1] ?? mid;

  return (
    <g>
      <path
        data-draw
        d={routePath(points, radius)}
        fill="none"
        stroke={stroke}
        strokeOpacity={accent ? 0.9 : 0.6}
        strokeWidth={1.3}
        strokeLinecap="round"
        strokeDasharray={dashed ? "4 4" : undefined}
        markerEnd={arrow ? `url(#${frame}-arrow${accent ? "-accent" : ""})` : undefined}
      />
      {caption ? (
        <text
          x={(mid.x + next.x) / 2}
          y={(mid.y + next.y) / 2 - 6}
          textAnchor="middle"
          fill={accent ? c.accent : c.muted}
          className="font-mono text-[8.5px] tracking-[0.08em] uppercase"
        >
          {caption}
        </text>
      ) : null}
    </g>
  );
}

/* ==========================================================================
   Nodes
   ========================================================================== */

type NodeProps = {
  x: number;
  y: number;
  width: number;
  height: number;
  label: string;
  /** Mono micro-label above the title — the node's role. */
  kind?: string;
  /** Sub-line under the title — the concrete technology or artefact. */
  detail?: string;
  tone?: DiagramTone;
  accent?: boolean;
  /** Draws the box dashed, for a boundary that is logical rather than deployed. */
  dashed?: boolean;
};

/** A labelled box. The workhorse: services, systems, stages, queues. */
export function Node({
  x,
  y,
  width,
  height,
  label,
  kind,
  detail,
  tone = "light",
  accent = false,
  dashed = false,
}: NodeProps) {
  const c = paletteFor(tone);
  // Vertical rhythm: the title sits on the optical centre, and the optional
  // kind / detail lines are hung off it so any combination stays balanced.
  const centre = y + height / 2;
  const titleY = kind && detail ? centre : kind ? centre + 4 : detail ? centre - 2 : centre + 3.5;

  return (
    <g data-node>
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        rx="7"
        fill={accent ? c.surfaceRaised : c.surface}
        stroke={accent ? c.accent : c.line}
        strokeOpacity={accent ? 0.85 : 1}
        strokeWidth={accent ? 1.4 : 1.1}
        strokeDasharray={dashed ? "5 4" : undefined}
      />
      {accent ? (
        <rect x={x} y={y} width={3} height={height} rx="1.5" fill={c.accent} opacity="0.9" />
      ) : null}

      {kind ? (
        <text
          x={x + width / 2}
          y={titleY - 12}
          textAnchor="middle"
          fill={accent ? c.accent : c.muted}
          className="font-mono text-[7.5px] tracking-[0.14em] uppercase"
        >
          {kind}
        </text>
      ) : null}

      <text
        x={x + width / 2}
        y={titleY}
        textAnchor="middle"
        fill={c.label}
        className="font-sans text-[11px] font-medium"
      >
        {label}
      </text>

      {detail ? (
        <text
          x={x + width / 2}
          y={titleY + 13}
          textAnchor="middle"
          fill={c.muted}
          className="font-mono text-[7.5px] tracking-[0.06em]"
        >
          {detail}
        </text>
      ) : null}
    </g>
  );
}

type StoreProps = {
  x: number;
  y: number;
  width: number;
  height: number;
  label: string;
  detail?: string;
  tone?: DiagramTone;
  accent?: boolean;
};

/** Cylinder — a datastore. The one shape everyone reads without a legend. */
export function Store({
  x,
  y,
  width,
  height,
  label,
  detail,
  tone = "light",
  accent = false,
}: StoreProps) {
  const c = paletteFor(tone);
  const ry = Math.min(9, height / 5);
  const stroke = accent ? c.accent : c.line;

  return (
    <g data-node>
      <path
        d={`M${x} ${y + ry} V${y + height - ry} A${width / 2} ${ry} 0 0 0 ${x + width} ${y + height - ry} V${y + ry}`}
        fill={accent ? c.surfaceRaised : c.surface}
        stroke={stroke}
        strokeWidth={1.1}
      />
      <ellipse
        cx={x + width / 2}
        cy={y + ry}
        rx={width / 2}
        ry={ry}
        fill={accent ? c.surfaceRaised : c.surface}
        stroke={stroke}
        strokeWidth={1.1}
      />
      <text
        x={x + width / 2}
        y={y + height / 2 + (detail ? 1 : 4)}
        textAnchor="middle"
        fill={c.label}
        className="font-sans text-[10.5px] font-medium"
      >
        {label}
      </text>
      {detail ? (
        <text
          x={x + width / 2}
          y={y + height / 2 + 13}
          textAnchor="middle"
          fill={c.muted}
          className="font-mono text-[7.5px]"
        >
          {detail}
        </text>
      ) : null}
    </g>
  );
}

type GateProps = {
  cx: number;
  cy: number;
  /** Half-width of the diamond. */
  size?: number;
  label: string;
  tone?: DiagramTone;
  /** Where the caption sits relative to the diamond. */
  labelAt?: "above" | "below" | "right";
};

/** Diamond — a decision or an exit condition that has to be met to proceed. */
export function Gate({
  cx,
  cy,
  size = 15,
  label,
  tone = "light",
  labelAt = "below",
}: GateProps) {
  const c = paletteFor(tone);
  /* Gates sit mid-height between two nodes, so a label needs to clear the
     node band beneath them rather than land on its edge. */
  const offset = { above: -size - 20, below: size + 26, right: 4 }[labelAt];

  return (
    <g data-node>
      <path
        d={`M${cx} ${cy - size} L${cx + size} ${cy} L${cx} ${cy + size} L${cx - size} ${cy} Z`}
        fill={c.surfaceRaised}
        stroke={c.accent}
        strokeWidth={1.3}
      />
      <path
        d={`M${cx - 4.5} ${cy} L${cx - 1} ${cy + 3.5} L${cx + 5} ${cy - 3}`}
        fill="none"
        stroke={c.accent}
        strokeWidth={1.4}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <text
        x={labelAt === "right" ? cx + size + 8 : cx}
        y={cy + offset}
        textAnchor={labelAt === "right" ? "start" : "middle"}
        fill={c.muted}
        className="font-mono text-[8px] tracking-[0.12em] uppercase"
      >
        {label}
      </text>
    </g>
  );
}

type SheetsProps = {
  x: number;
  y: number;
  width: number;
  height: number;
  label?: string;
  tone?: DiagramTone;
  count?: number;
};

/** Offset sheets — a batch of documents or records entering a process. */
export function Sheets({
  x,
  y,
  width,
  height,
  label,
  tone = "light",
  count = 3,
}: SheetsProps) {
  const c = paletteFor(tone);
  const step = 4;

  return (
    <g data-node>
      {Array.from({ length: count }, (_, i) => count - 1 - i).map((i) => (
        <rect
          key={i}
          x={x + i * step}
          y={y - i * step}
          width={width}
          height={height}
          rx="4"
          fill={c.surface}
          stroke={c.line}
          strokeWidth={1.1}
        />
      ))}
      {/* Ruled lines, so the shape reads as a document and not a card. */}
      {[0.32, 0.52, 0.72].map((t) => (
        <line
          key={t}
          x1={x + 7}
          y1={y + height * t}
          x2={x + width - 7}
          y2={y + height * t}
          stroke={c.line}
          strokeWidth={1}
        />
      ))}
      {label ? (
        <text
          x={x + width / 2}
          y={y + height + 15}
          textAnchor="middle"
          fill={c.muted}
          className="font-mono text-[8px] tracking-[0.12em] uppercase"
        >
          {label}
        </text>
      ) : null}
    </g>
  );
}

type ClusterProps = {
  x: number;
  y: number;
  width: number;
  height: number;
  /** Omitted where an annotation above the boundary already names it. */
  label?: string;
  tone?: DiagramTone;
  accent?: boolean;
  children?: ReactNode;
};

/** Dashed boundary grouping nodes — a trust zone, tenant or deployment unit. */
export function Cluster({
  x,
  y,
  width,
  height,
  label,
  tone = "light",
  accent = false,
  children,
}: ClusterProps) {
  const c = paletteFor(tone);
  const stroke = accent ? c.accent : c.lineStrong;

  return (
    <g>
      <rect
        data-draw
        x={x}
        y={y}
        width={width}
        height={height}
        rx="11"
        fill={accent ? c.accent : c.lineStrong}
        fillOpacity={accent ? 0.05 : 0.04}
        stroke={stroke}
        strokeOpacity={0.45}
        strokeWidth={1}
        strokeDasharray="6 5"
      />
      {label ? (
        <text
          x={x + 12}
          y={y - 7}
          fill={accent ? c.accent : c.muted}
          className="font-mono text-[8px] tracking-[0.14em] uppercase"
        >
          {label}
        </text>
      ) : null}
      {children}
    </g>
  );
}

type BlockedProps = {
  cx: number;
  cy: number;
  tone?: DiagramTone;
  label?: string;
};

/**
 * Cross pinned to a connector: a route that exists in most estates and is
 * deliberately not allowed in the design. Reads faster than a caption.
 */
export function Blocked({ cx, cy, tone = "light", label }: BlockedProps) {
  const c = paletteFor(tone);
  const r = 8.5;

  return (
    <g data-node>
      <circle cx={cx} cy={cy} r={r} fill={c.surface} stroke={c.lineStrong} strokeWidth={1.2} />
      <path
        d={`M${cx - 3.6} ${cy - 3.6} L${cx + 3.6} ${cy + 3.6} M${cx + 3.6} ${cy - 3.6} L${cx - 3.6} ${cy + 3.6}`}
        stroke={c.lineStrong}
        strokeWidth={1.5}
        strokeLinecap="round"
      />
      {label ? (
        <text
          x={cx}
          y={cy + r + 13}
          textAnchor="middle"
          fill={c.muted}
          className="font-mono text-[7.5px] tracking-[0.1em] uppercase"
        >
          {label}
        </text>
      ) : null}
    </g>
  );
}

type BusProps = {
  x: number;
  y: number;
  width: number;
  label: string;
  /** Fractions along the bus where a stub connects. */
  taps?: number[];
  tone?: DiagramTone;
};

/** Horizontal spine with tap stubs — an event stream or shared channel. */
export function Bus({ x, y, width, label, taps = [], tone = "light" }: BusProps) {
  const c = paletteFor(tone);

  return (
    <g>
      <path
        data-draw
        d={`M${x} ${y} H${x + width}`}
        stroke={c.accent}
        strokeOpacity={0.75}
        strokeWidth={2}
        strokeLinecap="round"
      />
      {taps.map((t) => (
        <circle key={t} data-node cx={x + width * t} cy={y} r={2.8} fill={c.accent} />
      ))}
      <text
        x={x}
        y={y - 9}
        fill={c.accent}
        className="font-mono text-[8px] tracking-[0.14em] uppercase"
      >
        {label}
      </text>
    </g>
  );
}

/* ==========================================================================
   Annotation
   ========================================================================== */

type AnnotationProps = {
  x: number;
  y: number;
  text: string;
  tone?: DiagramTone;
  align?: "start" | "middle" | "end";
  accent?: boolean;
};

/** Free mono caption for legends and axis labels. */
export function Annotation({
  x,
  y,
  text,
  tone = "light",
  align = "start",
  accent = false,
}: AnnotationProps) {
  const c = paletteFor(tone);

  return (
    <text
      x={x}
      y={y}
      textAnchor={align}
      fill={accent ? c.accent : c.muted}
      className="font-mono text-[8px] tracking-[0.12em] uppercase"
    >
      {text}
    </text>
  );
}

type StepMarkProps = {
  x: number;
  y: number;
  index: number;
  tone?: DiagramTone;
};

/** Numbered chip pinned to a stage, matching the `pad()` numbering in copy. */
export function StepMark({ x, y, index, tone = "light" }: StepMarkProps) {
  const c = paletteFor(tone);

  return (
    <g data-node>
      <rect x={x} y={y} width={18} height={13} rx="3" fill={c.accent} opacity={0.14} />
      <text
        x={x + 9}
        y={y + 9.5}
        textAnchor="middle"
        fill={c.accent}
        className="font-mono text-[8px] font-medium"
      >
        {String(index).padStart(2, "0")}
      </text>
    </g>
  );
}

/** Width of the right-hand fade, in px — mirrored by the trailing spacer. */
const EDGE_FADE = 48;

/**
 * Wide schematics stay legible by keeping their drawn width and scrolling on
 * narrow screens, rather than shrinking labels below readable size.
 */
export function ScrollFrame({
  minWidth,
  tone = "light",
  className,
  children,
}: {
  minWidth: number;
  tone?: DiagramTone;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={cn("relative", className)}>
      {/* Bleeds to the viewport edge below lg, where the drawing is wider than
          the column and has to be dragged. */}
      <div className="-mx-5 overflow-x-auto px-5 pb-2 sm:-mx-8 sm:px-8 lg:mx-0 lg:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {/* The trailing spacer keeps the end of the drawing clear of the edge
            fade once the frame is scrolled all the way across. */}
        <div className="flex" style={{ minWidth: minWidth + EDGE_FADE }}>
          <div className="min-w-0 grow">{children}</div>
          <div aria-hidden className="w-12 shrink-0 lg:hidden" />
        </div>
      </div>

      {/* Edge fade, cueing that the drawing continues past the viewport. The
          surface colour is inheritable, so a section on a non-default
          background can set --diagram-surface rather than pass it down. */}
      <div
        aria-hidden
        className={cn(
          "pointer-events-none absolute inset-y-0 right-0 w-12 bg-linear-to-l to-transparent lg:hidden",
          tone === "dark"
            ? "from-[var(--diagram-surface,var(--color-steel-950))]"
            : "from-[var(--diagram-surface,var(--color-canvas))]",
        )}
      />

      {/* The fade alone is ambiguous on a white surface, so the affordance is
          also stated. Hidden once the drawing fits the column. */}
      <p
        className={cn(
          "eyebrow mt-4 flex items-center gap-2 lg:hidden",
          tone === "dark" ? "text-steel-500" : "text-steel-400",
        )}
      >
        <MoveHorizontal aria-hidden className="size-3.5" />
        Drag to follow the drawing
      </p>
    </div>
  );
}

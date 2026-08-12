"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/motion";

/* --------------------------------------------------------------------------
   Geometry
   Four isometric planes stacked vertically, connected by vertical risers.
   A point on a plane is addressed in plane coordinates (u, v) ∈ [-1, 1]²:

     x = cx + (u + v) · hw / 2
     y = cy + (v - u) · hd / 2

   so (1,1) is the right corner, (-1,-1) the left, (1,-1) top, (-1,1) bottom.
   -------------------------------------------------------------------------- */

const CX = 250;
const HALF_WIDTH = 232;
const HALF_DEPTH = 84;
const FIRST_CY = 108;
const LAYER_GAP = 122;
/** Room to the right of the planes for the leader lines and layer labels. */
const LABEL_GUTTER = 252;

type PlanePoint = { u: number; v: number };

function project({ u, v }: PlanePoint, cy: number) {
  return {
    x: CX + ((u + v) * HALF_WIDTH) / 2,
    y: cy + ((v - u) * HALF_DEPTH) / 2,
  };
}

function planePath(cy: number) {
  const right = project({ u: 1, v: 1 }, cy);
  const top = project({ u: 1, v: -1 }, cy);
  const left = project({ u: -1, v: -1 }, cy);
  const bottom = project({ u: -1, v: 1 }, cy);
  return `M${top.x} ${top.y} L${right.x} ${right.y} L${bottom.x} ${bottom.y} L${left.x} ${left.y} Z`;
}

/** Interior grid so each plane reads as a surface rather than an outline. */
function planeGrid(cy: number) {
  const ticks = [-0.5, 0, 0.5];
  return ticks.flatMap((t) => {
    const alongV = [project({ u: t, v: -1 }, cy), project({ u: t, v: 1 }, cy)];
    const alongU = [project({ u: -1, v: t }, cy), project({ u: 1, v: t }, cy)];
    return [alongV, alongU];
  });
}

const LAYERS = [
  {
    id: "business",
    label: "Business & Finance",
    detail: "Process · Controls · Margin",
    nodes: [
      { u: -0.42, v: -0.18 },
      { u: 0.3, v: -0.52 },
      { u: 0.0, v: 0.0 },
    ],
  },
  {
    id: "platforms",
    label: "Enterprise Platforms",
    detail: "SAP · Oracle · ERP",
    accent: true,
    nodes: [
      { u: -0.42, v: -0.18 },
      { u: 0.55, v: 0.3 },
      { u: 0.0, v: 0.0 },
      { u: -0.2, v: 0.58 },
    ],
  },
  {
    id: "applications",
    label: "Applications & AI",
    detail: "SaaS · Mobile · Agents",
    nodes: [
      { u: 0.55, v: 0.3 },
      { u: 0.0, v: 0.0 },
      { u: -0.2, v: 0.58 },
      { u: 0.3, v: -0.52 },
    ],
  },
  {
    id: "infrastructure",
    label: "Cloud Infrastructure",
    detail: "Cloud · Containers · CI/CD",
    nodes: [
      { u: -0.42, v: -0.18 },
      { u: 0.0, v: 0.0 },
      { u: 0.3, v: -0.52 },
    ],
  },
] as const;

/** Risers connect a node to the same plane coordinate one layer below. */
const RISERS: { point: PlanePoint; from: number }[] = [
  { point: { u: -0.42, v: -0.18 }, from: 0 },
  { point: { u: 0.0, v: 0.0 }, from: 0 },
  { point: { u: 0.3, v: -0.52 }, from: 0 },
  { point: { u: 0.0, v: 0.0 }, from: 1 },
  { point: { u: 0.55, v: 0.3 }, from: 1 },
  { point: { u: -0.2, v: 0.58 }, from: 1 },
  { point: { u: 0.0, v: 0.0 }, from: 2 },
  { point: { u: 0.3, v: -0.52 }, from: 2 },
  { point: { u: -0.42, v: -0.18 }, from: 2 },
];

const cyOf = (index: number) => FIRST_CY + index * LAYER_GAP;
const VIEW_WIDTH = CX + HALF_WIDTH + LABEL_GUTTER;
const VIEW_HEIGHT = cyOf(LAYERS.length - 1) + HALF_DEPTH + 26;

/**
 * The hero centrepiece: an enterprise architecture drawn as connected planes,
 * with signals travelling between the layers. Every animation is GSAP so the
 * pointer parallax and the pulses share one timeline and one rAF.
 */
export function HeroLattice() {
  const root = useRef<SVGSVGElement>(null);

  useGSAP(
    () => {
      const svg = root.current;
      if (!svg) return;

      const layers = gsap.utils.toArray<SVGGElement>("[data-layer]", svg);

      // Nothing needs undoing for reduced motion: the diagram is drawn in its
      // final state and only the intro and the pulses are additive.
      if (prefersReducedMotion()) return;

      /* --- Entrance: planes settle from the bottom up ------------------- */

      const intro = gsap.timeline({ defaults: { ease: "expo.out" } });

      intro
        .from(layers, {
          y: 64,
          opacity: 0,
          duration: 1.5,
          stagger: { each: 0.13, from: "end" },
        })
        .from(
          "[data-draw]",
          { strokeDashoffset: (i, el) => el.getTotalLength?.() ?? 200, duration: 1.4, stagger: 0.01 },
          0.25,
        )
        .from(
          "[data-riser]",
          { scaleY: 0, transformOrigin: "top center", duration: 0.9, stagger: 0.05 },
          0.6,
        )
        .from(
          "[data-node]",
          { scale: 0, opacity: 0, duration: 0.7, stagger: 0.035, ease: "back.out(2)" },
          0.75,
        )
        .from("[data-label]", { x: -12, opacity: 0, duration: 0.9, stagger: 0.08 }, 0.9);

      /* --- Signals travelling down the risers --------------------------- */

      const loops = gsap.utils
        .toArray<SVGCircleElement>("[data-pulse]", svg)
        .map((pulse, i) => {
          const travel = Number(pulse.dataset.travel ?? LAYER_GAP);
          return gsap.fromTo(
            pulse,
            { y: 0, opacity: 0 },
            {
              y: travel,
              opacity: 1,
              duration: 1.5,
              ease: "power1.inOut",
              repeat: -1,
              repeatDelay: 1.9,
              delay: 1.4 + i * 0.34,
              keyframes: {
                opacity: [0, 1, 1, 0],
                easeEach: "none",
              },
            },
          );
        });

      /* --- Accent plane breathes, so the ERP layer reads as the core ---- */

      loops.push(
        gsap.to("[data-accent-glow]", {
          opacity: 0.55,
          scale: 1.04,
          transformOrigin: "center",
          duration: 3.2,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
        }),
      );

      // These loops never end, so they are parked while the hero is scrolled
      // past rather than burning a rAF for the rest of the visit.
      const visibility = new IntersectionObserver(([entry]) => {
        loops.forEach((loop) =>
          entry.isIntersecting ? loop.resume() : loop.pause(),
        );
      });
      visibility.observe(svg);

      /* --- Pointer parallax: deeper layers move further ------------------ */

      const setters = layers.map((layer) => ({
        x: gsap.quickTo(layer, "x", { duration: 0.9, ease: "power3.out" }),
        y: gsap.quickTo(layer, "y", { duration: 0.9, ease: "power3.out" }),
      }));

      const onPointerMove = (event: PointerEvent) => {
        if (event.pointerType !== "mouse") return;
        const rect = svg.getBoundingClientRect();
        const nx = (event.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
        const ny = (event.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);

        setters.forEach((set, i) => {
          const depth = (i + 1) / setters.length;
          set.x(nx * 16 * depth);
          set.y(ny * 10 * depth);
        });
      };

      const onPointerLeave = () => setters.forEach((set) => (set.x(0), set.y(0)));

      // Listening on the window keeps the parallax responsive even when the
      // cursor is over the headline rather than the graphic itself.
      window.addEventListener("pointermove", onPointerMove);
      svg.addEventListener("pointerleave", onPointerLeave);

      return () => {
        window.removeEventListener("pointermove", onPointerMove);
        svg.removeEventListener("pointerleave", onPointerLeave);
        visibility.disconnect();
      };
    },
    { scope: root },
  );

  return (
    <svg
      ref={root}
      viewBox={`0 0 ${VIEW_WIDTH} ${VIEW_HEIGHT}`}
      role="img"
      aria-label="Diagram of a four-layer enterprise architecture: business and finance, enterprise platforms, applications and AI, and cloud infrastructure, connected by data flows."
      className="h-auto w-full overflow-visible"
    >
      <defs>
        <linearGradient id="lattice-plane" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#70D6D1" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#6B8EAD" stopOpacity="0.06" />
        </linearGradient>
        <linearGradient id="lattice-plane-accent" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#70D6D1" stopOpacity="0.38" />
          <stop offset="100%" stopColor="#70D6D1" stopOpacity="0.1" />
        </linearGradient>
        <radialGradient id="lattice-glow">
          <stop offset="0%" stopColor="#70D6D1" stopOpacity="0.42" />
          <stop offset="100%" stopColor="#70D6D1" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Risers sit behind the planes so the planes read as solid surfaces. */}
      <g>
        {RISERS.map(({ point, from }, i) => {
          const a = project(point, cyOf(from));
          const b = project(point, cyOf(from + 1));
          return (
            <g key={`riser-${i}`}>
              <line
                data-riser
                x1={a.x}
                y1={a.y}
                x2={b.x}
                y2={b.y}
                stroke="#70D6D1"
                strokeOpacity={0.3}
                strokeWidth={1.2}
              />
              <circle
                data-pulse
                data-travel={b.y - a.y}
                cx={a.x}
                cy={a.y}
                r={2.6}
                fill="#70D6D1"
              />
            </g>
          );
        })}
      </g>

      {LAYERS.map((layer, index) => {
        const cy = cyOf(index);
        const accent = "accent" in layer && layer.accent;
        const labelAnchor = project({ u: 1, v: 1 }, cy);

        return (
          <g key={layer.id} data-layer>
            {accent ? (
              <ellipse
                data-accent-glow
                cx={CX}
                cy={cy}
                rx={HALF_WIDTH * 0.9}
                ry={HALF_DEPTH * 1.5}
                fill="url(#lattice-glow)"
                opacity={0.32}
              />
            ) : null}

            <path
              d={planePath(cy)}
              fill={accent ? "url(#lattice-plane-accent)" : "url(#lattice-plane)"}
              stroke={accent ? "#70D6D1" : "#8FA9C0"}
              strokeOpacity={accent ? 0.75 : 0.42}
              strokeWidth={1.35}
              data-draw
              strokeDasharray="1400"
            />

            {planeGrid(cy).map(([a, b], i) => (
              <line
                key={`${layer.id}-grid-${i}`}
                data-draw
                strokeDasharray="600"
                x1={a.x}
                y1={a.y}
                x2={b.x}
                y2={b.y}
                stroke={accent ? "#70D6D1" : "#8FA9C0"}
                strokeOpacity={accent ? 0.3 : 0.2}
                strokeWidth={0.9}
              />
            ))}

            {layer.nodes.map((node, i) => {
              const p = project(node, cy);
              return (
                <g key={`${layer.id}-node-${i}`} data-node>
                  <circle cx={p.x} cy={p.y} r={accent ? 6 : 4.5} fill="#0B1220" />
                  <circle
                    cx={p.x}
                    cy={p.y}
                    r={accent ? 6 : 4.5}
                    fill="none"
                    stroke={accent ? "#70D6D1" : "#A4BCD2"}
                    strokeWidth={1.5}
                  />
                  {accent ? (
                    <circle cx={p.x} cy={p.y} r={2.2} fill="#70D6D1" />
                  ) : null}
                </g>
              );
            })}

            {/* Leader line out to the layer label. */}
            <g data-label>
              <line
                x1={labelAnchor.x + 7}
                y1={labelAnchor.y}
                x2={labelAnchor.x + 32}
                y2={labelAnchor.y}
                stroke={accent ? "#70D6D1" : "#6B8EAD"}
                strokeOpacity={accent ? 0.8 : 0.45}
                strokeWidth={1.1}
              />
              <circle
                cx={labelAnchor.x + 32}
                cy={labelAnchor.y}
                r={2}
                fill={accent ? "#70D6D1" : "#6B8EAD"}
              />
              <text
                x={labelAnchor.x + 41}
                y={labelAnchor.y - 3}
                className="font-sans text-[15px] font-medium"
                fill={accent ? "#FFFFFF" : "#CBD9E6"}
              >
                {layer.label}
              </text>
              <text
                x={labelAnchor.x + 41}
                y={labelAnchor.y + 14}
                className="font-mono text-[9.5px] tracking-[0.08em] uppercase"
                fill={accent ? "#70D6D1" : "#6B8EAD"}
              >
                {layer.detail}
              </text>
            </g>
          </g>
        );
      })}
    </svg>
  );
}

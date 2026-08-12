import {
  Annotation,
  Link,
  Node,
  ScrollFrame,
  Schematic,
  paletteFor,
  type DiagramTone,
} from "@/components/diagrams/kit";
import { techCategories } from "@/data/technologies";

/**
 * The stack as a stack: four tiers, bottom-heavy on purpose.
 *
 * The axis on the left is the argument — decisions are made from the system of
 * record upwards, which is the reverse of how projects are usually scoped. The
 * two rails on the right are the concerns that cannot be added to a tier later.
 */

const TIERS = [
  { label: "Experience", slugs: ["frontend", "mobile"] },
  { label: "Application", slugs: ["backend", "ai"] },
  { label: "Platform", slugs: ["cloud", "devops"] },
  { label: "System of record", slugs: ["erp", "data"], accent: true },
] as const;

const RAILS = ["Security & access", "Observability"] as const;

const WIDTH = 720;
const ROW_HEIGHT = 58;
/* Pitch leaves room for the tier label to sit clear of the row above it. */
const ROW_PITCH = 82;
const TOP = 44;
const AXIS_X = 26;
const COL_X = 58;
const COL_WIDTH = 218;
const COL_GAP = 12;
const RAIL_X = 552;
const RAIL_WIDTH = 74;
const RAIL_GAP = 14;

const rowY = (i: number) => TOP + i * ROW_PITCH;
const BOTTOM = rowY(TIERS.length - 1) + ROW_HEIGHT;
const HEIGHT = BOTTOM + 34;

const nameOf = (slug: string) =>
  techCategories.find((category) => category.slug === slug)?.name ?? slug;

const detailOf = (slug: string) =>
  techCategories
    .find((category) => category.slug === slug)
    ?.items.slice(0, 2)
    .join(" · ") ?? "";

export function PlatformStack({ tone = "dark" }: { tone?: DiagramTone }) {
  const frame = "platform-stack";
  const c = paletteFor(tone);

  return (
    <ScrollFrame minWidth={680} tone={tone}>
      <Schematic
        id={frame}
        tone={tone}
        width={WIDTH}
        height={HEIGHT}
        label={`Diagram of the technology stack in four tiers, from the system of record at the base up through platform, application and experience. Security and access control and observability run across every tier. Decisions are made from the base upwards.`}
      >
        {/* --- Decision axis ---------------------------------------------- */}
        <Link
          frame={frame}
          tone={tone}
          accent
          points={[
            { x: AXIS_X, y: BOTTOM },
            { x: AXIS_X, y: TOP - 6 },
          ]}
        />
        <text
          x={AXIS_X - 9}
          y={(TOP + BOTTOM) / 2}
          textAnchor="middle"
          transform={`rotate(-90 ${AXIS_X - 9} ${(TOP + BOTTOM) / 2})`}
          fill={c.accent}
          className="font-mono text-[8px] tracking-[0.14em] uppercase"
        >
          Decision order
        </text>

        {/* --- Tiers ------------------------------------------------------- */}
        {TIERS.map((tier, i) => {
          const y = rowY(i);
          const accent = "accent" in tier && tier.accent;

          return (
            <g key={tier.label}>
              {tier.slugs.map((slug, column) => (
                <Node
                  key={slug}
                  x={COL_X + column * (COL_WIDTH + COL_GAP)}
                  y={y}
                  width={COL_WIDTH}
                  height={ROW_HEIGHT}
                  label={nameOf(slug)}
                  detail={detailOf(slug)}
                  tone={tone}
                  accent={accent}
                />
              ))}

              <Annotation
                x={COL_X}
                y={y - 10}
                tone={tone}
                accent={accent}
                text={tier.label}
              />
            </g>
          );
        })}

        {/* --- Cross-cutting rails ----------------------------------------- */}
        {RAILS.map((rail, i) => {
          const x = RAIL_X + i * (RAIL_WIDTH + RAIL_GAP);
          const centre = (TOP + BOTTOM) / 2;

          return (
            <g key={rail} data-node>
              <rect
                x={x}
                y={TOP}
                width={RAIL_WIDTH}
                height={BOTTOM - TOP}
                rx="8"
                fill={c.accent}
                fillOpacity={0.06}
                stroke={c.accent}
                strokeOpacity={0.4}
                strokeWidth={1}
                strokeDasharray="5 4"
              />
              {/* Label and tier markers share the rail, so they are offset
                  from each other rather than stacked on the centre line. */}
              <text
                x={x + 27}
                y={centre}
                textAnchor="middle"
                transform={`rotate(-90 ${x + 27} ${centre})`}
                fill={c.accent}
                className="font-mono text-[9px] tracking-[0.12em] uppercase"
              >
                {rail}
              </text>
              {TIERS.map((tier, tierIndex) => (
                <circle
                  key={tier.label}
                  cx={x + RAIL_WIDTH - 20}
                  cy={rowY(tierIndex) + ROW_HEIGHT / 2}
                  r={2.4}
                  fill={c.accent}
                  opacity={0.8}
                />
              ))}
            </g>
          );
        })}

        <Annotation
          x={COL_X}
          y={HEIGHT - 10}
          tone={tone}
          text="Selected per workload · Not a standing preference"
        />
      </Schematic>
    </ScrollFrame>
  );
}

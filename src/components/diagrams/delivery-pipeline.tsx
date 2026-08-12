import {
  Annotation,
  Gate,
  Link,
  Node,
  ScrollFrame,
  Schematic,
  Store,
  type DiagramTone,
} from "@/components/diagrams/kit";

/**
 * The path a commit takes to production.
 *
 * Drawn to show that a release is an ordinary event: every stage is automated,
 * the gate before production is a measurement rather than a meeting, and the
 * rollback edge is a first-class path — not an incident procedure.
 */

const STAGES = [
  { label: "Commit", detail: "Reviewed" },
  { label: "Build", detail: "Reproducible" },
  { label: "Test", detail: "Unit · Contract" },
  { label: "Scan", detail: "Deps · Secrets" },
  { label: "Deploy", detail: "Progressive" },
  { label: "Observe", detail: "SLO · Alerts" },
] as const;

const NODE_WIDTH = 116;
const NODE_HEIGHT = 58;
const PITCH = 142;
const ORIGIN_X = 14;
const NODE_Y = 62;
const WIDTH = ORIGIN_X + PITCH * (STAGES.length - 1) + NODE_WIDTH + 14;
const HEIGHT = 220;

const nodeX = (i: number) => ORIGIN_X + i * PITCH;
const centreY = NODE_Y + NODE_HEIGHT / 2;

export function DeliveryPipeline({ tone = "dark" }: { tone?: DiagramTone }) {
  const frame = "delivery-pipeline";
  const deployIndex = 4;

  return (
    <ScrollFrame minWidth={780} tone={tone}>
      <Schematic
        id={frame}
        tone={tone}
        width={WIDTH}
        height={HEIGHT}
        label="Diagram of a delivery pipeline: commit, build, test, scan, deploy and observe. A service-objective gate sits before deployment, artefacts are stored from the build stage, and a rollback path returns from observation to the previous release."
      >
        <Annotation x={ORIGIN_X} y={22} tone={tone} text="Every change takes this path" />
        <Annotation
          x={WIDTH - 14}
          y={22}
          align="end"
          tone={tone}
          accent
          text="Rollback is a path, not an incident"
        />

        {STAGES.map((stage, i) => {
          const x = nodeX(i);
          const isLast = i === STAGES.length - 1;
          const gated = i === deployIndex - 1;

          return (
            <g key={stage.label}>
              <Node
                x={x}
                y={NODE_Y}
                width={NODE_WIDTH}
                height={NODE_HEIGHT}
                label={stage.label}
                detail={stage.detail}
                tone={tone}
                accent={i === deployIndex}
              />

              {isLast ? null : gated ? (
                <>
                  <Link
                    frame={frame}
                    tone={tone}
                    arrow={false}
                    points={[
                      { x: x + NODE_WIDTH, y: centreY },
                      { x: x + PITCH - 26, y: centreY },
                    ]}
                  />
                  {/* Tight pitch: the diamond is sized to sit in the gap
                      rather than crowd the nodes either side of it. */}
                  <Gate
                    cx={x + PITCH - 13}
                    cy={centreY}
                    size={12}
                    label="SLOs met"
                    tone={tone}
                  />
                  <Link
                    frame={frame}
                    tone={tone}
                    accent
                    points={[
                      { x: x + PITCH - 1, y: centreY },
                      { x: x + PITCH, y: centreY },
                    ]}
                  />
                </>
              ) : (
                <Link
                  frame={frame}
                  tone={tone}
                  points={[
                    { x: x + NODE_WIDTH, y: centreY },
                    { x: x + PITCH, y: centreY },
                  ]}
                />
              )}
            </g>
          );
        })}

        {/* Build output is kept, so a rollback redeploys a known artefact. */}
        <Link
          frame={frame}
          tone={tone}
          arrow={false}
          points={[
            { x: nodeX(1) + NODE_WIDTH / 2, y: NODE_Y + NODE_HEIGHT },
            { x: nodeX(1) + NODE_WIDTH / 2, y: 150 },
          ]}
        />
        <Store
          x={nodeX(1) - 4}
          y={150}
          width={NODE_WIDTH + 8}
          height={56}
          label="Artefacts"
          detail="Immutable · Versioned"
          tone={tone}
        />

        {/* Rollback: observation returns the previous release to production. */}
        <Link
          frame={frame}
          tone={tone}
          accent
          dashed
          radius={14}
          points={[
            { x: nodeX(5) + NODE_WIDTH / 2, y: NODE_Y + NODE_HEIGHT },
            { x: nodeX(5) + NODE_WIDTH / 2, y: 178 },
            { x: nodeX(deployIndex) + NODE_WIDTH / 2, y: 178 },
            { x: nodeX(deployIndex) + NODE_WIDTH / 2, y: NODE_Y + NODE_HEIGHT + 1 },
          ]}
        />
        <Annotation
          x={nodeX(deployIndex) + NODE_WIDTH / 2 + 12}
          y={196}
          tone={tone}
          accent
          text="Previous release, one step"
        />
      </Schematic>
    </ScrollFrame>
  );
}

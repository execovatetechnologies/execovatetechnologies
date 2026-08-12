import {
  Annotation,
  Gate,
  Link,
  Node,
  ScrollFrame,
  Schematic,
  StepMark,
  type DiagramTone,
} from "@/components/diagrams/kit";
import { processStages } from "@/data/process";

/**
 * The delivery method drawn as a gated flow. The point the diagram makes is the
 * diamonds: each stage has an exit condition, and the programme does not move
 * forward until it is met. The return path is what makes it a method rather than
 * a waterfall — support measures against the baseline set in Discover.
 */

/** Short artefact per stage, and the condition that closes it. */
const STAGES = [
  { artefact: "Baseline", exit: "Costed" },
  { artefact: "Roadmap", exit: "Signed off" },
  { artefact: "Increments", exit: "Tested" },
  { artefact: "Cutover", exit: "Go / no-go" },
  { artefact: "Service", exit: "" },
] as const;

const NODE_WIDTH = 132;
const NODE_HEIGHT = 62;
const PITCH = 178;
const ORIGIN_X = 14;
const NODE_Y = 66;
const WIDTH = ORIGIN_X + PITCH * (STAGES.length - 1) + NODE_WIDTH + 14;
const HEIGHT = 214;

const nodeX = (i: number) => ORIGIN_X + i * PITCH;
const centreY = NODE_Y + NODE_HEIGHT / 2;

export function DeliveryFlow({ tone = "light" }: { tone?: DiagramTone }) {
  const frame = "delivery-flow";

  return (
    <ScrollFrame minWidth={760} tone={tone}>
      <Schematic
        id={frame}
        tone={tone}
        width={WIDTH}
        height={HEIGHT}
        label={`Diagram of the five delivery stages — ${processStages
          .map((stage) => stage.name)
          .join(", ")} — each separated by an exit condition that must be met before the next stage begins, with results measured back against the baseline set in Discover.`}
      >
        {processStages.map((stage, i) => {
          const x = nodeX(i);
          const isLast = i === processStages.length - 1;

          return (
            <g key={stage.id}>
              <StepMark x={x} y={38} index={i + 1} tone={tone} />

              <Node
                x={x}
                y={NODE_Y}
                width={NODE_WIDTH}
                height={NODE_HEIGHT}
                label={stage.name}
                detail={STAGES[i].artefact}
                tone={tone}
                accent={i === 0}
              />

              {/* Connector into the next stage, interrupted by its exit gate. */}
              {isLast ? null : (
                <>
                  <Link
                    frame={frame}
                    tone={tone}
                    arrow={false}
                    points={[
                      { x: x + NODE_WIDTH, y: centreY },
                      { x: x + PITCH - 32, y: centreY },
                    ]}
                  />
                  <Gate
                    cx={x + PITCH - 16}
                    cy={centreY}
                    label={STAGES[i].exit}
                    tone={tone}
                  />
                  <Link
                    frame={frame}
                    tone={tone}
                    points={[
                      { x: x + PITCH - 1, y: centreY },
                      { x: x + PITCH, y: centreY },
                    ]}
                  />
                </>
              )}
            </g>
          );
        })}

        {/* Return path: the outcome is judged against the original baseline. */}
        <Link
          frame={frame}
          tone={tone}
          accent
          dashed
          radius={14}
          points={[
            { x: nodeX(4) + NODE_WIDTH / 2, y: NODE_Y + NODE_HEIGHT },
            { x: nodeX(4) + NODE_WIDTH / 2, y: 176 },
            { x: nodeX(0) + NODE_WIDTH / 2, y: 176 },
            { x: nodeX(0) + NODE_WIDTH / 2, y: NODE_Y + NODE_HEIGHT + 1 },
          ]}
        />
        <Annotation
          x={WIDTH / 2}
          y={192}
          align="middle"
          accent
          tone={tone}
          text="Measured against the baseline"
        />

        <Annotation x={ORIGIN_X} y={20} tone={tone} text="Stage" />
        <Annotation
          x={WIDTH - 14}
          y={20}
          align="end"
          tone={tone}
          text="Exit condition before the next stage"
        />
      </Schematic>
    </ScrollFrame>
  );
}

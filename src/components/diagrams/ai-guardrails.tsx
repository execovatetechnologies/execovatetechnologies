import {
  Annotation,
  Cluster,
  Gate,
  Link,
  Node,
  ScrollFrame,
  Schematic,
  Sheets,
  Store,
  type DiagramTone,
} from "@/components/diagrams/kit";

/**
 * AI placed inside an existing workflow, with the boundaries drawn.
 *
 * The two things this diagram exists to show: the confidence gate has a human
 * branch rather than a silent failure, and every decision lands in an audit
 * trail. Evaluation runs against the same model in CI, which is why the loop
 * returns rather than terminating at the output.
 */

const WIDTH = 860;
const HEIGHT = 340;

const BOUNDARY_X = 176;
const BOUNDARY_WIDTH = 268;
const NODE_HEIGHT = 54;

const GATE_X = 512;
const OUT_X = 592;
const OUT_WIDTH = 152;
const AUDIT_X = 592;

export function AiGuardrails({ tone = "light" }: { tone?: DiagramTone }) {
  const frame = "ai-guardrails";
  const spine = 122;

  return (
    <ScrollFrame minWidth={760} tone={tone}>
      <Schematic
        id={frame}
        tone={tone}
        width={WIDTH}
        height={HEIGHT}
        label="Diagram of AI inside an existing workflow: a task from the queue enters a bounded task boundary containing retrieval over approved sources and a model call with explicit tools and permissions. A confidence threshold routes results either to automatic completion or to a human review queue. Every decision is written to an audit trail, and an evaluation set runs against the same path in continuous integration."
      >
        <Annotation x={14} y={24} tone={tone} text="Work in" />
        <Annotation x={BOUNDARY_X} y={24} tone={tone} accent text="Bounded task" />
        <Annotation x={OUT_X} y={24} tone={tone} text="Outcome" />

        {/* --- Intake -------------------------------------------------------- */}
        <Sheets
          x={16}
          y={spine - 30}
          width={92}
          height={62}
          label="Task queue"
          tone={tone}
        />
        <Link
          frame={frame}
          tone={tone}
          points={[
            { x: 112, y: spine },
            { x: BOUNDARY_X - 1, y: spine },
          ]}
        />

        {/* --- The boundary -------------------------------------------------- */}
        <Cluster
          x={BOUNDARY_X}
          y={48}
          width={BOUNDARY_WIDTH}
          height={166}
          label="Tools · Permissions · Escalation"
          tone={tone}
          accent
        />

        <Node
          x={BOUNDARY_X + 18}
          y={70}
          width={BOUNDARY_WIDTH - 36}
          height={NODE_HEIGHT}
          label="Retrieval"
          detail="Approved sources · Existing roles"
          tone={tone}
        />
        <Link
          frame={frame}
          tone={tone}
          points={[
            { x: BOUNDARY_X + BOUNDARY_WIDTH / 2, y: 70 + NODE_HEIGHT },
            { x: BOUNDARY_X + BOUNDARY_WIDTH / 2, y: 155 },
          ]}
        />
        <Node
          x={BOUNDARY_X + 18}
          y={156}
          width={BOUNDARY_WIDTH - 36}
          height={NODE_HEIGHT}
          label="Model call"
          detail="Defined task · No open scope"
          tone={tone}
          accent
        />

        {/* --- Confidence gate ---------------------------------------------- */}
        <Link
          frame={frame}
          tone={tone}
          points={[
            { x: BOUNDARY_X + BOUNDARY_WIDTH, y: 183 },
            { x: GATE_X - 18, y: 183 },
          ]}
          arrow={false}
        />
        <Gate
          cx={GATE_X}
          cy={183}
          label="Threshold"
          labelAt="below"
          tone={tone}
        />

        {/* Above threshold: completes on its own. */}
        <Link
          frame={frame}
          tone={tone}
          accent
          caption="Above"
          radius={12}
          points={[
            { x: GATE_X + 16, y: 183 },
            { x: GATE_X + 40, y: 183 },
            { x: GATE_X + 40, y: 84 },
            { x: OUT_X - 1, y: 84 },
          ]}
        />
        <Node
          x={OUT_X}
          y={58}
          width={OUT_WIDTH}
          height={NODE_HEIGHT}
          label="Completed"
          detail="Written back in place"
          tone={tone}
          accent
        />

        {/* Below threshold: a person, not a silent failure. */}
        <Link
          frame={frame}
          tone={tone}
          caption="Below"
          radius={12}
          points={[
            { x: GATE_X + 16, y: 183 },
            { x: GATE_X + 40, y: 183 },
            { x: OUT_X - 1, y: 183 },
          ]}
        />
        <Node
          x={OUT_X}
          y={156}
          width={OUT_WIDTH}
          height={NODE_HEIGHT}
          label="Human review"
          detail="Queued, owned, timed"
          tone={tone}
        />

        {/* --- Audit trail --------------------------------------------------- */}
        <Link
          frame={frame}
          tone={tone}
          arrow={false}
          points={[
            { x: OUT_X + OUT_WIDTH / 2, y: 156 + NODE_HEIGHT },
            { x: OUT_X + OUT_WIDTH / 2, y: 238 },
          ]}
        />
        <Store
          x={AUDIT_X + 8}
          y={238}
          width={OUT_WIDTH - 16}
          height={58}
          label="Audit trail"
          detail="Input · Output · Reviewer"
          tone={tone}
        />

        {/* --- Evaluation loop ---------------------------------------------- */}
        <Link
          frame={frame}
          tone={tone}
          dashed
          radius={16}
          points={[
            { x: AUDIT_X + 8, y: 267 },
            { x: 132, y: 267 },
            { x: 132, y: 214 },
            { x: BOUNDARY_X + 40, y: 214 },
          ]}
        />
        <Annotation
          x={150}
          y={260}
          tone={tone}
          text="Evaluation set runs in CI"
        />
      </Schematic>
    </ScrollFrame>
  );
}

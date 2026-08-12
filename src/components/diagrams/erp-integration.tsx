import {
  Annotation,
  Blocked,
  Cluster,
  Link,
  Node,
  ScrollFrame,
  Schematic,
  Store,
  type DiagramTone,
} from "@/components/diagrams/kit";

/**
 * ERP core with a governed integration layer.
 *
 * The argument is the crossed line: satellites do not read the ERP database
 * directly. Everything crosses a contract, which is what lets each satellite
 * change on its own schedule without a coordinated release.
 */

const SATELLITES = [
  { label: "CRM", detail: "Accounts" },
  { label: "Warehouse", detail: "Stock" },
  { label: "Payroll", detail: "People" },
  { label: "Banking", detail: "Payments" },
] as const;

const WIDTH = 840;
const HEIGHT = 350;

const SAT_X = 14;
const SAT_WIDTH = 116;
const SAT_HEIGHT = 50;
const SAT_TOP = 44;
const SAT_PITCH = 62;

const LAYER_X = 226;
const LAYER_WIDTH = 258;

const CORE_X = 578;
const CORE_WIDTH = 148;

const CONTRACTS = [
  { label: "Canonical model", detail: "One shape per entity" },
  { label: "Versioned APIs", detail: "Breaking change = new version" },
  { label: "Event stream", detail: "Replayable, ordered" },
] as const;

const satY = (i: number) => SAT_TOP + i * SAT_PITCH;
const satCentre = (i: number) => satY(i) + SAT_HEIGHT / 2;

export function ErpIntegration({ tone = "light" }: { tone?: DiagramTone }) {
  const frame = "erp-integration";
  const contractHeight = 52;
  const contractTop = 56;
  const coreY = 96;
  const coreHeight = 64;

  return (
    <ScrollFrame minWidth={740} tone={tone}>
      <Schematic
        id={frame}
        tone={tone}
        width={WIDTH}
        height={HEIGHT}
        label="Diagram of an ERP core surrounded by satellite systems. Every satellite connects through a governed integration layer of a canonical model, versioned APIs and a replayable event stream; direct database reads against the ERP are not permitted. Master data governance and per-interface observability sit underneath."
      >
        <Annotation x={SAT_X} y={24} tone={tone} text="Satellite systems" />
        <Annotation
          x={LAYER_X}
          y={24}
          tone={tone}
          accent
          text="Governed integration layer — contract"
        />
        <Annotation x={CORE_X} y={24} tone={tone} text="System of record" />

        {/* --- Satellites, each entering the contract layer ---------------- */}
        {SATELLITES.map((satellite, i) => (
          <g key={satellite.label}>
            <Node
              x={SAT_X}
              y={satY(i)}
              width={SAT_WIDTH}
              height={SAT_HEIGHT}
              label={satellite.label}
              detail={satellite.detail}
              tone={tone}
            />
            <Link
              frame={frame}
              tone={tone}
              points={[
                { x: SAT_X + SAT_WIDTH, y: satCentre(i) },
                { x: LAYER_X - 26, y: satCentre(i) },
                { x: LAYER_X - 26, y: contractTop + contractHeight + 30 },
                { x: LAYER_X - 1, y: contractTop + contractHeight + 30 },
              ]}
            />
          </g>
        ))}

        {/* --- The contract layer ----------------------------------------- */}
        <Cluster
          x={LAYER_X}
          y={38}
          width={LAYER_WIDTH}
          height={218}
          tone={tone}
          accent
        />

        {CONTRACTS.map((contract, i) => (
          <Node
            key={contract.label}
            x={LAYER_X + 16}
            y={contractTop + i * 68}
            width={LAYER_WIDTH - 32}
            height={contractHeight}
            label={contract.label}
            detail={contract.detail}
            tone={tone}
            accent={i === 1}
          />
        ))}

        {/* --- Core + master data ----------------------------------------- */}
        <Link
          frame={frame}
          tone={tone}
          accent
          points={[
            { x: LAYER_X + LAYER_WIDTH, y: contractTop + contractHeight + 30 },
            { x: CORE_X - 1, y: coreY + coreHeight / 2 },
          ]}
        />

        <Node
          x={CORE_X}
          y={coreY}
          width={CORE_WIDTH}
          height={coreHeight}
          label="ERP core"
          kind="Authoritative"
          detail="SAP · Oracle"
          tone={tone}
          accent
        />

        <Link
          frame={frame}
          tone={tone}
          arrow={false}
          points={[
            { x: CORE_X + CORE_WIDTH / 2, y: coreY + coreHeight },
            { x: CORE_X + CORE_WIDTH / 2, y: 202 },
          ]}
        />
        <Store
          x={CORE_X + 8}
          y={202}
          width={CORE_WIDTH - 16}
          height={62}
          label="Master data"
          detail="One owner per entity"
          tone={tone}
        />

        {/* --- The route the design forbids -------------------------------- */}
        <Link
          frame={frame}
          tone={tone}
          arrow={false}
          dashed
          radius={16}
          points={[
            { x: SAT_X + SAT_WIDTH / 2, y: satY(3) + SAT_HEIGHT },
            { x: SAT_X + SAT_WIDTH / 2, y: 300 },
            { x: CORE_X + CORE_WIDTH / 2, y: 300 },
            { x: CORE_X + CORE_WIDTH / 2, y: 264 },
          ]}
        />
        <Blocked
          cx={(SAT_X + SAT_WIDTH / 2 + CORE_X + CORE_WIDTH / 2) / 2}
          cy={300}
          tone={tone}
          label="Direct database reads"
        />
      </Schematic>
    </ScrollFrame>
  );
}

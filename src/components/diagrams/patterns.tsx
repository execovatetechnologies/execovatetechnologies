/**
 * Miniature schematics for the reference architecture cards. Each one is drawn
 * on the same 340×152 field so a row of cards shares an optical weight, and each
 * is deliberately reduced to the three or four elements that make the pattern
 * recognisable — the detail lives in the card's copy, not in the drawing.
 */

import {
  Annotation,
  Blocked,
  Bus,
  Gate,
  Link,
  Node,
  Schematic,
  Sheets,
  Store,
  type DiagramTone,
} from "@/components/diagrams/kit";

const W = 340;
const H = 152;

type MiniProps = { tone?: DiagramTone };

/* --- ERP core with a governed integration layer ---------------------------- */

export function ErpCoreMini({ tone = "light" }: MiniProps) {
  const frame = "mini-erp";

  return (
    <Schematic
      id={frame}
      tone={tone}
      width={W}
      height={H}
      label="Satellite systems connect to an ERP core only through a versioned contract; direct database access is not permitted."
    >
      <Node x={8} y={20} width={84} height={36} label="CRM" tone={tone} />
      <Node x={8} y={64} width={84} height={36} label="Warehouse" tone={tone} />

      {[38, 82].map((y) => (
        <Link
          key={y}
          frame={frame}
          tone={tone}
          points={[
            { x: 92, y },
            { x: 118, y },
            { x: 118, y: 60 },
            { x: 132, y: 60 },
          ]}
        />
      ))}

      <Node
        x={133}
        y={34}
        width={92}
        height={52}
        label="Contract"
        detail="Versioned"
        tone={tone}
        accent
      />

      <Link
        frame={frame}
        tone={tone}
        accent
        points={[
          { x: 225, y: 60 },
          { x: 250, y: 60 },
        ]}
      />

      <Node
        x={251}
        y={34}
        width={82}
        height={52}
        label="ERP core"
        detail="SAP · Oracle"
        tone={tone}
        accent
      />

      <Link
        frame={frame}
        tone={tone}
        dashed
        arrow={false}
        radius={10}
        points={[
          { x: 50, y: 100 },
          { x: 50, y: 128 },
          { x: 292, y: 128 },
          { x: 292, y: 86 },
        ]}
      />
      <Blocked cx={171} cy={128} tone={tone} label="Direct reads" />
    </Schematic>
  );
}

/* --- AI inside an existing workflow --------------------------------------- */

export function AiWorkflowMini({ tone = "light" }: MiniProps) {
  const frame = "mini-ai";

  return (
    <Schematic
      id={frame}
      tone={tone}
      width={W}
      height={H}
      label="Work enters a bounded task with retrieval over approved sources; a confidence threshold routes each result to automatic completion or to human review."
    >
      <Sheets x={8} y={44} width={62} height={44} label="Queue" tone={tone} />

      <Link
        frame={frame}
        tone={tone}
        points={[
          { x: 74, y: 66 },
          { x: 96, y: 66 },
        ]}
      />

      <Node
        x={97}
        y={40}
        width={94}
        height={52}
        label="Bounded task"
        detail="Retrieval · Tools"
        tone={tone}
        accent
      />

      <Link
        frame={frame}
        tone={tone}
        arrow={false}
        points={[
          { x: 191, y: 66 },
          { x: 213, y: 66 },
        ]}
      />
      <Gate cx={227} cy={66} size={13} label="Confidence" tone={tone} />

      <Link
        frame={frame}
        tone={tone}
        accent
        radius={9}
        points={[
          { x: 240, y: 66 },
          { x: 254, y: 66 },
          { x: 254, y: 32 },
          { x: 266, y: 32 },
        ]}
      />
      <Node x={267} y={14} width={66} height={36} label="Auto" tone={tone} accent />

      <Link
        frame={frame}
        tone={tone}
        radius={9}
        points={[
          { x: 240, y: 66 },
          { x: 254, y: 66 },
          { x: 254, y: 100 },
          { x: 266, y: 100 },
        ]}
      />
      <Node x={267} y={82} width={66} height={36} label="Review" tone={tone} />
    </Schematic>
  );
}

/* --- Custom platform with routine release --------------------------------- */

export function PlatformDeliveryMini({ tone = "light" }: MiniProps) {
  const frame = "mini-platform";

  return (
    <Schematic
      id={frame}
      tone={tone}
      width={W}
      height={H}
      label="A commit runs through an automated pipeline that deploys progressively to each tenant, with an immutable artefact store enabling instant rollback."
    >
      <Node x={8} y={50} width={72} height={40} label="Commit" tone={tone} />

      <Link
        frame={frame}
        tone={tone}
        points={[
          { x: 80, y: 70 },
          { x: 104, y: 70 },
        ]}
      />

      <Node
        x={105}
        y={44}
        width={90}
        height={52}
        label="Pipeline"
        detail="Test · Scan"
        tone={tone}
        accent
      />

      <Link
        frame={frame}
        tone={tone}
        accent
        radius={9}
        points={[
          { x: 195, y: 70 },
          { x: 215, y: 70 },
          { x: 215, y: 34 },
          { x: 240, y: 34 },
        ]}
      />
      <Node x={241} y={16} width={92} height={36} label="Tenant A" tone={tone} />

      <Link
        frame={frame}
        tone={tone}
        accent
        radius={9}
        points={[
          { x: 195, y: 70 },
          { x: 240, y: 70 },
        ]}
      />
      <Node x={241} y={52} width={92} height={36} label="Tenant B" tone={tone} />

      <Link
        frame={frame}
        tone={tone}
        arrow={false}
        points={[
          { x: 150, y: 96 },
          { x: 150, y: 108 },
        ]}
      />
      <Store x={112} y={108} width={76} height={38} label="Artefacts" tone={tone} />
      <Annotation x={200} y={132} tone={tone} accent text="Rollback in one step" />
    </Schematic>
  );
}

/* --- Document intelligence ------------------------------------------------ */

export function DocumentIntelligenceMini({ tone = "light" }: MiniProps) {
  const frame = "mini-documents";

  return (
    <Schematic
      id={frame}
      tone={tone}
      width={W}
      height={H}
      label="Documents are extracted, validated against the system of record, and posted automatically; anything that fails validation is routed to an exception queue."
    >
      <Sheets x={8} y={40} width={60} height={46} label="Invoices" tone={tone} />

      <Link
        frame={frame}
        tone={tone}
        points={[
          { x: 72, y: 62 },
          { x: 92, y: 62 },
        ]}
      />

      <Node
        x={93}
        y={36}
        width={84}
        height={52}
        label="Extract"
        detail="Fields · Lines"
        tone={tone}
        accent
      />

      <Link
        frame={frame}
        tone={tone}
        arrow={false}
        points={[
          { x: 177, y: 62 },
          { x: 194, y: 62 },
        ]}
      />
      <Gate cx={208} cy={62} size={13} label="Matched" tone={tone} />

      <Link
        frame={frame}
        tone={tone}
        accent
        radius={9}
        points={[
          { x: 221, y: 62 },
          { x: 236, y: 62 },
          { x: 236, y: 32 },
          { x: 250, y: 32 },
        ]}
      />
      <Node x={251} y={14} width={82} height={36} label="Posted" tone={tone} accent />

      <Link
        frame={frame}
        tone={tone}
        radius={9}
        points={[
          { x: 221, y: 62 },
          { x: 236, y: 62 },
          { x: 236, y: 100 },
          { x: 250, y: 100 },
        ]}
      />
      <Node x={251} y={82} width={82} height={36} label="Exception" tone={tone} />
      <Annotation x={8} y={128} tone={tone} text="No silent failures" />
    </Schematic>
  );
}

/* --- Data platform -------------------------------------------------------- */

export function DataPlatformMini({ tone = "light" }: MiniProps) {
  const frame = "mini-data";

  return (
    <Schematic
      id={frame}
      tone={tone}
      width={W}
      height={H}
      label="Source systems feed an ingestion stream into a modelled warehouse, with one governed semantic layer serving every report."
    >
      {[14, 56, 98].map((y, i) => (
        <Node
          key={y}
          x={8}
          y={y}
          width={74}
          height={32}
          label={["ERP", "CRM", "Files"][i]}
          tone={tone}
        />
      ))}

      <Bus x={96} y={122} width={140} label="Ingest" taps={[0.1, 0.5, 0.9]} tone={tone} />

      {[30, 72, 114].map((y) => (
        <Link
          key={y}
          frame={frame}
          tone={tone}
          arrow={false}
          radius={8}
          points={[
            { x: 82, y },
            { x: 104, y },
            { x: 104, y: 122 },
          ]}
        />
      ))}

      <Store
        x={108}
        y={34}
        width={104}
        height={56}
        label="Warehouse"
        detail="Modelled"
        tone={tone}
        accent
      />
      <Link
        frame={frame}
        tone={tone}
        accent
        points={[
          { x: 212, y: 62 },
          { x: 240, y: 62 },
        ]}
      />
      <Node
        x={241}
        y={36}
        width={92}
        height={52}
        label="Semantic"
        detail="One definition"
        tone={tone}
        accent
      />
    </Schematic>
  );
}

/* --- Offline-first field capture ------------------------------------------ */

export function FieldCaptureMini({ tone = "light" }: MiniProps) {
  const frame = "mini-field";

  return (
    <Schematic
      id={frame}
      tone={tone}
      width={W}
      height={H}
      label="Work is captured on a device that keeps functioning without a network, then reconciled on sync; conflicts are resolved by a defined rule rather than by overwriting."
    >
      <Node
        x={8}
        y={40}
        width={88}
        height={54}
        label="Device"
        kind="Offline"
        detail="Local queue"
        tone={tone}
        accent
      />

      <Link
        frame={frame}
        tone={tone}
        arrow={false}
        caption="On network"
        points={[
          { x: 96, y: 67 },
          { x: 122, y: 67 },
        ]}
      />
      <Gate cx={136} cy={67} size={13} label="Conflict" tone={tone} />

      <Link
        frame={frame}
        tone={tone}
        accent
        radius={9}
        points={[
          { x: 149, y: 67 },
          { x: 166, y: 67 },
          { x: 166, y: 40 },
          { x: 182, y: 40 },
        ]}
      />
      <Node x={183} y={22} width={78} height={36} label="Sync" tone={tone} accent />

      <Link
        frame={frame}
        tone={tone}
        radius={9}
        points={[
          { x: 149, y: 67 },
          { x: 166, y: 67 },
          { x: 166, y: 104 },
          { x: 182, y: 104 },
        ]}
      />
      <Node x={183} y={86} width={78} height={36} label="Resolve" tone={tone} />

      <Link
        frame={frame}
        tone={tone}
        accent
        points={[
          { x: 261, y: 40 },
          { x: 282, y: 40 },
        ]}
      />
      <Node x={283} y={22} width={50} height={36} label="ERP" tone={tone} />
    </Schematic>
  );
}

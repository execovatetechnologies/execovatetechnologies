import type { DiagramTone } from "@/components/diagrams/kit";
import {
  AiWorkflowMini,
  DataPlatformMini,
  DocumentIntelligenceMini,
  ErpCoreMini,
  FieldCaptureMini,
  PlatformDeliveryMini,
} from "@/components/diagrams/patterns";

/**
 * Resolves a reference pattern to its schematic. Keeping the mapping here rather
 * than in `data/solutions.ts` keeps the content layer free of components — the
 * data stays serialisable and the drawing stays a presentation concern.
 */
const DIAGRAMS: Record<string, (props: { tone?: DiagramTone }) => React.ReactElement> = {
  "erp-core": ErpCoreMini,
  "ai-in-workflow": AiWorkflowMini,
  "platform-delivery": PlatformDeliveryMini,
  "document-intelligence": DocumentIntelligenceMini,
  "data-platform": DataPlatformMini,
  "field-capture": FieldCaptureMini,
};

export function PatternDiagram({
  slug,
  tone = "light",
}: {
  slug: string;
  tone?: DiagramTone;
}) {
  const Diagram = DIAGRAMS[slug];
  return Diagram ? <Diagram tone={tone} /> : null;
}

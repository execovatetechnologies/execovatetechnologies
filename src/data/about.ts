import {
  ClipboardCheck,
  FileSignature,
  GaugeCircle,
  ShieldQuestion,
  type LucideIcon,
} from "lucide-react";

/* ==========================================================================
   How the firm is set up
   Written to describe the operating model, not a founding legend. Nothing here
   asserts a date, a headcount or a client that has not been supplied.
   ========================================================================== */

export const story = {
  /** Words wrapped in *asterisks* render as serif-italic accents. */
  headline: "One team that can read the *balance sheet* and the stack trace",
  paragraphs: [
    "Execovate exists because of a pattern both halves of our leadership kept meeting from opposite sides. The finance side saw programmes approved on a business case that the delivery team never read. The engineering side inherited requirements that had already lost the commercial reasoning behind them.",
    "So the firm is deliberately structured to remove that split. Business analysis and engineering are not separate departments here that meet at a handover meeting — they are the same engagement team, accountable to the same measure of success from discovery through to the third year of operation.",
    "We are based in Karachi and work with organisations internationally, across UK, Gulf and Asia-Pacific hours. Engagements are staffed by the people you meet during scoping, and we would rather decline work than resource it with names we cannot stand behind.",
  ],
} as const;

/* ==========================================================================
   Engagement governance — the mechanics that keep a programme honest.
   ========================================================================== */

export type Governance = {
  title: string;
  body: string;
  icon: LucideIcon;
};

export const governance: Governance[] = [
  {
    title: "Scope in writing, exclusions included",
    body: "Each phase states what it does not cover. Most disputed transformation budgets are lost at a boundary nobody documented.",
    icon: FileSignature,
  },
  {
    title: "A measured baseline before we change anything",
    body: "Cost, cycle time and error rates are recorded first, using definitions both sides agree. Otherwise the result can only be asserted.",
    icon: GaugeCircle,
  },
  {
    title: "Go/no-go criteria set before the window opens",
    body: "Cutover decisions are made against criteria agreed in advance, not against the mood in the room at two in the morning.",
    icon: ClipboardCheck,
  },
  {
    title: "A standing answer to \"what if this is wrong?\"",
    body: "Every release has a rehearsed rollback, and every phase can be stopped without stranding the business mid-migration.",
    icon: ShieldQuestion,
  },
];

/* ==========================================================================
   Credentials
   Two lists, published together on purpose: what has been verified, and what
   we are explicitly not claiming.
   TODO (client): move items from `notClaimed` to `held` only when the
   certification or partner status has actually been granted.
   ========================================================================== */

export const credentials = {
  held: [
    "ACCA-qualified business and finance leadership",
    "Seven-plus years of hands-on DevOps and cloud engineering",
    "SAP and Oracle implementation, integration and modernisation experience",
    "Production AI engineering with evaluation and escalation design",
    "Mobile and custom platform delivery, including offline-first field applications",
  ],
  notClaimed: [
    "Vendor partner or reseller status with SAP, Oracle or any cloud provider",
    "Named client references — none are published until a client approves attribution",
    "Numerical improvement claims without a baseline we measured ourselves",
    "Industry awards, analyst placements or certification counts",
  ],
} as const;

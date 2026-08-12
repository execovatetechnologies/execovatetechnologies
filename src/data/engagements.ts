import { ClipboardList, LifeBuoy, Route, Users, type LucideIcon } from "lucide-react";

export type Engagement = {
  slug: string;
  name: string;
  icon: LucideIcon;
  /** Shape of the commitment, not a price. */
  shape: string;
  summary: string;
  suitedTo: string;
  includes: string[];
};

/**
 * How work is actually structured. Deliberately free of pricing and of
 * invented delivery timescales — the numbers depend on the estate.
 *
 * TODO (client): add indicative durations and commercial terms once the
 * standard rate card is confirmed.
 */
export const engagements: Engagement[] = [
  {
    slug: "assessment",
    name: "Assessment",
    icon: ClipboardList,
    shape: "Fixed scope · fixed fee",
    summary:
      "A bounded piece of work that ends in a written position: what the current estate costs, what should change, in what order, and what we would leave alone.",
    suitedTo:
      "Organisations that suspect the problem but have competing internal explanations of it.",
    includes: [
      "Current-state process and system inventory",
      "Cost and cycle-time baseline",
      "Target architecture with build-versus-buy analysis",
      "Sequenced roadmap and success measures",
    ],
  },
  {
    slug: "programme",
    name: "Programme delivery",
    icon: Route,
    shape: "Phased · milestone-based",
    summary:
      "End-to-end delivery of an agreed change: configuration, engineering, integration, migration and cutover, in reversible increments against measures set at the start.",
    suitedTo:
      "ERP implementations, modernisation programmes and platform builds with a defined outcome.",
    includes: [
      "Phase scope agreed in writing, including exclusions",
      "Fortnightly demonstration to business stakeholders",
      "Rehearsed cutover with a tested rollback",
      "Documentation, runbooks and team enablement",
    ],
  },
  {
    slug: "embedded",
    name: "Embedded team",
    icon: Users,
    shape: "Rolling capacity",
    summary:
      "A named team working inside your delivery process for a sustained period, with our practice standards for testing, review and instrumentation applied to the work.",
    suitedTo:
      "Product roadmaps that need durable capacity rather than a one-off project.",
    includes: [
      "Named engineers with continuity across quarters",
      "Your backlog, our engineering standards",
      "Architecture review at each planning boundary",
      "Knowledge transfer as a standing deliverable",
    ],
  },
  {
    slug: "managed",
    name: "Managed service",
    icon: LifeBuoy,
    shape: "Ongoing · defined response",
    summary:
      "Operation of the systems we built or inherited: monitoring, response against agreed targets, scheduled improvement and service review with named ownership.",
    suitedTo:
      "Live platforms where availability matters more than the next feature.",
    includes: [
      "Support tiers with response and resolution targets",
      "Proactive monitoring and preventive maintenance",
      "Scheduled improvement releases, not escalation-driven ones",
      "Regular service review against the original baseline",
    ],
  },
];

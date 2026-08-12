import {
  Boxes,
  Building2,
  CircuitBoard,
  Coins,
  Database,
  FileStack,
  GitCompare,
  Lock,
  Ruler,
  Smartphone,
  Workflow,
  type LucideIcon,
} from "lucide-react";

/* ==========================================================================
   How technology gets chosen
   ========================================================================== */

export type SelectionCriterion = {
  title: string;
  body: string;
  icon: LucideIcon;
};

export const selectionCriteria: SelectionCriterion[] = [
  {
    title: "Cost of ownership over five years",
    body: "Licence, infrastructure, and the engineering time to keep it patched, monitored and staffed. The five-year figure regularly reverses a decision made on the first-year one.",
    icon: Coins,
  },
  {
    title: "Who has to operate it on a Tuesday",
    body: "A platform your team cannot run without us is a dependency, not a solution. Complexity has to be matched to the capacity that will inherit it.",
    icon: Building2,
  },
  {
    title: "Data residency and access control",
    body: "Where records may legally live, who can reach them, and what the audit evidence looks like — decided before a region is selected, not after.",
    icon: Lock,
  },
  {
    title: "Exit cost",
    body: "How much work it takes to leave. We favour standard interfaces and portable data formats precisely because we might not be the last team here.",
    icon: GitCompare,
  },
  {
    title: "Fit to the load it will actually see",
    body: "Sized to measured volumes with headroom, not to the largest number in the room. Over-provisioned architecture is a cost with no corresponding benefit.",
    icon: Ruler,
  },
];

/* ==========================================================================
   Reference architectures
   Patterns we implement, described generically. No client is identified and no
   pattern claims a result — the evidence for those lives in the case studies.
   ========================================================================== */

export type ReferencePattern = {
  slug: string;
  name: string;
  icon: LucideIcon;
  /** Three or four words naming what the pattern does — the card's accent line. */
  signal: string;
  /** The situation this pattern answers. */
  when: string;
  summary: string;
  components: { label: string; detail: string }[];
};

export const referencePatterns: ReferencePattern[] = [
  {
    slug: "erp-core",
    name: "ERP core with a governed integration layer",
    icon: Boxes,
    signal: "Contract, not coupling",
    when: "A system of record surrounded by satellite systems and manual bridges.",
    summary:
      "The ERP stays authoritative. Everything that needs its data goes through a versioned contract rather than a direct database read, so each satellite can change on its own schedule.",
    components: [
      {
        label: "System of record",
        detail: "SAP or Oracle, configured against an agreed process baseline",
      },
      {
        label: "Integration layer",
        detail: "Canonical model, versioned APIs and event streams with replay",
      },
      {
        label: "Master data governance",
        detail: "One owner per shared entity, with a defined change process",
      },
      {
        label: "Observability",
        detail: "Per-interface monitoring, alerting and error queues",
      },
    ],
  },
  {
    slug: "ai-in-workflow",
    name: "AI inside an existing workflow",
    icon: CircuitBoard,
    signal: "Bounded, with a human path",
    when: "High-volume, judgement-light work that consumes skilled people.",
    summary:
      "Capability is placed inside the screen people already use, bounded to a defined task, with retrieval over governed content and a review queue for anything below the confidence threshold.",
    components: [
      {
        label: "Task boundary",
        detail: "Explicit tools, permissions and escalation rules per task",
      },
      {
        label: "Retrieval",
        detail: "Approved internal sources with access aligned to existing roles",
      },
      {
        label: "Human path",
        detail: "Confidence thresholds routing to review, not to silent failure",
      },
      {
        label: "Evaluation",
        detail: "Regression sets and tracing running in continuous integration",
      },
    ],
  },
  {
    slug: "platform-delivery",
    name: "Custom platform with routine release",
    icon: Workflow,
    signal: "Release as a non-event",
    when: "A product or internal platform where change velocity is the constraint.",
    summary:
      "Multi-tenant application boundaries decided at design time, deployed by a pipeline that makes a release an ordinary event rather than a scheduled risk.",
    components: [
      {
        label: "Application",
        detail: "Typed contracts, tenancy and entitlement modelled up front",
      },
      {
        label: "Data",
        detail: "Storage matched to access pattern, migrations as code",
      },
      {
        label: "Delivery",
        detail: "Infrastructure as code, progressive delivery, instant rollback",
      },
      {
        label: "Operations",
        detail: "Service objectives agreed with the business, runbook per alert",
      },
    ],
  },
  {
    slug: "document-intelligence",
    name: "Document intake with an exception queue",
    icon: FileStack,
    signal: "Post the clean, queue the rest",
    when: "Paper or PDF arriving faster than people can key it in.",
    summary:
      "Extraction runs first, then the result is matched against the system of record. What reconciles posts automatically; what does not goes to a named queue with the reason attached, rather than failing quietly.",
    components: [
      {
        label: "Extraction",
        detail: "Header and line-level fields, with confidence per field",
      },
      {
        label: "Validation",
        detail: "Matched against purchase orders, receipts and master data",
      },
      {
        label: "Exception path",
        detail: "Queued with the failed rule stated, owned and time-boxed",
      },
      {
        label: "Posting",
        detail: "Written back through the same interfaces a person would use",
      },
    ],
  },
  {
    slug: "data-platform",
    name: "One modelled warehouse, one set of definitions",
    icon: Database,
    signal: "Single definition per metric",
    when: "Two reports answer the same question with different numbers.",
    summary:
      "Sources land unchanged, modelling happens in one place, and every report reads from a governed semantic layer. The argument about which figure is right becomes a change request instead of a meeting.",
    components: [
      {
        label: "Ingestion",
        detail: "Scheduled and event-driven loads, replayable from source",
      },
      {
        label: "Modelling",
        detail: "Conformed dimensions, tested transformations, versioned",
      },
      {
        label: "Semantic layer",
        detail: "One definition per measure, owned by the business",
      },
      {
        label: "Access",
        detail: "Row-level rules aligned to the roles already in place",
      },
    ],
  },
  {
    slug: "field-capture",
    name: "Offline-first capture in the field",
    icon: Smartphone,
    signal: "Works without a network",
    when: "Work recorded on paper because the site has no reliable signal.",
    summary:
      "The device holds the record and keeps working regardless of connectivity. Reconciliation on sync follows a stated rule, so two people editing the same job produces a resolution rather than a silent overwrite.",
    components: [
      {
        label: "Local store",
        detail: "Full function offline, with a durable outbound queue",
      },
      {
        label: "Sync",
        detail: "Incremental, resumable, safe to retry",
      },
      {
        label: "Conflict rule",
        detail: "Decided per entity at design time, never last-write-wins",
      },
      {
        label: "Back office",
        detail: "Posted into the system of record through one interface",
      },
    ],
  },
];

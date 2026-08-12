import {
  Boxes,
  BrainCircuit,
  Cloud,
  GitBranch,
  LifeBuoy,
  Scale,
  ShieldCheck,
  Smartphone,
  Layers,
  Route,
  type LucideIcon,
} from "lucide-react";

/* ==========================================================================
   Positioning
   ========================================================================== */

export const positioning = {
  /** Words wrapped in *asterisks* render as serif-italic accents. */
  problem:
    "Most transformation programmes are not lost to bad technology. They are lost *in the handover* — between the people who understood the business case and the people who had to build the thing.",
  detail: [
    "A strategy deck describes an outcome but not a system. An engineering team builds a system but inherits assumptions nobody wrote down. Somewhere between the two, scope drifts, the original measure of success is quietly abandoned, and the programme is judged on delivery instead of result.",
    "Execovate exists to remove that handover. The same team that examines your close cycle, your margin leakage and your commercial case is the team that configures the ERP, writes the integration and runs the pipeline that deploys it.",
  ],
  belief:
    "Technology decisions are commercial decisions. They should be made by people who can read a balance sheet and a stack trace.",
} as const;

/* ==========================================================================
   The Strategy → Support chain
   ========================================================================== */

export type ChainLink = {
  label: string;
  description: string;
  icon: LucideIcon;
};

/** The end-to-end scope, used in the hero visual and the About page. */
export const deliveryChain: ChainLink[] = [
  {
    label: "Strategy",
    description: "The commercial case, the measure of success, the sequence.",
    icon: Scale,
  },
  {
    label: "Systems",
    description: "SAP, Oracle and the estate that reconciles to them.",
    icon: Boxes,
  },
  {
    label: "Software",
    description: "Custom platforms, web and mobile applications, APIs.",
    icon: Layers,
  },
  {
    label: "Automation",
    description: "AI and process automation applied where judgement repeats.",
    icon: BrainCircuit,
  },
  {
    label: "Infrastructure",
    description: "Cloud, containers and pipelines that make release routine.",
    icon: Cloud,
  },
  {
    label: "Support",
    description: "Measured operation against the outcome we agreed.",
    icon: LifeBuoy,
  },
];

/* ==========================================================================
   Why Execovate
   ========================================================================== */

export type Differentiator = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export const differentiators: Differentiator[] = [
  {
    title: "Business and technology in one team",
    description:
      "Our leadership holds an ACCA qualification alongside enterprise engineering experience. The commercial conversation and the architecture conversation happen with the same people, in the same room.",
    icon: Scale,
  },
  {
    title: "Enterprise engineering discipline",
    description:
      "SAP and Oracle work carries obligations that a web project does not: data lineage, segregation of duties, statutory reporting, auditability. We build to those constraints from the first sprint.",
    icon: Boxes,
  },
  {
    title: "Full lifecycle delivery",
    description:
      "Assessment, architecture, build, integration, migration, cutover and operation. No handover to a third party at the point where the risk actually concentrates.",
    icon: Route,
  },
  {
    title: "Architecture built to scale",
    description:
      "Tenancy, partitioning and horizontal scaling are decided at design time. Retrofitting them into a running platform costs several times more than designing for them.",
    icon: Layers,
  },
  {
    title: "Security and reliability by default",
    description:
      "Least-privilege access, secrets held outside source control, tested restores, and service objectives agreed with the business rather than assumed by IT.",
    icon: ShieldCheck,
  },
  {
    title: "Support that outlasts go-live",
    description:
      "Named ownership, agreed response targets and a scheduled improvement cadence, because transformation value shows up in the year after launch.",
    icon: LifeBuoy,
  },
];

/* ==========================================================================
   Capability profile
   Only credentials that have been supplied. No invented certifications,
   partner statuses, client counts or awards.
   ========================================================================== */

export type Capability = {
  label: string;
  detail: string;
  icon: LucideIcon;
  /** Numeric claims are limited to what has been verified. */
  metric?: { value: number; suffix?: string };
};

export const capabilities: Capability[] = [
  {
    label: "DevOps engineering",
    detail:
      "Seven-plus years building and operating deployment pipelines, container platforms and cloud infrastructure in production.",
    icon: GitBranch,
    metric: { value: 7, suffix: "+ yrs" },
  },
  {
    label: "Business & finance",
    detail:
      "ACCA-qualified leadership, so process design starts from the ledger and the control environment rather than the interface.",
    icon: Scale,
  },
  {
    label: "Enterprise platforms",
    detail:
      "SAP and Oracle consulting, implementation, integration and modernisation across finance and operations.",
    icon: Boxes,
  },
  {
    label: "AI engineering",
    detail:
      "Production AI with evaluation harnesses, retrieval over governed content and human escalation paths.",
    icon: BrainCircuit,
  },
  {
    label: "Mobile development",
    detail:
      "Offline-capable field applications for environments where connectivity cannot be assumed.",
    icon: Smartphone,
  },
  {
    label: "Delivery disciplines",
    detail:
      "Five practice areas under one engagement: enterprise platforms, AI and automation, software engineering, cloud and DevOps, and ongoing support.",
    icon: Layers,
    metric: { value: 5 },
  },
];

/* ==========================================================================
   Leadership
   TODO (client): supply names, photographs and full biographies. Roles and
   credentials below reflect only what has been confirmed.
   ========================================================================== */

export type Leader = {
  role: string;
  credentials: string[];
  focus: string;
  /** Set until the real profile is supplied. */
  placeholder: boolean;
};

export const leadership: Leader[] = [
  {
    role: "Business & Transformation Lead",
    credentials: ["ACCA", "Finance & controls", "ERP process design"],
    focus:
      "Owns the commercial case, the process baseline and the control environment. Translates the operating problem into a system specification.",
    placeholder: true,
  },
  {
    role: "Engineering & DevOps Lead",
    credentials: ["7+ years DevOps", "Cloud architecture", "Kubernetes & CI/CD"],
    focus:
      "Owns architecture, delivery pipelines and production reliability. Accountable for the platform still behaving in year three.",
    placeholder: true,
  },
  {
    role: "AI & Applications Lead",
    credentials: ["AI engineering", "Mobile development", "Custom SaaS"],
    focus:
      "Owns applied AI, custom platform engineering and mobile delivery, including evaluation and escalation design.",
    placeholder: true,
  },
];

/* ==========================================================================
   Operating principles
   ========================================================================== */

export const principles = [
  {
    title: "We will tell you not to build it",
    body: "If a supported package or a process change solves the problem, that is the recommendation — even when custom development is the larger engagement.",
  },
  {
    title: "Scope is agreed in writing, including exclusions",
    body: "Every phase states what it does not cover. Ambiguity at the boundary is where transformation budgets are lost.",
  },
  {
    title: "Success is measured against the original baseline",
    body: "We record the cost and cycle time before we change anything, so the result can be evaluated rather than asserted.",
  },
  {
    title: "Nothing goes live without a rollback",
    body: "A cutover plan that has not been rehearsed and cannot be reversed is not a plan.",
  },
  {
    title: "We hand over the knowledge, not just the system",
    body: "Documentation, runbooks and team enablement are deliverables. You should not need us in order to operate.",
  },
] as const;

import {
  Blocks,
  Bot,
  BrainCircuit,
  Boxes,
  Cloud,
  Compass,
  Container,
  Database,
  Gauge,
  GitBranch,
  Headphones,
  Layers,
  LineChart,
  Mic,
  Palette,
  Puzzle,
  RefreshCw,
  ScanText,
  Server,
  Smartphone,
  Sparkles,
  Waypoints,
  Webhook,
  Workflow,
  type LucideIcon,
} from "lucide-react";

export type Service = {
  slug: string;
  name: string;
  /** One line, used in the mega menu. */
  tagline: string;
  icon: LucideIcon;
  /** The business problem this removes. */
  solves: string;
  /** Why it matters commercially. */
  matters: string;
  /** Concrete deliverables. */
  deliver: string[];
};

export type ServiceGroup = {
  slug: string;
  name: string;
  eyebrow: string;
  headline: string;
  description: string;
  icon: LucideIcon;
  /** Flagship groups receive heavier visual treatment across the site. */
  flagship?: boolean;
  services: Service[];
};

export const serviceGroups: ServiceGroup[] = [
  {
    slug: "enterprise-platforms",
    name: "Enterprise Platforms",
    eyebrow: "SAP · Oracle · ERP",
    headline: "The system of record, rebuilt around how you actually operate",
    description:
      "ERP programmes rarely fail on technology. They fail when the configuration reflects an org chart nobody follows, or when finance and operations were never in the same room. We start with the process, then shape the platform around it.",
    icon: Boxes,
    flagship: true,
    services: [
      {
        slug: "sap",
        name: "SAP Consulting & Implementation",
        tagline: "Scope, configure and land SAP against a real process baseline",
        icon: Layers,
        solves:
          "Implementations that stall between blueprint and go-live because the target process was never agreed in commercial terms.",
        matters:
          "An ERP that mirrors your real close, procurement and production cycles removes reconciliation work permanently, rather than moving it to a different screen.",
        deliver: [
          "Process discovery and fit-gap analysis led by finance-literate consultants",
          "Module configuration across finance, controlling, procurement and logistics",
          "Data migration design, cleansing rules and cutover rehearsal",
          "User acceptance testing, training material and hypercare",
        ],
      },
      {
        slug: "oracle",
        name: "Oracle Consulting & Implementation",
        tagline: "Oracle ERP, database and application delivery end to end",
        icon: Database,
        solves:
          "Oracle estates that have drifted into heavy customisation, making every upgrade a project in its own right.",
        matters:
          "Bringing customisation back to supported extension patterns turns upgrades into routine maintenance and reduces the cost of every future change.",
        deliver: [
          "Oracle ERP and database implementation, upgrade and tuning",
          "Customisation review with a path back to supported extensions",
          "Reporting and financial consolidation design",
          "Performance, backup and high-availability configuration",
        ],
      },
      {
        slug: "erp-integration",
        name: "ERP Integration",
        tagline: "Make the ERP the centre of the estate, not an island",
        icon: Puzzle,
        solves:
          "Spreadsheets and manual re-entry quietly bridging the ERP to CRM, warehouse, payroll and banking.",
        matters:
          "Every manual bridge is a daily cost and an audit risk. Removing them is usually the fastest measurable return in a transformation programme.",
        deliver: [
          "Integration architecture and canonical data model",
          "Middleware, API and event-driven interface build",
          "Master data governance and reconciliation controls",
          "Monitoring, alerting and error-replay for every interface",
        ],
      },
      {
        slug: "system-modernization",
        name: "System Modernization",
        tagline: "Retire legacy without stopping the business",
        icon: RefreshCw,
        solves:
          "Business-critical systems nobody wants to touch, running on unsupported platforms with the original authors long gone.",
        matters:
          "Incremental modernisation removes the risk concentration without the all-or-nothing rewrite that most legacy replacements turn into.",
        deliver: [
          "Estate assessment, dependency mapping and risk register",
          "Phased modernisation roadmap with reversible steps",
          "Strangler-pattern rebuild alongside the running system",
          "Parallel-run validation and controlled decommissioning",
        ],
      },
    ],
  },
  {
    slug: "ai-automation",
    name: "AI & Automation",
    eyebrow: "Applied, governed, in production",
    headline: "AI that holds up under audit, not just under demo conditions",
    description:
      "Most AI pilots never reach production because nobody defined the failure path. We build AI into existing workflows with clear boundaries, human escalation and a full record of what the system did and why.",
    icon: BrainCircuit,
    services: [
      {
        slug: "ai-agents",
        name: "AI Agents",
        tagline: "Task-scoped agents that operate inside your systems",
        icon: Bot,
        solves:
          "High-volume, judgement-light work that consumes skilled people: triage, lookup, routing, first-line response.",
        matters:
          "A narrowly scoped agent with defined tools and escalation rules is deployable and measurable. An open-ended assistant is neither.",
        deliver: [
          "Task decomposition and explicit tool and permission boundaries",
          "Retrieval over your own governed content, not the open web",
          "Human-in-the-loop escalation and override paths",
          "Evaluation harness, tracing and regression suite before release",
        ],
      },
      {
        slug: "process-automation",
        name: "Business Process Automation",
        tagline: "Remove the handoffs, not just the keystrokes",
        icon: Workflow,
        solves:
          "Processes that look automated on a diagram but depend on someone forwarding an email at the right moment.",
        matters:
          "Automating a badly drawn process makes it faster and no better. We redraw first, then automate what survives.",
        deliver: [
          "Process mapping with cycle-time and rework measurement",
          "Orchestration across ERP, CRM and internal tooling",
          "Exception handling designed as a first-class path",
          "Operational dashboards for throughput and failure rates",
        ],
      },
      {
        slug: "voice-ai",
        name: "Voice AI",
        tagline: "Conversational front doors that route accurately",
        icon: Mic,
        solves:
          "Inbound call volume that ties up staff on requests a system could resolve, and callers who wait to be told the wrong thing.",
        matters:
          "Accurate routing and resolution at first contact protects the customer relationship while reducing cost per interaction.",
        deliver: [
          "Intent design grounded in real call transcripts",
          "Telephony integration with clean handover to a person",
          "Live transcription, disposition logging and quality review",
          "Latency, containment and accuracy monitoring",
        ],
      },
      {
        slug: "document-intelligence",
        name: "Document Intelligence",
        tagline: "Turn unstructured paperwork into structured records",
        icon: ScanText,
        solves:
          "Invoices, contracts, purchase orders and compliance documents that are read by people and typed into systems.",
        matters:
          "Extraction with confidence scoring and review queues converts a recurring labour cost into a controlled, auditable pipeline.",
        deliver: [
          "Classification and extraction tuned to your document set",
          "Confidence thresholds with routed human review",
          "Validation against ERP master data before posting",
          "Full audit trail from source file to posted transaction",
        ],
      },
      {
        slug: "intelligent-integrations",
        name: "Intelligent Integrations",
        tagline: "AI embedded in the systems people already use",
        icon: Waypoints,
        solves:
          "Capability stranded in a separate tool that staff have to remember to open.",
        matters:
          "Adoption follows placement. Intelligence delivered inside the existing screen gets used; a separate portal does not.",
        deliver: [
          "In-context assistance inside ERP and line-of-business apps",
          "Retrieval over approved internal knowledge sources",
          "Access control aligned to existing role permissions",
          "Usage analytics tied to the outcome being improved",
        ],
      },
    ],
  },
  {
    slug: "software-engineering",
    name: "Software Engineering",
    eyebrow: "Custom platforms",
    headline: "Software built to be maintained by whoever comes next",
    description:
      "We write software the way it has to be operated: documented, tested, instrumented and structured so a new engineer is productive in days. Where a package solves the problem, we will say so.",
    icon: Blocks,
    services: [
      {
        slug: "custom-saas",
        name: "Custom SaaS Platforms",
        tagline: "Multi-tenant products engineered for scale from the start",
        icon: Server,
        solves:
          "Products that work for the first ten customers and then need rebuilding for the hundredth.",
        matters:
          "Tenancy, billing and permissions are architectural decisions. Retrofitting them costs several times what designing them costs.",
        deliver: [
          "Multi-tenant data isolation and permission modelling",
          "Subscription, entitlement and usage metering design",
          "Horizontal scaling and background job architecture",
          "Release engineering with migration and rollback paths",
        ],
      },
      {
        slug: "web-development",
        name: "Web Application Development",
        tagline: "Fast, accessible, measurable web platforms",
        icon: Palette,
        solves:
          "Internal tools that staff avoid and customer portals that lose people before they finish the task.",
        matters:
          "Interface quality is throughput. Fewer steps, clearer state and faster response translate directly into completed work.",
        deliver: [
          "Interface architecture and reusable design system",
          "Performance budgets enforced in the build pipeline",
          "WCAG-aligned accessibility and keyboard operation",
          "Analytics instrumentation against defined task success",
        ],
      },
      {
        slug: "mobile-development",
        name: "Mobile Application Development",
        tagline: "Field-ready iOS and Android applications",
        icon: Smartphone,
        solves:
          "Work happening away from a desk — in warehouses, on sites, in vehicles — recorded on paper and entered later.",
        matters:
          "Capturing data where the work happens removes a whole reconciliation step and makes operational reporting current instead of retrospective.",
        deliver: [
          "Cross-platform delivery with Flutter or React Native",
          "Offline-first sync and conflict resolution",
          "Device integration: camera, scanning, location, signature",
          "Store release management and staged rollout",
        ],
      },
      {
        slug: "api-development",
        name: "API & Integration Engineering",
        tagline: "Contracts that let systems evolve independently",
        icon: Webhook,
        solves:
          "Point-to-point connections that make every system change a coordinated release across four teams.",
        matters:
          "Versioned contracts and event-driven boundaries let each system change on its own schedule without breaking the others.",
        deliver: [
          "API design, versioning strategy and published contracts",
          "Event streaming and message-based integration",
          "Authentication, rate limiting and tenant isolation",
          "Contract testing in continuous integration",
        ],
      },
    ],
  },
  {
    slug: "cloud-devops",
    name: "Cloud & DevOps",
    eyebrow: "7+ years of hands-on engineering",
    headline: "Infrastructure that is boring on purpose",
    description:
      "Good infrastructure is unremarkable: deployments are routine, capacity is understood, and incidents have a runbook. Our DevOps practice is led by an engineer with seven years building exactly that.",
    icon: Cloud,
    services: [
      {
        slug: "devops",
        name: "DevOps Engineering",
        tagline: "Make releasing safe, repeatable and unremarkable",
        icon: GitBranch,
        solves:
          "Deployments scheduled for weekends because nobody trusts them during business hours.",
        matters:
          "When releasing is safe, teams release small changes often — which is the single largest reduction in delivery risk available.",
        deliver: [
          "Infrastructure as code with reviewed, reproducible environments",
          "Automated testing and quality gates in the pipeline",
          "Progressive delivery, feature flags and instant rollback",
          "Runbooks, on-call structure and incident review practice",
        ],
      },
      {
        slug: "cloud-infrastructure",
        name: "Cloud Infrastructure",
        tagline: "AWS, Azure and GCP architecture with cost control",
        icon: Cloud,
        solves:
          "Cloud bills that grow faster than usage, and environments nobody can fully account for.",
        matters:
          "Architecture and cost are the same conversation. Right-sizing, lifecycle policies and clear ownership keep spend proportional to value.",
        deliver: [
          "Landing zone, network and identity architecture",
          "Cost visibility, tagging discipline and right-sizing",
          "Backup, disaster recovery and tested restore procedures",
          "Security baselines and continuous configuration audit",
        ],
      },
      {
        slug: "ci-cd",
        name: "CI/CD Pipelines",
        tagline: "From commit to production without manual steps",
        icon: Gauge,
        solves:
          "Release processes documented in a wiki page and executed slightly differently every time.",
        matters:
          "A pipeline is executable process documentation. It cannot drift, and it cannot be skipped under deadline pressure.",
        deliver: [
          "Build, test and deployment pipeline design",
          "Artefact versioning, promotion and provenance",
          "Secrets management and environment separation",
          "Deployment metrics: lead time, frequency, failure rate",
        ],
      },
      {
        slug: "containers-kubernetes",
        name: "Containers & Kubernetes",
        tagline: "Orchestration sized to the problem, not the trend",
        icon: Container,
        solves:
          "Kubernetes adopted for its reputation, then operated by a team with no capacity to run it.",
        matters:
          "Orchestration earns its complexity above a certain scale and not below it. We are direct about where that line sits for you.",
        deliver: [
          "Containerisation and image supply-chain hardening",
          "Cluster architecture, autoscaling and resource governance",
          "Service mesh and ingress design where warranted",
          "Platform documentation and team handover",
        ],
      },
      {
        slug: "observability",
        name: "Observability & Reliability",
        tagline: "Know it broke before your customers tell you",
        icon: LineChart,
        solves:
          "Incidents discovered through customer complaints and diagnosed by guesswork.",
        matters:
          "Instrumentation converts outages from open-ended investigations into bounded, repeatable responses.",
        deliver: [
          "Metrics, logging and distributed tracing implementation",
          "Service level objectives agreed with the business",
          "Alerting tuned to remove noise and false pages",
          "Capacity planning and load testing",
        ],
      },
    ],
  },
  {
    slug: "experience-support",
    name: "Experience & Support",
    eyebrow: "Beyond go-live",
    headline: "The part most partners leave out",
    description:
      "Transformation value accrues after go-live, which is exactly when most engagements end. We stay: measuring adoption, resolving what surfaces in real use, and improving the system on a schedule.",
    icon: Headphones,
    services: [
      {
        slug: "product-design",
        name: "Product & Experience Design",
        tagline: "Design that reduces steps, not just adds polish",
        icon: Compass,
        solves:
          "Systems that are technically correct and still slow to use, so staff build shadow processes around them.",
        matters:
          "Every removed step compounds across thousands of daily transactions. Design is an operational lever, not decoration.",
        deliver: [
          "Task analysis and current-state journey mapping",
          "Interaction design and prototype validation with real users",
          "Design system and accessibility standards",
          "Post-launch usability measurement",
        ],
      },
      {
        slug: "data-analytics",
        name: "Data & Analytics",
        tagline: "One number, agreed, everywhere",
        icon: Database,
        solves:
          "Departments arriving at meetings with different figures for the same metric.",
        matters:
          "A governed definition layer ends the reconciliation argument and makes reporting a decision tool rather than a monthly exercise.",
        deliver: [
          "Warehouse and modelling layer design",
          "Governed metric definitions with clear ownership",
          "Operational and executive reporting",
          "Data quality monitoring and lineage",
        ],
      },
      {
        slug: "managed-support",
        name: "Managed Support",
        tagline: "Defined response, real ownership",
        icon: Headphones,
        solves:
          "Support arrangements where every issue starts with establishing whose problem it is.",
        matters:
          "Named ownership and agreed response targets turn support from an escalation exercise into a service.",
        deliver: [
          "Support tiers with agreed response and resolution targets",
          "Proactive monitoring and preventive maintenance",
          "Change management and release calendar",
          "Regular service review with the business",
        ],
      },
      {
        slug: "technology-advisory",
        name: "Technology Advisory",
        tagline: "Independent counsel before you commit budget",
        icon: Sparkles,
        solves:
          "Platform decisions made from vendor material, with cost of ownership discovered afterwards.",
        matters:
          "The most valuable advice in a transformation is often which projects not to fund. We are willing to give it.",
        deliver: [
          "Architecture and estate review with a written position",
          "Build-versus-buy analysis and total cost modelling",
          "Vendor evaluation and selection support",
          "Transformation roadmap and investment sequencing",
        ],
      },
    ],
  },
];

export const allServices = serviceGroups.flatMap((group) =>
  group.services.map((service) => ({ ...service, group })),
);

export function findServiceGroup(slug: string) {
  return serviceGroups.find((group) => group.slug === slug);
}

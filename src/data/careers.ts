export type Role = {
  slug: string;
  title: string;
  discipline: "Enterprise Platforms" | "Engineering" | "AI & Data" | "Delivery";
  location: string;
  arrangement: "On-site" | "Hybrid" | "Remote";
  experience: string;
  summary: string;
  responsibilities: string[];
  requirements: string[];
};

/**
 * TODO (client): confirm which of these are actively hiring, and add
 * compensation bands and start dates before publishing.
 */
export const openRoles: Role[] = [
  {
    slug: "sap-functional-consultant",
    title: "SAP Functional Consultant — Finance",
    discipline: "Enterprise Platforms",
    location: "Karachi, Pakistan",
    arrangement: "Hybrid",
    experience: "4+ years",
    summary:
      "Own the finance process design on ERP engagements: run discovery with client finance teams, agree the target process in commercial terms, and configure against it.",
    responsibilities: [
      "Lead fit-gap analysis across finance, controlling and procurement",
      "Configure and document modules against an agreed process baseline",
      "Design data migration rules and validate against source records",
      "Run user acceptance testing and train client teams through hypercare",
    ],
    requirements: [
      "Hands-on SAP configuration experience in finance or controlling",
      "Able to hold a process conversation with a finance director without an interpreter",
      "Experience of at least one full implementation through to go-live",
      "Accounting qualification or equivalent practical grounding is an advantage",
    ],
  },
  {
    slug: "senior-devops-engineer",
    title: "Senior DevOps Engineer",
    discipline: "Engineering",
    location: "Karachi, Pakistan",
    arrangement: "Hybrid",
    experience: "5+ years",
    summary:
      "Build and operate the delivery machinery: infrastructure as code, pipelines that nobody has to think about, and production systems that page rarely and usefully.",
    responsibilities: [
      "Design and maintain infrastructure as code across cloud providers",
      "Build pipelines with automated quality gates and progressive delivery",
      "Implement metrics, tracing and service objectives with the business",
      "Lead incident response and run blameless reviews afterwards",
    ],
    requirements: [
      "Production experience with containers, orchestration and at least one major cloud",
      "Fluent with Terraform or equivalent, and a CI system you have run at scale",
      "Comfortable arguing against unnecessary complexity",
      "Willing to write the runbook as well as the automation",
    ],
  },
  {
    slug: "ai-engineer",
    title: "AI Engineer",
    discipline: "AI & Data",
    location: "Karachi, Pakistan",
    arrangement: "Hybrid",
    experience: "3+ years",
    summary:
      "Take AI capability from prototype to production: scoped tasks, retrieval over governed content, evaluation harnesses and honest escalation paths.",
    responsibilities: [
      "Decompose business tasks into evaluable, tool-bounded agent behaviour",
      "Build retrieval pipelines over client-governed content",
      "Create and maintain evaluation sets that run in continuous integration",
      "Instrument tracing, cost and quality monitoring for live systems",
    ],
    requirements: [
      "Shipped an LLM-backed feature into production, with the evaluation to prove it",
      "Strong Python, and comfort with API and data engineering",
      "Clear thinking about failure modes, confidence and human escalation",
      "Scepticism about benchmark numbers that do not reflect the client's data",
    ],
  },
  {
    slug: "senior-full-stack-engineer",
    title: "Senior Full-Stack Engineer",
    discipline: "Engineering",
    location: "Karachi, Pakistan",
    arrangement: "Hybrid",
    experience: "4+ years",
    summary:
      "Build custom platforms and integrations that hold up in year three — typed contracts, real tests, instrumentation and documentation as part of the work.",
    responsibilities: [
      "Design and build multi-tenant platform features end to end",
      "Implement integrations against ERP and third-party systems",
      "Own performance, accessibility and reliability for what you ship",
      "Review code with an eye to whoever maintains it next",
    ],
    requirements: [
      "Strong TypeScript across React and Node, or equivalent depth elsewhere",
      "Relational data modelling and migration experience",
      "Habitual testing, not aspirational testing",
      "Able to explain a technical trade-off to a non-technical stakeholder",
    ],
  },
];

export const hiringPrinciples = [
  {
    title: "We hire for judgement",
    body: "Tooling is learnable in weeks. Knowing which problem is worth solving, and being willing to say a project should not proceed, is not.",
  },
  {
    title: "You will talk to clients",
    body: "Engineers here sit in discovery sessions and go-live rooms. If you would rather receive fully specified tickets, this is not the right fit.",
  },
  {
    title: "Depth over breadth of logos",
    body: "We would rather you have taken two systems into production and operated them than touched twelve in passing.",
  },
  {
    title: "Documentation is part of shipping",
    body: "Work is not finished when it functions. It is finished when the next person can operate and change it without you.",
  },
] as const;

export const benefits = [
  "Direct client exposure from your first engagement",
  "Enterprise-scale problems rather than disposable projects",
  "Budgeted certification and training time",
  "Hybrid working with genuine flexibility",
  "Small teams with real ownership and no layer of proxies",
] as const;

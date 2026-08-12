import {
  BrainCircuit,
  Boxes,
  Cloud,
  Database,
  GitBranch,
  Monitor,
  Server,
  Smartphone,
  type LucideIcon,
} from "lucide-react";

export type TechCategory = {
  slug: string;
  name: string;
  icon: LucideIcon;
  /** Why this layer exists in the stack. */
  rationale: string;
  items: string[];
};

/**
 * The stack, grouped by the job each layer does. Presented as an architecture
 * rather than a logo wall — the grouping is the message.
 */
export const techCategories: TechCategory[] = [
  {
    slug: "erp",
    name: "Enterprise Platforms",
    icon: Boxes,
    rationale:
      "The system of record. Everything else in the estate reconciles to this layer, so it is chosen and configured first.",
    items: ["SAP", "Oracle ERP", "Oracle Database"],
  },
  {
    slug: "ai",
    name: "AI & Language Models",
    icon: BrainCircuit,
    rationale:
      "Applied where judgement is repetitive and rules are hard to express. Always with evaluation and a human escalation path.",
    items: ["OpenAI", "Anthropic", "Retrieval-augmented generation", "Vector search"],
  },
  {
    slug: "cloud",
    name: "Cloud",
    icon: Cloud,
    rationale:
      "Chosen per workload against real cost, latency and data-residency constraints rather than a standing preference.",
    items: ["AWS", "Microsoft Azure", "Google Cloud"],
  },
  {
    slug: "devops",
    name: "DevOps & Platform",
    icon: GitBranch,
    rationale:
      "The delivery machinery. This is where release risk is either removed or quietly accumulated.",
    items: ["Docker", "Kubernetes", "Terraform", "GitHub Actions", "GitLab CI"],
  },
  {
    slug: "frontend",
    name: "Frontend",
    icon: Monitor,
    rationale:
      "Interface quality is throughput. Server-rendered by default, measured against performance budgets.",
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    slug: "backend",
    name: "Backend",
    icon: Server,
    rationale:
      "Typed contracts, explicit boundaries and background processing designed for the load it will actually see.",
    items: ["Node.js", "Python", "FastAPI", "REST & GraphQL", "Event streaming"],
  },
  {
    slug: "mobile",
    name: "Mobile",
    icon: Smartphone,
    rationale:
      "Cross-platform where the product allows it, native where device capability or performance demands it.",
    items: ["Flutter", "React Native"],
  },
  {
    slug: "data",
    name: "Data",
    icon: Database,
    rationale:
      "Storage matched to access pattern, with migrations and backups treated as part of the application, not an afterthought.",
    items: ["PostgreSQL", "MongoDB", "Redis", "Warehouse modelling"],
  },
];

/** Flat list for the marquee — ordered so adjacent names read well together. */
export const ecosystemMarquee = [
  "SAP",
  "Oracle",
  "AWS",
  "Azure",
  "Google Cloud",
  "Kubernetes",
  "Docker",
  "Terraform",
  "PostgreSQL",
  "MongoDB",
  "Redis",
  "Next.js",
  "React",
  "TypeScript",
  "Node.js",
  "Python",
  "FastAPI",
  "Flutter",
  "React Native",
  "OpenAI",
] as const;

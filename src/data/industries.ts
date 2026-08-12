import {
  Building2,
  Factory,
  GraduationCap,
  HardHat,
  HeartPulse,
  Globe,
  Landmark,
  Scale,
  ShoppingBag,
  Truck,
  type LucideIcon,
} from "lucide-react";
import { images } from "@/data/images";

export type Industry = {
  slug: string;
  name: string;
  icon: LucideIcon;
  image: string;
  /** Short positioning line for cards and menus. */
  tagline: string;
  /** The operational reality we are responding to. */
  context: string;
  /** Where transformation typically pays back first. */
  opportunities: { title: string; description: string }[];
  /** Systems and capabilities most often involved. */
  focus: string[];
};

export const industries: Industry[] = [
  {
    slug: "manufacturing",
    name: "Manufacturing",
    icon: Factory,
    image: images.manufacturing,
    tagline: "Connect the plant floor to the ledger",
    context:
      "Production data lives in machines and clipboards, finance data lives in the ERP, and the two are reconciled monthly by people who deserve better work. Costing is retrospective, so problems are priced after they have already been paid for.",
    opportunities: [
      {
        title: "Real-time production costing",
        description:
          "Feed machine and labour data into the ERP as it happens, so margin per run is known during the run rather than after month-end.",
      },
      {
        title: "Planning that reflects capacity",
        description:
          "Replace spreadsheet scheduling with constraint-aware planning tied to live inventory and maintenance windows.",
      },
      {
        title: "Quality traceability",
        description:
          "Capture inspection at the point of work, giving batch-level traceability without a parallel paper trail.",
      },
      {
        title: "Maintenance from condition, not calendar",
        description:
          "Use sensor and downtime history to schedule intervention before failure instead of at fixed intervals.",
      },
    ],
    focus: ["SAP", "Oracle ERP", "MES integration", "IoT ingestion", "Mobile capture"],
  },
  {
    slug: "healthcare",
    name: "Healthcare",
    icon: HeartPulse,
    image: images.healthcare,
    tagline: "Reduce administrative load on clinical time",
    context:
      "Clinical staff spend a significant share of the day on documentation, scheduling and coordination. Systems are numerous, rarely integrated, and each one asks for information the organisation already holds.",
    opportunities: [
      {
        title: "Documentation assistance",
        description:
          "Structure clinical notes and correspondence with review-before-commit workflows that keep the clinician accountable.",
      },
      {
        title: "Scheduling and intake automation",
        description:
          "Handle booking, reminders and pre-visit information capture without adding to front-desk workload.",
      },
      {
        title: "Records interoperability",
        description:
          "Integrate patient administration, diagnostics and billing so the same fact is entered once.",
      },
      {
        title: "Auditable access control",
        description:
          "Role-based access with complete access logging, designed for inspection rather than retrofitted for it.",
      },
    ],
    focus: ["Systems integration", "Document intelligence", "Voice AI", "Access governance"],
  },
  {
    slug: "finance",
    name: "Finance",
    icon: Scale,
    image: images.finance,
    tagline: "Close faster, with a defensible audit trail",
    context:
      "Month-end depends on a handful of people, several spreadsheets and institutional memory. Controls exist but are evidenced manually, so audit preparation becomes a project each cycle.",
    opportunities: [
      {
        title: "Continuous reconciliation",
        description:
          "Match transactions as they arrive rather than in a month-end sprint, so exceptions surface while they are still cheap to fix.",
      },
      {
        title: "Controls that evidence themselves",
        description:
          "Encode approval thresholds and segregation of duties in the system, producing audit evidence as a by-product of normal operation.",
      },
      {
        title: "Consolidation and reporting",
        description:
          "Single governed definition of each metric across entities, currencies and reporting standards.",
      },
      {
        title: "Document-heavy process automation",
        description:
          "Extract and validate invoice and contract data against master records before it reaches the ledger.",
      },
    ],
    focus: ["SAP FI/CO", "Oracle ERP", "Reconciliation automation", "Reporting layer"],
  },
  {
    slug: "construction",
    name: "Construction",
    icon: HardHat,
    image: images.construction,
    tagline: "Know project margin while you can still change it",
    context:
      "Cost is committed on site and recorded in the office, often weeks apart. Variations are agreed verbally and documented later, so the commercial position of a project is an estimate until it closes.",
    opportunities: [
      {
        title: "Site-to-office cost capture",
        description:
          "Record labour, plant and materials at the point of use on mobile, offline-capable tooling.",
      },
      {
        title: "Variation and claim control",
        description:
          "Capture instructions and variations with evidence at the moment they occur, protecting entitlement.",
      },
      {
        title: "Live project margin",
        description:
          "Committed cost against valuation in one view, per project and per package.",
      },
      {
        title: "Subcontractor and compliance records",
        description:
          "Centralised certification, insurance and induction records with expiry alerting.",
      },
    ],
    focus: ["ERP integration", "Mobile applications", "Offline sync", "Document workflow"],
  },
  {
    slug: "retail",
    name: "Retail",
    icon: ShoppingBag,
    image: images.retail,
    tagline: "One view of stock, price and customer",
    context:
      "Channels were added over time, each with its own inventory view. Stock accuracy differs by system, promotions are maintained in more than one place, and the customer sees the inconsistency before you do.",
    opportunities: [
      {
        title: "Unified inventory",
        description:
          "One authoritative stock position across stores, warehouse and online, with reservation logic that holds up at peak.",
      },
      {
        title: "Centralised pricing and promotion",
        description:
          "Maintain price and promotion once and publish to every channel, with effective-dating and approval.",
      },
      {
        title: "Replenishment forecasting",
        description:
          "Demand signals driving purchase suggestions, tuned per location and season.",
      },
      {
        title: "Consolidated customer record",
        description:
          "Bring transaction and service history together so loyalty and support work from the same facts.",
      },
    ],
    focus: ["ERP", "E-commerce integration", "Data platform", "Forecasting"],
  },
  {
    slug: "education",
    name: "Education",
    icon: GraduationCap,
    image: images.education,
    tagline: "Administration that does not compete with teaching",
    context:
      "Admissions, timetabling, fees and student records typically live in separate systems joined by exports. Staff spend term-time on data movement, and reporting to authorities is assembled by hand.",
    opportunities: [
      {
        title: "Admissions to enrolment in one flow",
        description:
          "Applications, assessment, offer and enrolment as a single tracked process with document handling built in.",
      },
      {
        title: "Fee and finance integration",
        description:
          "Billing, instalments and reconciliation connected to the finance system without manual journals.",
      },
      {
        title: "Timetabling and resource use",
        description:
          "Constraint-based scheduling across rooms, staff and cohorts with clear utilisation reporting.",
      },
      {
        title: "Statutory and internal reporting",
        description:
          "Governed data model that produces required returns without a manual assembly step.",
      },
    ],
    focus: ["Custom platforms", "Systems integration", "Reporting", "Process automation"],
  },
  {
    slug: "real-estate",
    name: "Real Estate",
    icon: Building2,
    image: images.towers,
    tagline: "Portfolio performance without the spreadsheet chain",
    context:
      "Leases, service charges, maintenance and valuations are tracked in linked spreadsheets that only one person fully understands. Portfolio-level questions take days to answer.",
    opportunities: [
      {
        title: "Lease and obligation register",
        description:
          "Structured lease data with rent review, break and renewal alerting, and revenue recognition support.",
      },
      {
        title: "Service charge transparency",
        description:
          "Budget, expenditure and apportionment in one auditable model, reducing dispute and query handling.",
      },
      {
        title: "Maintenance and compliance",
        description:
          "Planned and reactive works tracked against assets, with statutory inspection scheduling.",
      },
      {
        title: "Portfolio analytics",
        description:
          "Yield, occupancy and cost per square metre answerable on demand, not on request.",
      },
    ],
    focus: ["Custom SaaS", "ERP integration", "Data modelling", "Reporting"],
  },
  {
    slug: "logistics",
    name: "Logistics",
    icon: Truck,
    image: images.warehouse,
    tagline: "Visibility from order to delivered",
    context:
      "Status is assembled from phone calls, carrier portals and driver messages. Exceptions are discovered when a customer asks, and cost-to-serve per lane is calculated after the quarter.",
    opportunities: [
      {
        title: "End-to-end consignment tracking",
        description:
          "Single tracked state per consignment across carriers and legs, exposed to customers directly.",
      },
      {
        title: "Exception-first operations",
        description:
          "Surface only what has deviated, with the context needed to resolve it, instead of reviewing everything.",
      },
      {
        title: "Cost-to-serve by lane and customer",
        description:
          "Actual cost against revenue at consignment level, making unprofitable lanes visible early.",
      },
      {
        title: "Warehouse and transport integration",
        description:
          "Connect warehouse execution to transport planning and the finance system without re-entry.",
      },
    ],
    focus: ["Integration engineering", "Mobile applications", "Event streaming", "Analytics"],
  },
  {
    slug: "government",
    name: "Government & Public Sector",
    icon: Landmark,
    image: images.parliament,
    tagline: "Digital services that meet procedural obligations",
    context:
      "Public bodies carry a duty of process that private organisations do not: every decision must be traceable, every access accountable, and every citizen able to use the service regardless of ability or device.",
    opportunities: [
      {
        title: "Citizen-facing service digitisation",
        description:
          "Accessible online services with the same legal standing as the counter process they replace.",
      },
      {
        title: "Case management with full history",
        description:
          "Every action, actor and timestamp recorded, supporting review and appeal without reconstruction.",
      },
      {
        title: "Departmental interoperability",
        description:
          "Controlled data sharing between departments with explicit purpose and permission.",
      },
      {
        title: "Legacy modernisation with continuity",
        description:
          "Phased replacement of ageing systems that keeps statutory services running throughout.",
      },
    ],
    focus: ["System modernization", "Accessibility", "Access governance", "Case management"],
  },
  {
    slug: "international",
    name: "International Businesses",
    icon: Globe,
    image: images.networkGlobe,
    tagline: "One operating model across several jurisdictions",
    context:
      "Each territory has its own systems, statutory requirements and reporting calendar. Group reporting is a translation exercise, and a change to a shared process has to be implemented several times over.",
    opportunities: [
      {
        title: "Group-wide chart of accounts",
        description:
          "Common structure with local statutory variation handled by mapping rather than by separate ledgers.",
      },
      {
        title: "Multi-entity and multi-currency operation",
        description:
          "Intercompany, consolidation and currency translation handled in the platform, not in a workbook.",
      },
      {
        title: "Localised compliance, shared core",
        description:
          "One core process with jurisdiction-specific extensions, so improvements are made once.",
      },
      {
        title: "Distributed delivery and support",
        description:
          "Engineering and support arrangements that work across time zones and languages.",
      },
    ],
    focus: ["SAP", "Oracle", "Multi-entity ERP", "Consolidation", "Managed support"],
  },
];

export function findIndustry(slug: string) {
  return industries.find((industry) => industry.slug === slug);
}

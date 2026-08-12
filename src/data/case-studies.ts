import { images } from "@/data/images";

export type CaseStudy = {
  slug: string;
  /** Sector, used in place of a client name. */
  sector: string;
  title: string;
  summary: string;
  image: string;
  region: string;
  duration: string;
  disciplines: string[];
  challenge: string;
  approach: string[];
  solution: string;
  technology: string[];
  /** Qualitative outcomes only. No numbers are claimed. */
  outcome: string[];
  /**
   * Every entry is a representative engagement pattern, not a named client
   * project. This flag drives the visible disclosure on the page and must stay
   * true until a real, approved reference is supplied.
   */
  placeholder: true;
};

/**
 * TODO (client): replace each entry with an approved client reference —
 * organisation name, agreed metrics and a quote. Until then these describe the
 * *shape* of the work honestly, and the UI labels them as representative.
 */
export const caseStudies: CaseStudy[] = [
  {
    slug: "multi-entity-erp-consolidation",
    sector: "Manufacturing",
    title: "Consolidating four territory ledgers onto one ERP core",
    summary:
      "A group operating in four countries, each with its own finance system and its own definition of gross margin, moved to a single ERP core with local statutory variation handled by mapping.",
    image: images.fabrication,
    region: "Multi-territory",
    duration: "Phased, territory by territory",
    disciplines: ["SAP", "ERP integration", "Data migration"],
    challenge:
      "Group reporting was a monthly translation exercise. Each territory maintained its own chart of accounts, so the same product line reported different margins depending on which system produced the figure. Consolidation took most of the second week after period end, and any question that crossed territories could not be answered without a manual rebuild.",
    approach: [
      "Baselined the close in each territory: elapsed days, manual journals, reconciliation hours",
      "Designed a group chart of accounts with statutory variation expressed as mapping, not as separate ledgers",
      "Agreed one governed definition per reported metric with the finance leadership of each territory",
      "Sequenced rollout so the smallest territory went first and carried the learning cost",
    ],
    solution:
      "A single ERP core carries the group structure, with territory-specific reporting produced by mapping rather than by parallel ledgers. Intercompany and currency translation happen in the platform. Master data is governed centrally with a defined change process, and every interface into the core has monitoring and an error-replay path.",
    technology: ["SAP", "Integration middleware", "PostgreSQL", "Terraform", "CI/CD"],
    outcome: [
      "One authoritative figure per metric across all territories",
      "Consolidation performed in the platform rather than in spreadsheets",
      "Cross-territory questions answerable without a manual rebuild",
      "Statutory reporting produced from the same data as management reporting",
    ],
    placeholder: true,
  },
  {
    slug: "document-intelligence-accounts-payable",
    sector: "Logistics",
    title: "Taking the typing out of a paper-heavy payables function",
    summary:
      "Supplier invoices arriving as email attachments in a dozen formats were read by people and entered by hand. Extraction with confidence-scored review turned a labour cost into a controlled pipeline.",
    image: images.freight,
    region: "Single territory",
    duration: "Incremental, by document type",
    disciplines: ["Document intelligence", "Process automation", "ERP integration"],
    challenge:
      "Payables received invoices in every format a supplier chose to send. Staff opened each one, read it, and typed the values into the ERP. Errors were caught late, in reconciliation, and duplicate payments were a recurring risk. Because the work was invisible in any system, its true cost had never been measured.",
    approach: [
      "Measured the existing process: documents per day, handling time, error and duplicate rate",
      "Started with the single highest-volume supplier format rather than attempting full coverage",
      "Set confidence thresholds so uncertain extractions route to a human review queue by design",
      "Validated every extracted field against ERP master data before anything could post",
    ],
    solution:
      "Documents are classified and extracted on arrival. Fields above the confidence threshold are validated against supplier and purchase-order master data and staged for posting; anything below it is routed to a review queue with the source document alongside the extracted values. Every posted transaction retains a link back to the original file, so the audit trail runs from PDF to ledger entry.",
    technology: ["Python", "FastAPI", "PostgreSQL", "Document AI", "ERP interfaces"],
    outcome: [
      "Manual data entry replaced by exception review",
      "Duplicate detection applied before posting rather than after payment",
      "Complete audit trail from source document to ledger entry",
      "Coverage extended format by format without re-engineering the pipeline",
    ],
    placeholder: true,
  },
  {
    slug: "field-capture-mobile-platform",
    sector: "Construction",
    title: "Closing the gap between cost committed and cost recorded",
    summary:
      "Site teams recorded labour, plant and materials on paper; the office entered it days later. An offline-first mobile application moved capture to the point of use.",
    image: images.construction,
    region: "Single territory, multi-site",
    duration: "Pilot site, then rollout",
    disciplines: ["Mobile development", "Offline sync", "ERP integration"],
    challenge:
      "Commercial teams could not state the margin on a live project with confidence. Cost was committed on site and recorded in the office, often a week apart, and variations were agreed verbally before being documented. By the time a project's position was accurate, the opportunity to act on it had passed. Connectivity on site could not be assumed, which had defeated earlier attempts.",
    approach: [
      "Ran a single pilot site end to end before committing to a wider rollout",
      "Designed for offline first, treating synchronisation and conflict resolution as core rather than as an edge case",
      "Kept the capture interface to the smallest number of taps the commercial team could accept",
      "Integrated to the ERP as the system of record from the pilot onward, not as a later phase",
    ],
    solution:
      "A cross-platform application captures labour, plant, materials and variation instructions at the point of work, with photographic evidence and signature. Records queue locally and synchronise when connectivity returns, with explicit conflict resolution rather than last-write-wins. Committed cost flows to the ERP continuously, so the commercial view reflects the site within the day.",
    technology: ["Flutter", "Node.js", "PostgreSQL", "Event queue", "ERP interfaces"],
    outcome: [
      "Cost captured at the point of commitment instead of on return to the office",
      "Variation instructions evidenced at the moment they are issued",
      "Live project margin visible while the project can still be influenced",
      "Site operation unaffected by loss of connectivity",
    ],
    placeholder: true,
  },
  {
    slug: "release-engineering-modernisation",
    sector: "Financial Services",
    title: "Turning weekend releases into an ordinary Tuesday",
    summary:
      "A platform released monthly, at weekends, with a rollback plan nobody had tested. Infrastructure as code and a real pipeline made deployment routine.",
    image: images.controlRoom,
    region: "Single territory",
    duration: "Continuous, alongside feature delivery",
    disciplines: ["DevOps", "CI/CD", "Observability", "Cloud infrastructure"],
    challenge:
      "Releases were scheduled for weekends because nobody trusted them during business hours. The deployment procedure lived in a wiki page and was executed slightly differently each time. Environments had been configured by hand over several years and no longer matched each other, so a change that passed in staging could still fail in production. Incidents were discovered by customers.",
    approach: [
      "Reproduced every environment as code before changing anything about the release process",
      "Automated the existing procedure first, without redesigning it, so the change was verifiable",
      "Added metrics, tracing and service objectives agreed with the business rather than assumed",
      "Introduced progressive delivery so a bad release affects a fraction of traffic, not all of it",
    ],
    solution:
      "Environments are provisioned from version-controlled definitions, so staging and production are the same shape. The pipeline builds, tests, promotes a versioned artefact and deploys progressively, with automatic rollback on service-objective breach. Secrets are held outside source control. Instrumentation means incidents are detected internally, with a runbook attached to each alert.",
    technology: ["Docker", "Kubernetes", "Terraform", "GitHub Actions", "Observability stack"],
    outcome: [
      "Deployment during business hours became routine",
      "Environments reproducible from version control rather than from memory",
      "Rollback tested as part of the pipeline, not documented and hoped for",
      "Incidents detected by monitoring ahead of customer reports",
    ],
    placeholder: true,
  },
];

export function findCaseStudy(slug: string) {
  return caseStudies.find((study) => study.slug === slug);
}

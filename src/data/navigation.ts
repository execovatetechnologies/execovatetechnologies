import type { LucideIcon } from "lucide-react";
import { images } from "@/data/images";
import { industries } from "@/data/industries";
import { serviceGroups } from "@/data/services";
import { techCategories } from "@/data/technologies";

export type NavLink = {
  label: string;
  href: string;
  description?: string;
  icon?: LucideIcon;
};

export type MegaColumn = {
  title: string;
  href: string;
  eyebrow?: string;
  icon?: LucideIcon;
  links: NavLink[];
};

export type MegaFeature = {
  eyebrow: string;
  title: string;
  description: string;
  href: string;
  cta: string;
  image: string;
};

export type NavItem =
  | { kind: "link"; label: string; href: string }
  | {
      kind: "mega";
      label: string;
      id: string;
      /** Index page for the whole section, used by the panel footer link. */
      href: string;
      layout: "columns" | "grid" | "stack";
      intro?: { title: string; description: string };
      columns: MegaColumn[];
      feature?: MegaFeature;
      footerLinks?: NavLink[];
    };

/* --------------------------------------------------------------------------
   Services — four practice columns, each with its services beneath.
   Enterprise Platforms leads because SAP and Oracle are the flagship.
   -------------------------------------------------------------------------- */

const servicesMenu: NavItem = {
  kind: "mega",
  label: "Services",
  id: "services",
  href: "/services",
  layout: "columns",
  intro: {
    title: "Five practices, one accountable team",
    description:
      "From the commercial case through to the pipeline that deploys it — no handover at the point where risk concentrates.",
  },
  columns: serviceGroups
    .filter((group) => group.slug !== "experience-support")
    .map((group) => ({
      title: group.name,
      href: `/services#${group.slug}`,
      eyebrow: group.eyebrow,
      icon: group.icon,
      links: group.services.map((service) => ({
        label: service.name,
        href: `/services#${service.slug}`,
        description: service.tagline,
        icon: service.icon,
      })),
    })),
  feature: {
    eyebrow: "Flagship practice",
    title: "SAP & Oracle transformation",
    description:
      "ERP programmes led by consultants who can read the balance sheet the system is supposed to produce.",
    href: "/services#enterprise-platforms",
    cta: "Explore enterprise platforms",
    image: images.architectureWhite,
  },
  footerLinks: [
    { label: "Experience & Support", href: "/services#experience-support" },
    { label: "How we work", href: "/about#how-we-work" },
    { label: "Book a consultation", href: "/contact" },
  ],
};

/* --------------------------------------------------------------------------
   Industries — a dense grid, since the value is in recognising your own sector.
   -------------------------------------------------------------------------- */

const industriesMenu: NavItem = {
  kind: "mega",
  label: "Industries",
  id: "industries",
  href: "/industries",
  layout: "grid",
  intro: {
    title: "Sector context, not sector brochures",
    description:
      "Each sector carries different constraints. Select yours to see where transformation usually pays back first.",
  },
  columns: [
    {
      title: "Industries we work in",
      href: "/industries",
      links: industries.map((industry) => ({
        label: industry.name,
        href: `/industries#${industry.slug}`,
        description: industry.tagline,
        icon: industry.icon,
      })),
    },
  ],
  feature: {
    eyebrow: "Cross-border delivery",
    title: "International businesses",
    description:
      "One operating model across several jurisdictions, with local statutory variation handled by mapping rather than by parallel ledgers.",
    href: "/industries#international",
    cta: "See the approach",
    image: images.networkGlobe,
  },
};

/* --------------------------------------------------------------------------
   Solutions & Technologies — the stack, grouped by the job each layer does.
   -------------------------------------------------------------------------- */

const solutionsMenu: NavItem = {
  kind: "mega",
  label: "Solutions",
  id: "solutions",
  href: "/solutions",
  layout: "grid",
  intro: {
    title: "The stack, and why each layer is in it",
    description:
      "Technology chosen per workload against real constraints — not a standing preference we apply to every client.",
  },
  columns: [
    {
      title: "Technology ecosystem",
      href: "/solutions",
      links: techCategories.map((category) => ({
        label: category.name,
        href: `/solutions#${category.slug}`,
        description: category.items.slice(0, 3).join(" · "),
        icon: category.icon,
      })),
    },
  ],
  feature: {
    eyebrow: "Architecture review",
    title: "Independent estate assessment",
    description:
      "An honest map of what talks to what today, with a written position on what to change and what to leave alone.",
    href: "/services#technology-advisory",
    cta: "Request a review",
    image: images.dataCentre,
  },
};

/* -------------------------------------------------------------------------- */

export const navigation: NavItem[] = [
  servicesMenu,
  industriesMenu,
  solutionsMenu,
  { kind: "link", label: "About", href: "/about" },
  { kind: "link", label: "Insights", href: "/insights" },
  { kind: "link", label: "Contact", href: "/contact" },
];

/* --------------------------------------------------------------------------
   Footer
   -------------------------------------------------------------------------- */

export const footerColumns: { title: string; links: NavLink[] }[] = [
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "How we work", href: "/about#how-we-work" },
      { label: "Leadership", href: "/about#leadership" },
      { label: "Careers", href: "/careers" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Enterprise Platforms", href: "/services#enterprise-platforms" },
      { label: "AI & Automation", href: "/services#ai-automation" },
      { label: "Software Engineering", href: "/services#software-engineering" },
      { label: "Cloud & DevOps", href: "/services#cloud-devops" },
      { label: "Experience & Support", href: "/services#experience-support" },
    ],
  },
  {
    title: "Solutions",
    links: [
      { label: "SAP", href: "/services#sap" },
      { label: "Oracle", href: "/services#oracle" },
      { label: "AI Agents", href: "/services#ai-agents" },
      { label: "Custom SaaS", href: "/services#custom-saas" },
      { label: "Technology ecosystem", href: "/solutions" },
    ],
  },
  {
    title: "Industries",
    links: [
      { label: "Manufacturing", href: "/industries#manufacturing" },
      { label: "Healthcare", href: "/industries#healthcare" },
      { label: "Finance", href: "/industries#finance" },
      { label: "Logistics", href: "/industries#logistics" },
      { label: "All industries", href: "/industries" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Insights", href: "/insights" },
      { label: "Case studies", href: "/case-studies" },
      { label: "Enterprise Platforms", href: "/insights?category=Enterprise+Platforms" },
      { label: "Cloud & DevOps", href: "/insights?category=Cloud+%26+DevOps" },
    ],
  },
];

export const legalLinks: NavLink[] = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms & Conditions", href: "/terms" },
];

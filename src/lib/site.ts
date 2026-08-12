/**
 * Single source of truth for company identity, contact details and canonical URL.
 * The base URL is environment-driven so previews and production resolve
 * absolute metadata URLs correctly.
 */

const FALLBACK_URL = "https://execovate.com";

function resolveBaseUrl() {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/$/, "");

  const vercel = process.env.NEXT_PUBLIC_VERCEL_URL ?? process.env.VERCEL_URL;
  if (vercel) return `https://${vercel.replace(/\/$/, "")}`;

  return FALLBACK_URL;
}

export const site = {
  name: "Execovate Technologies",
  shortName: "Execovate",
  tagline: "Digital Transformation, Done Right.",
  description:
    "Execovate Technologies is an enterprise technology and digital transformation partner. We connect business strategy to SAP and Oracle platforms, AI automation, custom software, cloud and DevOps.",
  url: resolveBaseUrl(),
  locale: "en",
  phones: ["0335-2222539", "0324-2340153"],
  email: "saad-acca@live.com",
  /** Replace with the real profiles once the accounts are live. */
  social: [
    { label: "LinkedIn", href: "#", handle: "TODO: add LinkedIn URL" },
    { label: "X", href: "#", handle: "TODO: add X URL" },
    { label: "GitHub", href: "#", handle: "TODO: add GitHub URL" },
  ],
} as const;

export type Site = typeof site;

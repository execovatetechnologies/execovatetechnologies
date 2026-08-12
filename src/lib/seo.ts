import type { Metadata } from "next";
import { site } from "@/lib/site";

type PageMetaInput = {
  title: string;
  description: string;
  path: string;
  /** Set false for utility pages that should stay out of the index. */
  index?: boolean;
  /** Articles get `og:type=article` and a publication date. */
  article?: { publishedTime: string };
};

/**
 * The generated social card. Next only auto-attaches the `opengraph-image`
 * convention where a route does not declare its own `openGraph` block, and
 * every page here declares one — so the card is referenced explicitly.
 */
const socialCard = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  type: "image/png",
  alt: `${site.name} — ${site.tagline}`,
} as const;

/**
 * Builds per-page metadata on top of the root defaults. Metadata objects are
 * replaced rather than deep-merged between segments, so the shared OpenGraph
 * and Twitter fields have to be restated here.
 */
export function pageMetadata({
  title,
  description,
  path,
  index = true,
  article,
}: PageMetaInput): Metadata {
  const url = path === "/" ? site.url : `${site.url}${path}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: article ? "article" : "website",
      siteName: site.name,
      locale: "en_GB",
      title,
      description,
      url,
      images: [socialCard],
      ...(article ? { publishedTime: article.publishedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/twitter-image"],
    },
    robots: index ? undefined : { index: false, follow: true },
  };
}

/** Organization JSON-LD. Only verifiable, supplied facts are included. */
export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name,
    url: site.url,
    slogan: site.tagline,
    description: site.description,
    email: site.email,
    contactPoint: site.phones.map((phone) => ({
      "@type": "ContactPoint",
      telephone: phone,
      contactType: "sales",
      availableLanguage: ["English", "Urdu"],
    })),
  };
}

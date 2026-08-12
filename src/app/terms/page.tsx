import { PageHero } from "@/components/layout/page-hero";
import { LegalDocument } from "@/components/legal/legal-document";
import { termsAndConditions } from "@/data/legal";
import { pageMetadata } from "@/lib/seo";
import { formatDate } from "@/lib/utils";

export const metadata = pageMetadata({
  title: "Terms & Conditions",
  description:
    "The terms covering use of the Execovate Technologies website, what the published content is and is not, and how vendor trademarks are referenced.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Terms & *Conditions*"
        lead="These cover reading this website. Commercial work runs on a signed engagement agreement, and where the two ever disagree, that agreement wins."
        size="sm"
        meta={[
          { label: "Applies to", value: "This website" },
          {
            label: "Last updated",
            value: formatDate(termsAndConditions.updated),
          },
          { label: "Engagement work", value: "Contracted separately" },
          { label: "Vendor claims", value: "None made" },
        ]}
      />

      <LegalDocument
        document={termsAndConditions}
        counterpart={{ label: "privacy policy", href: "/privacy" }}
      />
    </>
  );
}

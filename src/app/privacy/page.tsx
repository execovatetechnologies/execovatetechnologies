import { PageHero } from "@/components/layout/page-hero";
import { LegalDocument } from "@/components/legal/legal-document";
import { privacyPolicy } from "@/data/legal";
import { pageMetadata } from "@/lib/seo";
import { formatDate } from "@/lib/utils";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description:
    "What Execovate Technologies does with the information you submit through this website: four form fields, delivered to our inbox, no trackers and no marketing list.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy *Policy*"
        lead="Four form fields, sent to our inbox so we can reply. That is the whole of it — and the detail below says so in the terms a procurement review will look for."
        size="sm"
        meta={[
          { label: "Applies to", value: "This website" },
          { label: "Last updated", value: formatDate(privacyPolicy.updated) },
          { label: "Analytics or ad trackers", value: "None" },
          { label: "Marketing list", value: "None" },
        ]}
      />

      <LegalDocument
        document={privacyPolicy}
        counterpart={{ label: "terms & conditions", href: "/terms" }}
      />
    </>
  );
}

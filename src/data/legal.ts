import { site } from "@/lib/site";

export type LegalSection = {
  heading: string;
  paragraphs?: string[];
  list?: string[];
};

export type LegalDocument = {
  title: string;
  intro: string;
  /** ISO date shown as "last updated". */
  updated: string;
  sections: LegalSection[];
};

/** Shared closing note. The entity details are still to be supplied. */
const ENTITY_NOTE =
  "The registered entity name, company number and registered office address will be stated here once confirmed. Until then, correspondence should use the contact details above.";

/* ==========================================================================
   Privacy
   Describes only what this website actually does: a four-field enquiry form,
   delivered by email. No analytics, advertising or tracking cookies are used.
   TODO (client): have this reviewed against your jurisdiction's requirements
   before launch, and add the registered entity details.
   ========================================================================== */

export const privacyPolicy: LegalDocument = {
  title: "Privacy Policy",
  updated: "2026-08-12",
  intro:
    "This policy explains what happens to the information you give us through this website. It is deliberately short, because the site collects very little.",
  sections: [
    {
      heading: "What we collect",
      paragraphs: [
        "If you submit the consultation form, we receive the name, work email address, organisation name (optional) and the description of your enquiry that you provide. If you contact us by email or telephone, we receive whatever you choose to include in that message or call.",
        "We do not use advertising cookies, cross-site trackers or third-party analytics on this website, and there is no marketing pixel embedded in these pages.",
      ],
    },
    {
      heading: "Why we hold it",
      paragraphs: [
        "Solely to respond to your enquiry and to carry on the resulting correspondence. Your details are not added to a marketing list, are not sold, and are not shared with third parties for their own purposes.",
      ],
    },
    {
      heading: "How enquiries are delivered",
      paragraphs: [
        "Form submissions are sent to our own inbox using a third-party transactional email provider acting on our instructions. That provider processes the message in order to deliver it and for no other purpose.",
      ],
    },
    {
      heading: "How long we keep it",
      paragraphs: [
        "Enquiry correspondence is retained while it is commercially relevant and then deleted. Where an enquiry becomes an engagement, records are retained under the terms of that engagement and any statutory obligation that applies to it.",
      ],
    },
    {
      heading: "Your requests",
      paragraphs: [
        `You can ask what we hold about you, ask for it to be corrected, or ask for it to be deleted. Write to ${site.email} and we will action it. If we cannot, we will explain why.`,
      ],
    },
    {
      heading: "Security",
      paragraphs: [
        "Access to enquiry correspondence is limited to the people who need it in order to reply. Credentials for the email service are held outside our source code and rotated when personnel change.",
      ],
    },
    {
      heading: "Changes to this policy",
      paragraphs: [
        "If what the site does changes, this page changes with it, and the date above is updated. Material changes will be described rather than quietly absorbed.",
      ],
    },
    {
      heading: "Contact",
      paragraphs: [
        `Questions about this policy: ${site.email}, or ${site.phones.join(" / ")}.`,
        ENTITY_NOTE,
      ],
    },
  ],
};

/* ==========================================================================
   Terms
   Covers use of this website only. Engagement terms are contracted separately.
   TODO (client): have this reviewed by your legal adviser and align the
   governing-law clause with the registered entity's jurisdiction.
   ========================================================================== */

export const termsAndConditions: LegalDocument = {
  title: "Terms & Conditions",
  updated: "2026-08-12",
  intro:
    "These terms cover the use of this website. Commercial work is governed by the engagement agreement signed for that work, which takes precedence over anything on this page.",
  sections: [
    {
      heading: "Use of this site",
      paragraphs: [
        "You may read, print and share the content of this website for your own business purposes, including circulating it internally when evaluating us as a supplier.",
      ],
      list: [
        "Do not present this material as your own work or as originating elsewhere",
        "Do not attempt to interfere with the operation or security of the site",
        "Do not scrape the site in a way that degrades it for other visitors",
      ],
    },
    {
      heading: "What the content is",
      paragraphs: [
        "The material on this site describes our services and our approach in general terms. It is not professional advice for your specific situation, and it does not constitute an offer capable of acceptance.",
        "Case studies published here describe representative engagement patterns rather than named client projects, and are labelled as such. No numerical result is claimed anywhere on this site unless it is attributed and evidenced.",
      ],
    },
    {
      heading: "Enquiries",
      paragraphs: [
        "Submitting the consultation form does not create a contract or a professional relationship. It starts a conversation. Scope, fees and obligations only exist once they are agreed in writing.",
      ],
    },
    {
      heading: "Intellectual property",
      paragraphs: [
        "The text, layout, code and visual design of this site belong to us, except for third-party trademarks and photography. Product and company names referenced here — including SAP, Oracle, Microsoft, AWS and others — are the trademarks of their respective owners, and their use on this site is descriptive only.",
        "We do not state or imply any partnership, endorsement, certification or reseller status with those vendors.",
      ],
    },
    {
      heading: "Third-party links",
      paragraphs: [
        "Where this site links elsewhere, we do not control that destination and are not responsible for its content or its handling of your data.",
      ],
    },
    {
      heading: "Availability",
      paragraphs: [
        "We aim to keep this site available and accurate, but we do not guarantee uninterrupted access, and we may change or remove content without notice.",
      ],
    },
    {
      heading: "Liability",
      paragraphs: [
        "To the extent permitted by law, we are not liable for loss arising from reliance on general information published here. Nothing in these terms limits liability that cannot lawfully be limited.",
      ],
    },
    {
      heading: "Governing law and contact",
      paragraphs: [
        // TODO (client): confirm the governing-law jurisdiction with your adviser.
        "These terms are governed by the laws applicable at the registered office of the operating entity, and disputes are subject to the exclusive jurisdiction of its courts.",
        `Questions about these terms: ${site.email}, or ${site.phones.join(" / ")}.`,
        ENTITY_NOTE,
      ],
    },
  ],
};

import Link from "next/link";
import { Container, Section } from "@/components/layout/section";
import { Reveal } from "@/components/animations/reveal";
import type { LegalDocument as LegalDocumentData } from "@/data/legal";
import { site } from "@/lib/site";
import { formatDate, pad, slugify } from "@/lib/utils";

type LegalDocumentProps = {
  document: LegalDocumentData;
  /** The other legal document, linked at the end of this one. */
  counterpart: { label: string; href: string };
};

/**
 * Legal pages get their own register: no photography, no accent gradients, a
 * single narrow measure and a numbered index that stays with the reader. The
 * point is that this is reference material, not persuasion.
 */
export function LegalDocument({ document, counterpart }: LegalDocumentProps) {
  return (
    <Section spacing="md">
      <Container>
        <div className="grid gap-x-16 gap-y-14 lg:grid-cols-12">
          {/* --- Index ---------------------------------------------------- */}
          <aside className="lg:col-span-4">
            <nav aria-label="Sections" className="lg:sticky lg:top-28">
              <p className="eyebrow text-steel-500">Contents</p>
              {/* Compact wrapped index on narrow screens; a proper sidebar
                  list once there is a column to put it in. */}
              <ol className="mt-6 flex flex-wrap gap-x-7 gap-y-3 lg:block lg:space-y-3.5">
                {document.sections.map((section, i) => (
                  <li key={section.heading} className="flex gap-3.5">
                    <span
                      aria-hidden
                      className="mt-px font-mono text-[0.625rem] text-brand-700/60"
                    >
                      {pad(i + 1)}
                    </span>
                    <a
                      href={`#${slugify(section.heading)}`}
                      className="text-[0.875rem] leading-snug text-ink-soft transition-colors hover:text-brand-700"
                    >
                      {section.heading}
                    </a>
                  </li>
                ))}
              </ol>

              <div className="rule-hairline mt-8" />
              <p className="mt-6 text-[0.8125rem] leading-relaxed text-ink-soft/75">
                Something here unclear or wrong for your jurisdiction? Write to{" "}
                <a
                  href={`mailto:${site.email}`}
                  className="font-medium text-brand-700 underline decoration-brand-700/30 underline-offset-4 transition-colors hover:text-brand-800"
                >
                  {site.email}
                </a>{" "}
                and we will answer in plain language.
              </p>
            </nav>
          </aside>

          {/* --- Document ------------------------------------------------- */}
          <article className="lg:col-span-8">
            <Reveal
              as="p"
              variant="fade"
              className="max-w-[45rem] text-lg leading-relaxed text-ink sm:text-xl"
            >
              {document.intro}
            </Reveal>

            <div className="mt-14">
              {document.sections.map((section, i) => (
                <section
                  key={section.heading}
                  className="border-t border-steel-950/10 py-10 first:border-t-0 first:pt-0 last:pb-0"
                >
                  <div className="flex items-baseline gap-3.5">
                    <span
                      aria-hidden
                      className="font-mono text-[0.6875rem] text-brand-700/70"
                    >
                      {pad(i + 1)}
                    </span>
                    <h2
                      id={slugify(section.heading)}
                      className="scroll-mt-28 text-title-2xs leading-snug font-medium text-ink"
                    >
                      {section.heading}
                    </h2>
                  </div>

                  {section.paragraphs?.length ? (
                    <div className="mt-5 max-w-[45rem] space-y-5">
                      {section.paragraphs.map((paragraph) => (
                        <Reveal
                          as="p"
                          key={paragraph.slice(0, 48)}
                          variant="fade"
                          className="text-[1rem] leading-[1.75] text-ink-soft"
                        >
                          {paragraph}
                        </Reveal>
                      ))}
                    </div>
                  ) : null}

                  {section.list?.length ? (
                    <ul className="mt-6 max-w-[45rem] space-y-3 border-l border-brand-600/25 pl-6">
                      {section.list.map((item) => (
                        <li
                          key={item}
                          className="text-[0.9375rem] leading-relaxed text-ink-soft"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </section>
              ))}
            </div>

            <footer className="mt-14 flex flex-col gap-4 border-t border-steel-950/10 pt-7 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-[0.8125rem] text-ink-soft/70">
                Last updated{" "}
                <time dateTime={document.updated}>
                  {formatDate(document.updated)}
                </time>
              </p>
              <Link
                href={counterpart.href}
                className="text-[0.8125rem] font-medium text-brand-700 underline decoration-brand-700/30 underline-offset-4 transition-colors hover:text-brand-800"
              >
                Read the {counterpart.label}
              </Link>
            </footer>
          </article>
        </div>
      </Container>
    </Section>
  );
}

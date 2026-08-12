import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { Container, Section } from "@/components/layout/section";
import { ConsultationForm } from "@/components/contact/consultation-form";
import { Reveal } from "@/components/animations/reveal";
import { SplitText } from "@/components/animations/split-text";
import { MediaBackdrop } from "@/components/sections/media-backdrop";
import { images } from "@/data/images";
import { processStages } from "@/data/process";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import { pad, toTelHref } from "@/lib/utils";

export const metadata = pageMetadata({
  title: "Contact — book a consultation",
  description:
    "Speak to Execovate Technologies about SAP and Oracle programmes, AI automation, custom platforms or cloud and DevOps. Four-field enquiry form, or call directly.",
  path: "/contact",
});

/** What actually happens after an enquiry — no invented service levels. */
const EXPECTATIONS = [
  {
    title: "A reply from a practitioner",
    body: "Usually within one working day. It comes from someone who would be on the engagement, and it will include the questions we need answered.",
  },
  {
    title: "A scoping conversation, not a pitch",
    body: "Forty-five minutes on the process, the systems involved and what the problem costs today. No slide deck.",
  },
  {
    title: "A written position",
    body: `If there is something to do, you get the ${processStages[0].output.toLowerCase()} — including the honest option of not proceeding.`,
  },
] as const;

export default function ContactPage() {
  return (
    <>
      {/* --- Header ------------------------------------------------------ */}
      <section className="on-dark relative isolate overflow-hidden bg-steel-950 text-steel-100">
        <MediaBackdrop src={images.officeMeeting} veil="whisper" desaturate grid={false}>
          <div className="grid-blueprint mask-fade-b absolute inset-0 opacity-70" />
          <div className="absolute inset-0 bg-[radial-gradient(58%_54%_at_28%_18%,rgba(112,214,209,0.16),transparent_66%)]" />
          <div className="absolute inset-x-0 bottom-0 h-32 bg-linear-to-b from-transparent to-steel-950" />
        </MediaBackdrop>

        <Container className="pt-32 pb-20 sm:pt-40 sm:pb-24">
          <div className="grid gap-y-12 lg:grid-cols-12 lg:gap-x-14">
            <div className="lg:col-span-7">
              <Reveal as="p" variant="fade" className="eyebrow text-brand-400">
                Contact
              </Reveal>

              <SplitText
                as="h1"
                delay={0.1}
                text="Start with the problem, not the *brief*"
                className="mt-7 max-w-3xl text-display-lg text-white"
              />

              <Reveal
                as="p"
                variant="fade"
                delay={0.42}
                className="mt-8 max-w-2xl text-lg leading-relaxed text-steel-300 sm:text-xl"
              >
                You do not need a specification to talk to us. Describe the
                process that costs the most to run and we will tell you whether
                technology is the right lever — and what it would take.
              </Reveal>
            </div>

            <Reveal variant="fade" delay={0.3} className="lg:col-span-5">
              <DirectContact />
            </Reveal>
          </div>
        </Container>
      </section>

      {/* --- Form + expectations ---------------------------------------- */}
      <Section spacing="lg">
        <Container>
          <div className="grid gap-y-14 lg:grid-cols-12 lg:gap-x-14">
            <div className="lg:col-span-7">
              <ConsultationForm />
            </div>

            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-28">
                <Reveal as="p" className="eyebrow text-brand-700">
                  What happens next
                </Reveal>

                <ol className="mt-8">
                  {EXPECTATIONS.map((item, i) => (
                    <Reveal
                      as="li"
                      key={item.title}
                      delay={i * 0.06}
                      className="border-t border-steel-950/10 py-6 first:border-t-0 first:pt-0 last:pb-0"
                    >
                      <div className="flex gap-4">
                        <span className="mt-1 font-mono text-[0.6875rem] text-brand-700/70">
                          {pad(i + 1)}
                        </span>
                        <div>
                          <h3 className="text-[1rem] leading-snug font-medium text-ink">
                            {item.title}
                          </h3>
                          <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-soft">
                            {item.body}
                          </p>
                        </div>
                      </div>
                    </Reveal>
                  ))}
                </ol>

                <Reveal variant="fade" delay={0.2} className="mt-10">
                  <div className="rounded-3xl border border-steel-950/8 bg-canvas-muted p-6">
                    <p className="text-[0.9375rem] leading-relaxed text-ink-soft">
                      Recruiters and vendors: use the email address rather than
                      this form, and please be specific. Applications for open
                      roles belong on the{" "}
                      <a
                        href="/careers"
                        className="font-medium text-brand-700 underline decoration-brand-700/30 underline-offset-4"
                      >
                        careers page
                      </a>
                      .
                    </p>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}

/* ==========================================================================
   Direct routes
   ========================================================================== */

function DirectContact() {
  return (
    <div className="rounded-4xl border border-white/10 bg-white/[0.03] p-7 sm:p-8">
      <p className="eyebrow text-steel-400">Direct lines</p>

      <ul className="mt-7 space-y-5">
        {site.phones.map((phone) => (
          <li key={phone}>
            <a
              href={toTelHref(phone)}
              className="group flex items-center gap-3.5 text-[1.0625rem] font-medium text-white transition-colors hover:text-brand-300"
            >
              <Phone
                aria-hidden
                strokeWidth={1.6}
                className="size-4 shrink-0 text-brand-400"
              />
              {phone}
            </a>
          </li>
        ))}

        <li>
          <a
            href={`mailto:${site.email}`}
            className="group flex items-center gap-3.5 text-[1.0625rem] font-medium text-white transition-colors hover:text-brand-300"
          >
            <Mail
              aria-hidden
              strokeWidth={1.6}
              className="size-4 shrink-0 text-brand-400"
            />
            {site.email}
          </a>
        </li>
      </ul>

      <dl className="mt-8 space-y-5 border-t border-white/10 pt-7">
        <div className="flex gap-3.5">
          <MapPin
            aria-hidden
            strokeWidth={1.6}
            className="mt-0.5 size-4 shrink-0 text-steel-400"
          />
          <div>
            <dt className="text-[0.8125rem] text-steel-500">Based in</dt>
            {/* TODO (client): replace with the registered office address. */}
            <dd className="mt-1 text-[0.9375rem] text-steel-200">
              Karachi, Pakistan
            </dd>
          </div>
        </div>

        <div className="flex gap-3.5">
          <Clock
            aria-hidden
            strokeWidth={1.6}
            className="mt-0.5 size-4 shrink-0 text-steel-400"
          />
          <div>
            <dt className="text-[0.8125rem] text-steel-500">Working hours</dt>
            <dd className="mt-1 text-[0.9375rem] text-steel-200">
              Overlapping UK, Gulf and Asia-Pacific time zones
            </dd>
          </div>
        </div>
      </dl>
    </div>
  );
}

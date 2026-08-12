import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import { Container } from "@/components/layout/container";
import { Reveal } from "@/components/animations/reveal";
import { SplitText } from "@/components/animations/split-text";
import { Magnetic } from "@/components/animations/magnetic";
import { MediaBackdrop } from "@/components/sections/media-backdrop";
import { Button } from "@/components/ui/button";
import { images } from "@/data/images";
import { site } from "@/lib/site";
import { toTelHref } from "@/lib/utils";

type CtaProps = {
  eyebrow?: string;
  /** Words wrapped in *asterisks* render as serif-italic accents. */
  title?: string;
  lead?: string;
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string };
};

/**
 * The closing section on every page. Kept in one place so the last thing a
 * visitor reads is consistent, and so the contact details only exist once.
 */
export function Cta({
  eyebrow = "Start a conversation",
  title = "Tell us the outcome. We will tell you what it *takes*.",
  lead = "A first conversation is a scoping conversation: what the problem costs today, what would have to change, and whether we are the right people to change it.",
  primary = { label: "Book a consultation", href: "/contact" },
  secondary = { label: "Explore services", href: "/services" },
}: CtaProps) {
  return (
    <section className="on-dark relative isolate overflow-hidden bg-steel-950 py-24 text-steel-100 sm:py-32">
      <MediaBackdrop src={images.dataCentre} veil="whisper" desaturate>
        <div className="absolute inset-0 bg-[radial-gradient(58%_60%_at_50%_-10%,rgba(112,214,209,0.2),transparent_66%)]" />
        <div className="absolute inset-0 bg-linear-to-b from-steel-950 via-transparent to-steel-950" />
      </MediaBackdrop>

      <Container>
        <div className="grid gap-y-12 lg:grid-cols-12 lg:gap-x-14">
          <div className="lg:col-span-7">
            <Reveal as="p" className="eyebrow mb-6 text-brand-400">
              {eyebrow}
            </Reveal>

            <SplitText
              as="h2"
              text={title}
              className="max-w-2xl text-display-md text-white"
            />

            <Reveal as="p" delay={0.12} className="mt-7 max-w-xl text-lg leading-relaxed text-steel-300">
              {lead}
            </Reveal>

            <Reveal
              variant="fade"
              delay={0.2}
              className="mt-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center"
            >
              <Magnetic strength={7}>
                <Button asChild variant="brand" size="lg" withArrow>
                  <Link href={primary.href}>{primary.label}</Link>
                </Button>
              </Magnetic>
              <Button asChild variant="outlineDark" size="lg">
                <Link href={secondary.href}>{secondary.label}</Link>
              </Button>
            </Reveal>
          </div>

          {/* Direct routes, for buyers who would rather not use a form. */}
          <Reveal
            variant="fade"
            delay={0.16}
            className="lg:col-span-5 lg:justify-self-end"
          >
            <div className="w-full rounded-3xl border border-white/10 bg-white/[0.03] p-7 sm:p-8 lg:w-[22rem]">
              <p className="eyebrow text-steel-500">Direct</p>

              <ul className="mt-6 space-y-4">
                {site.phones.map((phone) => (
                  <li key={phone}>
                    <a
                      href={toTelHref(phone)}
                      className="group flex items-center gap-3 text-[1.0625rem] font-medium text-white transition-colors hover:text-brand-300"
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
                    className="group flex items-center gap-3 text-[1.0625rem] font-medium text-white transition-colors hover:text-brand-300"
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

              <p className="mt-7 border-t border-white/10 pt-5 text-[0.8125rem] leading-relaxed text-steel-400">
                Based in Karachi, working with organisations internationally
                across UK, Gulf and Asia-Pacific time zones.
              </p>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

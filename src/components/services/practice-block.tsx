import Link from "next/link";
import { Check } from "lucide-react";
import { Container } from "@/components/layout/container";
import { Reveal, RevealLine } from "@/components/animations/reveal";
import { SplitText } from "@/components/animations/split-text";
import { MediaBackdrop } from "@/components/sections/media-backdrop";
import { MediaFrame } from "@/components/sections/media-frame";
import { Badge } from "@/components/ui/badge";
import { IconTile } from "@/components/ui/card";
import { TextLink } from "@/components/ui/text-link";
import type { Service, ServiceGroup } from "@/data/services";
import { cn, pad } from "@/lib/utils";

/**
 * Each practice gets its own composition. Repeating one card grid five times
 * would flatten the hierarchy — SAP and Oracle in particular have to look
 * heavier than a support retainer.
 */
export type PracticeVariant = "flagship" | "spec" | "grid" | "compact";

type PracticeBlockProps = {
  group: ServiceGroup;
  index: number;
  variant: PracticeVariant;
  /**
   * Practice photograph. The flagship holds it as a full-bleed backdrop; the
   * lighter treatments frame it beside the practice description.
   */
  image?: { src: string; alt: string };
};

const surfaces = {
  flagship: "on-dark bg-[#070c16] text-steel-100",
  spec: "bg-canvas text-ink",
  grid: "bg-canvas-muted text-ink",
  compact: "bg-canvas text-ink",
} as const;

export function PracticeBlock({ group, index, variant, image }: PracticeBlockProps) {
  const dark = variant === "flagship";

  return (
    <section
      id={group.slug}
      className={cn(
        "relative isolate scroll-mt-24 overflow-hidden py-24 sm:py-28 lg:py-36",
        surfaces[variant],
      )}
    >
      {dark ? (
        <MediaBackdrop src={image?.src} veil="whisper" desaturate>
          <div className="absolute inset-0 bg-[radial-gradient(56%_48%_at_16%_14%,rgba(112,214,209,0.16),transparent_66%)]" />
          <div className="absolute inset-0 bg-linear-to-b from-[#070c16] via-transparent to-[#070c16]" />
        </MediaBackdrop>
      ) : null}

      <Container>
        <div className="grid gap-y-14 lg:grid-cols-12 lg:gap-x-14">
          {/* --- Identity ------------------------------------------------- */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <div className="flex items-center gap-4">
                <span
                  className={cn(
                    "font-mono text-[0.6875rem]",
                    dark ? "text-brand-400/70" : "text-brand-700/70",
                  )}
                >
                  {pad(index + 1)}
                </span>
                <span
                  aria-hidden
                  className={cn(
                    "h-px flex-1",
                    dark ? "bg-white/12" : "bg-steel-950/10",
                  )}
                />
              </div>

              <div className="mt-7 flex items-center gap-4">
                <IconTile
                  icon={group.icon}
                  size="lg"
                  tone={dark ? "brandDark" : "brand"}
                />
                {group.flagship ? (
                  <Badge tone={dark ? "brandDark" : "brand"} size="sm">
                    Flagship practice
                  </Badge>
                ) : null}
              </div>

              <h2
                className={cn(
                  "mt-7 text-title-lg font-medium",
                  dark ? "text-white" : "text-ink",
                )}
              >
                {group.name}
              </h2>

              <p
                className={cn(
                  "eyebrow mt-4",
                  dark ? "text-brand-400" : "text-brand-700",
                )}
              >
                {group.eyebrow}
              </p>

              <p
                className={cn(
                  "mt-7 leading-relaxed",
                  dark ? "text-steel-300" : "text-ink-soft",
                )}
              >
                {group.description}
              </p>

              <div className="mt-9">
                <TextLink href="/contact" tone={dark ? "dark" : "light"}>
                  Talk to us about {group.name}
                </TextLink>
              </div>

              {/* The flagship already carries this photograph behind the whole
                  section, so framing it again here would double it up. */}
              {image && !dark ? (
                <MediaFrame
                  src={image.src}
                  alt={image.alt}
                  aspect="aspect-3/2"
                  sizes="(min-width: 1024px) 30vw, 100vw"
                  className="mt-11"
                />
              ) : null}
            </div>
          </div>

          {/* --- Services ------------------------------------------------- */}
          <div className="lg:col-span-8">
            <SplitText
              as="p"
              text={group.headline}
              className={cn(
                "max-w-2xl text-title-md",
                dark ? "text-white" : "text-ink",
              )}
            />

            <div className="mt-14">
              {variant === "flagship" ? <FlagshipList group={group} /> : null}
              {variant === "spec" ? <SpecList group={group} /> : null}
              {variant === "grid" ? <PairGrid group={group} /> : null}
              {variant === "compact" ? <CompactGrid group={group} /> : null}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

/* ==========================================================================
   Flagship — one panel per service, the heaviest treatment on the page.
   ========================================================================== */

function FlagshipList({ group }: { group: ServiceGroup }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2">
      {group.services.map((service) => (
        <Reveal
          key={service.slug}
          variant="fade-up"
          className="h-full"
        >
          <article
            id={service.slug}
            className="group/panel flex h-full scroll-mt-28 flex-col rounded-3xl border border-white/10 bg-white/[0.03] p-7 transition-colors duration-500 hover:border-brand-400/30 hover:bg-white/[0.06] sm:p-8"
          >
            <IconTile icon={service.icon} tone="dark" size="md" />

            <h3 className="mt-6 text-[1.1875rem] leading-snug font-medium text-white">
              {service.name}
            </h3>
            <p className="mt-2 text-[0.9375rem] text-brand-300">
              {service.tagline}
            </p>

            <div className="mt-6 space-y-5 border-t border-white/10 pt-6 text-[0.9375rem] leading-relaxed">
              <div>
                <p className="eyebrow mb-2 text-steel-500">Solves</p>
                <p className="text-steel-300">{service.solves}</p>
              </div>
              <div>
                <p className="eyebrow mb-2 text-steel-500">Why it matters</p>
                <p className="text-steel-300">{service.matters}</p>
              </div>
            </div>

            <ul className="mt-6 space-y-2.5 border-t border-white/10 pt-6">
              {service.deliver.map((item) => (
                <li key={item} className="flex gap-3 text-[0.875rem] text-steel-200">
                  <Check
                    aria-hidden
                    strokeWidth={2}
                    className="mt-0.5 size-3.5 shrink-0 text-brand-400"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </article>
        </Reveal>
      ))}
    </div>
  );
}

/* ==========================================================================
   Spec list — a technical sheet. Rules, no boxes.
   ========================================================================== */

function SpecList({ group }: { group: ServiceGroup }) {
  return (
    <div>
      {group.services.map((service, i) => (
        <article
          key={service.slug}
          id={service.slug}
          className="group/row scroll-mt-28 border-t border-steel-950/10 py-9 first:border-t-0 first:pt-0"
        >
          <div className="grid gap-x-10 gap-y-6 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-[0.6875rem] text-brand-700/70">
                  {pad(i + 1)}
                </span>
                <h3 className="text-[1.1875rem] leading-snug font-medium text-ink">
                  {service.name}
                </h3>
              </div>
              <p className="mt-2.5 pl-8 text-[0.9375rem] text-ink-soft">
                {service.tagline}
              </p>
              <span
                aria-hidden
                className="mt-5 ml-8 block h-px w-12 origin-left scale-x-0 bg-brand-600 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/row:scale-x-100"
              />
            </div>

            <div className="space-y-5 text-[0.9375rem] leading-relaxed lg:col-span-5">
              <div>
                <p className="eyebrow mb-2 text-steel-500">Solves</p>
                <p className="text-ink-soft">{service.solves}</p>
              </div>
              <div>
                <p className="eyebrow mb-2 text-steel-500">Why it matters</p>
                <p className="text-ink-soft">{service.matters}</p>
              </div>
            </div>

            <ul className="space-y-2.5 lg:col-span-3">
              <li className="eyebrow mb-3 text-steel-500">Delivered</li>
              {service.deliver.map((item) => (
                <li key={item} className="flex gap-2.5 text-[0.875rem] text-ink-soft">
                  <span
                    aria-hidden
                    className="mt-2 size-1 shrink-0 rounded-full bg-brand-600"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </article>
      ))}
    </div>
  );
}

/* ==========================================================================
   Pair grid — two columns of bare cards, deliverables in mono.
   ========================================================================== */

function PairGrid({ group }: { group: ServiceGroup }) {
  return (
    <div className="grid gap-x-12 gap-y-10 sm:grid-cols-2">
      {group.services.map((service, i) => (
        <article
          key={service.slug}
          id={service.slug}
          className="group/item scroll-mt-28 border-t border-steel-950/12 pt-7 transition-colors duration-500 hover:border-brand-600/50"
        >
          <div className="flex items-center justify-between gap-4">
            <IconTile icon={service.icon} tone="light" size="sm" />
            <span className="font-mono text-[0.6875rem] text-steel-400">
              {pad(i + 1)}
            </span>
          </div>

          <h3 className="mt-6 text-[1.125rem] leading-snug font-medium text-ink">
            {service.name}
          </h3>
          <p className="mt-2 text-[0.9375rem] text-brand-700">{service.tagline}</p>

          <p className="mt-5 text-[0.9375rem] leading-relaxed text-ink-soft">
            {service.solves}
          </p>
          <p className="mt-3.5 text-[0.9375rem] leading-relaxed text-ink-soft">
            {service.matters}
          </p>

          <ul className="mt-6 flex flex-wrap gap-2">
            {service.deliver.map((item) => (
              <li
                key={item}
                className="rounded-full border border-steel-950/10 bg-white px-3 py-1.5 font-mono text-[0.6875rem] tracking-[0.02em] text-ink-soft"
              >
                {item}
              </li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  );
}

/* ==========================================================================
   Compact — the support practice, kept deliberately quieter.
   ========================================================================== */

function CompactGrid({ group }: { group: ServiceGroup }) {
  return (
    <div className="grid gap-x-10 gap-y-9 sm:grid-cols-2">
      {group.services.map((service) => (
        <CompactItem key={service.slug} service={service} />
      ))}
    </div>
  );
}

function CompactItem({ service }: { service: Service }) {
  return (
    <article id={service.slug} className="scroll-mt-28">
      <div className="flex items-start gap-4">
        <IconTile icon={service.icon} tone="light" size="sm" />
        <div>
          <h3 className="text-[1.0625rem] leading-snug font-medium text-ink">
            {service.name}
          </h3>
          <p className="mt-1.5 text-[0.9375rem] text-ink-soft">
            {service.tagline}
          </p>
        </div>
      </div>

      <p className="mt-5 border-l border-steel-950/10 pl-4 text-[0.9375rem] leading-relaxed text-ink-soft">
        {service.matters}
      </p>

      <ul className="mt-5 space-y-1.5">
        {service.deliver.slice(0, 3).map((item) => (
          <RevealLine
            as="li"
            key={item}
            className="text-[0.875rem] text-ink-soft/90"
          >
            {item}
          </RevealLine>
        ))}
      </ul>
    </article>
  );
}

/** Shared footer note used under the practice stack. */
export function PracticeFootnote({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[0.8125rem] leading-relaxed text-ink-soft/80">
      {children}{" "}
      <Link
        href="/contact"
        className="font-medium text-brand-700 underline decoration-brand-700/30 underline-offset-4 transition-colors hover:text-brand-800"
      >
        Ask us directly
      </Link>
      .
    </p>
  );
}

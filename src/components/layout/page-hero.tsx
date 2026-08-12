import Link from "next/link";
import Image from "next/image";
import type { ReactNode } from "react";
import { Container } from "@/components/layout/container";
import { Reveal } from "@/components/animations/reveal";
import { SplitText } from "@/components/animations/split-text";
import { Magnetic } from "@/components/animations/magnetic";
import { Button } from "@/components/ui/button";
import { cn, pad } from "@/lib/utils";

export type PageHeroMeta = { label: string; value: string };

type PageHeroProps = {
  eyebrow: string;
  /** Words wrapped in *asterisks* render as serif-italic accents. */
  title: string;
  lead?: string;
  /** Second paragraph, set smaller — used where the argument needs a beat more. */
  detail?: string;
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string };
  /** Numbered index strip along the bottom edge. */
  meta?: PageHeroMeta[];
  /** Faint photograph behind the grid. Omit for a purely typographic hero. */
  image?: { src: string; alt: string };
  /** Rendered in the right-hand column on wide screens. */
  aside?: ReactNode;
  /** Tightens the vertical rhythm for shorter pages (legal, 404). */
  size?: "sm" | "md" | "lg";
  className?: string;
};

const sizes = {
  sm: "pt-32 pb-16 sm:pt-40 sm:pb-20",
  md: "pt-32 pb-20 sm:pt-40 sm:pb-24 lg:pt-44 lg:pb-28",
  lg: "pt-32 pb-24 sm:pt-40 sm:pb-32 lg:pt-48 lg:pb-36",
} as const;

/**
 * The opening section of every page other than the homepage. It deliberately
 * shares the homepage's dark register and grid ambience but never its layout —
 * pages vary the composition through `aside`, `meta` and `image`.
 */
export function PageHero({
  eyebrow,
  title,
  lead,
  detail,
  primary,
  secondary,
  meta,
  image,
  aside,
  size = "md",
  className,
}: PageHeroProps) {
  return (
    <section
      className={cn(
        "on-dark relative isolate overflow-hidden bg-steel-950 text-steel-100",
        className,
      )}
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        {/* Photography here is texture, not subject: heavily desaturated and
            veiled so it never competes with the headline. */}
        {image ? (
          <>
            <Image
              src={image.src}
              alt=""
              fill
              priority
              sizes="100vw"
              className="object-cover opacity-[0.11] grayscale"
            />
            <div className="absolute inset-0 bg-steel-950/55" />
          </>
        ) : null}
        <div className="grid-blueprint mask-fade-b absolute inset-0 opacity-70" />
        <div className="absolute inset-0 bg-[radial-gradient(62%_56%_at_74%_22%,rgba(112,214,209,0.15),transparent_68%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(46%_44%_at_4%_92%,rgba(107,142,173,0.13),transparent_70%)]" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-linear-to-b from-transparent to-steel-950" />
      </div>

      <Container className={cn("relative", sizes[size])}>
        <div
          className={cn(
            "grid gap-y-12",
            aside && "lg:grid-cols-12 lg:gap-x-12",
          )}
        >
          <div className={cn(aside && "lg:col-span-7")}>
            <Reveal as="p" variant="fade" className="eyebrow text-brand-400">
              {eyebrow}
            </Reveal>

            <SplitText
              as="h1"
              delay={0.1}
              text={title}
              className={cn(
                "mt-7 text-white",
                size === "sm"
                  ? "max-w-3xl text-display-md"
                  : "max-w-4xl text-display-lg",
              )}
            />

            {lead ? (
              <Reveal
                as="p"
                variant="fade"
                delay={0.42}
                className="mt-8 max-w-2xl text-lg leading-relaxed text-steel-300 sm:text-xl"
              >
                {lead}
              </Reveal>
            ) : null}

            {detail ? (
              <Reveal
                as="p"
                variant="fade"
                delay={0.5}
                className="mt-5 max-w-2xl leading-relaxed text-steel-400"
              >
                {detail}
              </Reveal>
            ) : null}

            {primary || secondary ? (
              <Reveal
                variant="fade"
                delay={0.58}
                className="mt-11 flex flex-col items-start gap-4 sm:flex-row sm:items-center"
              >
                {primary ? (
                  <Magnetic strength={7}>
                    <Button asChild variant="brand" size="lg" withArrow>
                      <Link href={primary.href}>{primary.label}</Link>
                    </Button>
                  </Magnetic>
                ) : null}
                {secondary ? (
                  <Button asChild variant="outlineDark" size="lg">
                    <Link href={secondary.href}>{secondary.label}</Link>
                  </Button>
                ) : null}
              </Reveal>
            ) : null}
          </div>

          {aside ? (
            <Reveal variant="fade" delay={0.3} className="lg:col-span-5">
              {aside}
            </Reveal>
          ) : null}
        </div>

        {meta?.length ? (
          <Reveal variant="fade" delay={0.66} className="mt-16 sm:mt-20">
            <div className="rule-hairline-dark" />
            {/* Two up until there is genuinely room for four — at tablet
                widths the longer labels wrap and break the baseline. */}
            <dl className="grid grid-cols-2 gap-x-8 gap-y-7 pt-7 lg:grid-cols-4">
              {meta.map((item, i) => (
                <div key={item.label} className="flex gap-3">
                  <span
                    aria-hidden
                    className="font-mono text-[0.625rem] text-brand-400/70"
                  >
                    {pad(i + 1)}
                  </span>
                  <div>
                    <dt className="text-[0.8125rem] text-steel-500">
                      {item.label}
                    </dt>
                    <dd className="mt-1 text-[0.9375rem] font-medium text-steel-100">
                      {item.value}
                    </dd>
                  </div>
                </div>
              ))}
            </dl>
          </Reveal>
        ) : null}
      </Container>
    </section>
  );
}

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Container } from "@/components/layout/container";
import { Reveal } from "@/components/animations/reveal";
import { SplitText } from "@/components/animations/split-text";

const tones = {
  light: "bg-canvas text-ink",
  muted: "bg-canvas-muted text-ink",
  dark: "on-dark bg-steel-950 text-steel-100",
  /** Slightly lifted dark, used to separate two adjacent dark sections. */
  darker: "on-dark bg-[#070c16] text-steel-100",
} as const;

const spacing = {
  none: "",
  sm: "py-16 sm:py-20",
  md: "py-20 sm:py-28",
  lg: "py-24 sm:py-32 lg:py-40",
  xl: "py-28 sm:py-40 lg:py-52",
} as const;

type SectionProps = {
  id?: string;
  tone?: keyof typeof tones;
  spacing?: keyof typeof spacing;
  className?: string;
  children: ReactNode;
};

export function Section({
  id,
  tone = "light",
  spacing: pad = "lg",
  className,
  children,
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn("relative isolate", tones[tone], spacing[pad], className)}
    >
      {children}
    </section>
  );
}

type SectionHeaderProps = {
  eyebrow?: string;
  /** Words wrapped in *asterisks* render as serif-italic accents. */
  title: string;
  lead?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
  /** Rendered opposite the title on wide screens (e.g. a link or CTA). */
  aside?: ReactNode;
  as?: "h1" | "h2" | "h3";
  size?: "md" | "lg";
  className?: string;
};

export function SectionHeader({
  eyebrow,
  title,
  lead,
  align = "left",
  tone = "light",
  aside,
  as = "h2",
  size = "md",
  className,
}: SectionHeaderProps) {
  const isDark = tone === "dark";

  return (
    <div
      className={cn(
        "flex flex-col gap-8",
        aside && "lg:flex-row lg:items-end lg:justify-between lg:gap-16",
        className,
      )}
    >
      <div
        className={cn(
          "flex flex-col",
          align === "center" && "mx-auto max-w-3xl text-center items-center",
          aside && "lg:max-w-2xl",
        )}
      >
        {eyebrow ? (
          <Reveal as="p" className={cn("eyebrow mb-6", isDark ? "text-brand-400" : "text-brand-700")}>
            {eyebrow}
          </Reveal>
        ) : null}

        <SplitText
          as={as}
          text={title}
          className={cn(
            size === "lg" ? "text-display-lg" : "text-display-md",
            isDark ? "text-white" : "text-ink",
          )}
        />

        {lead ? (
          <Reveal
            as="p"
            delay={0.12}
            className={cn(
              "mt-7 max-w-2xl text-lg leading-relaxed sm:text-xl",
              isDark ? "text-steel-300" : "text-ink-soft",
            )}
          >
            {lead}
          </Reveal>
        ) : null}
      </div>

      {aside ? (
        <Reveal delay={0.18} className="shrink-0">
          {aside}
        </Reveal>
      ) : null}
    </div>
  );
}

/** Section wrapper that also lays out the standard header + body rhythm. */
export function SectionBody({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return <div className={cn("mt-16 sm:mt-20", className)}>{children}</div>;
}

export { Container };

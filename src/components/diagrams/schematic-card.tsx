import type { ReactNode } from "react";
import { cn, pad } from "@/lib/utils";
import { Reveal } from "@/components/animations/reveal";
import type { DiagramTone } from "@/components/diagrams/kit";

type SchematicCardProps = {
  index: number;
  title: string;
  /** Accent micro-line: what the pattern does in three or four words. */
  signal: string;
  /** The situation the pattern answers. */
  use: string;
  diagram: ReactNode;
  tone?: DiagramTone;
  delay?: number;
  className?: string;
  children?: ReactNode;
};

/**
 * A card whose lower half is a drawing. Numbered like a plate in a drawing set,
 * with the schematic in a recessed panel so the diagram reads as an exhibit
 * rather than as decoration behind the text.
 */
export function SchematicCard({
  index,
  title,
  signal,
  use,
  diagram,
  tone = "light",
  delay = 0,
  className,
  children,
}: SchematicCardProps) {
  const dark = tone === "dark";

  return (
    <Reveal
      as="article"
      delay={delay}
      className={cn(
        "group/plate flex h-full flex-col overflow-hidden rounded-3xl border transition-[border-color,box-shadow] duration-500",
        dark
          ? "border-white/10 bg-white/[0.025] hover:border-brand-400/30"
          : "border-steel-950/8 bg-white hover:border-steel-950/16 hover:shadow-elevate",
        className,
      )}
    >
      <div className="flex flex-col gap-3 p-6 sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <span
            className={cn(
              "rounded-md border px-1.5 py-1 font-mono text-[0.625rem] leading-none",
              dark
                ? "border-brand-400/25 text-brand-400"
                : "border-brand-700/20 text-brand-700",
            )}
          >
            {pad(index)}
          </span>
          <span
            className={cn(
              "eyebrow text-right",
              dark ? "text-brand-400" : "text-brand-700",
            )}
          >
            {signal}
          </span>
        </div>

        <h3
          className={cn(
            "text-[1.0625rem] leading-snug font-medium sm:text-lg",
            dark ? "text-white" : "text-ink",
          )}
        >
          {title}
        </h3>

        <p className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
          <span
            className={cn(
              "font-mono text-[0.625rem] tracking-[0.14em] uppercase",
              dark ? "text-steel-500" : "text-steel-500",
            )}
          >
            Use
          </span>
          <span
            className={cn(
              "text-[0.875rem] leading-relaxed",
              dark ? "text-steel-300" : "text-ink-soft",
            )}
          >
            {use}
          </span>
        </p>

        {children}
      </div>

      {/* Recessed plate. The diagram sits on the blueprint field, pinned to the
          bottom so cards of unequal copy length still align on the drawing. */}
      <div
        className={cn(
          "relative mt-auto border-t p-5 sm:p-6",
          dark
            ? "border-white/10 bg-steel-950/60"
            : "border-steel-950/8 bg-canvas-muted",
        )}
      >
        <div
          aria-hidden
          className={cn(
            "absolute inset-0",
            dark ? "grid-blueprint opacity-50" : "grid-blueprint-light opacity-70",
          )}
        />
        <div className="relative">{diagram}</div>
      </div>
    </Reveal>
  );
}

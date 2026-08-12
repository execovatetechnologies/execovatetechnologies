import { cva, type VariantProps } from "class-variance-authority";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const badge = cva(
  "inline-flex items-center gap-2 rounded-full border font-mono text-[0.6875rem] font-medium tracking-[0.14em] uppercase",
  {
    variants: {
      tone: {
        light: "border-steel-950/12 bg-white text-ink-soft",
        muted: "border-steel-950/10 bg-steel-950/[0.04] text-ink-soft",
        dark: "border-white/15 bg-white/[0.06] text-steel-200",
        brand: "border-brand-400/35 bg-brand-400/10 text-brand-700",
        brandDark: "border-brand-400/30 bg-brand-400/10 text-brand-300",
      },
      size: {
        sm: "px-2.5 py-1",
        md: "px-3.5 py-1.5",
      },
    },
    defaultVariants: { tone: "light", size: "md" },
  },
);

type BadgeProps = VariantProps<typeof badge> & {
  className?: string;
  /** Small leading status dot. */
  dot?: boolean;
  children: ReactNode;
};

export function Badge({ tone, size, dot, className, children }: BadgeProps) {
  return (
    <span className={cn(badge({ tone, size }), className)}>
      {dot ? (
        <span aria-hidden className="relative flex size-1.5">
          <span className="absolute inset-0 animate-ping rounded-full bg-brand-400 opacity-70" />
          <span className="relative size-1.5 rounded-full bg-brand-400" />
        </span>
      ) : null}
      {children}
    </span>
  );
}

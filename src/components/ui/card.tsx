import { cva, type VariantProps } from "class-variance-authority";
import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const card = cva(
  [
    "group/card relative isolate flex flex-col overflow-hidden",
    "transition-[transform,border-color,background-color,box-shadow] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
  ],
  {
    variants: {
      tone: {
        light: "border border-steel-950/8 bg-white",
        muted: "border border-steel-950/8 bg-canvas-muted",
        dark: "border border-white/8 bg-white/[0.03]",
        /** Nearly invisible until hovered — used in dense grids. */
        bare: "border-t border-steel-950/10 bg-transparent",
        bareDark: "border-t border-white/10 bg-transparent",
      },
      radius: {
        none: "rounded-none",
        md: "rounded-2xl",
        lg: "rounded-3xl",
        xl: "rounded-4xl",
      },
      interactive: {
        true: "",
        false: "",
      },
    },
    compoundVariants: [
      {
        interactive: true,
        tone: "light",
        class: "hover:-translate-y-1 hover:border-steel-950/14 hover:shadow-elevate",
      },
      {
        interactive: true,
        tone: "muted",
        class: "hover:-translate-y-1 hover:border-steel-950/14 hover:bg-white hover:shadow-elevate",
      },
      {
        interactive: true,
        tone: "dark",
        class: "hover:-translate-y-1 hover:border-brand-400/30 hover:bg-white/[0.06]",
      },
      { interactive: true, tone: "bare", class: "hover:border-brand-600/50" },
      { interactive: true, tone: "bareDark", class: "hover:border-brand-400/50" },
    ],
    defaultVariants: { tone: "light", radius: "lg", interactive: false },
  },
);

type CardProps = VariantProps<typeof card> & {
  className?: string;
  children: ReactNode;
};

export function Card({ tone, radius, interactive, className, children }: CardProps) {
  return (
    <div className={cn(card({ tone, radius, interactive }), className)}>{children}</div>
  );
}

const iconTile = cva(
  "inline-flex shrink-0 items-center justify-center rounded-xl transition-colors duration-400",
  {
    variants: {
      tone: {
        light:
          "bg-steel-950/[0.04] text-steel-700 group-hover/card:bg-brand-400/15 group-hover/card:text-brand-700",
        dark: "bg-white/[0.06] text-brand-300 group-hover/card:bg-brand-400/18 group-hover/card:text-brand-200",
        brand: "bg-brand-400/14 text-brand-700",
        brandDark: "bg-brand-400/14 text-brand-300",
      },
      size: {
        sm: "size-9 [&>svg]:size-4",
        md: "size-11 [&>svg]:size-[1.15rem]",
        lg: "size-14 [&>svg]:size-6",
      },
    },
    defaultVariants: { tone: "light", size: "md" },
  },
);

type IconTileProps = VariantProps<typeof iconTile> & {
  icon: LucideIcon;
  className?: string;
};

export function IconTile({ icon: Icon, tone, size, className }: IconTileProps) {
  return (
    <span aria-hidden className={cn(iconTile({ tone, size }), className)}>
      <Icon strokeWidth={1.6} />
    </span>
  );
}

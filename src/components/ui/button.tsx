import { Slot, Slottable } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { ArrowRight } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

const button = cva(
  [
    "group/btn relative isolate inline-flex items-center justify-center gap-2.5",
    "overflow-hidden rounded-full font-medium whitespace-nowrap",
    "transition-[color,background-color,border-color,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
    "disabled:pointer-events-none disabled:opacity-50",
  ],
  {
    variants: {
      variant: {
        /** Default action on light surfaces. */
        primary: "bg-steel-950 text-white hover:text-brand-200",
        /** Teal accent — reserved for the single most important CTA on a screen. */
        brand: "bg-brand-400 text-steel-950 hover:bg-brand-300",
        /** Default action on dark surfaces. */
        light: "bg-white text-steel-950 hover:bg-brand-100",
        outline:
          "border border-steel-950/15 text-ink hover:border-steel-950/40 hover:bg-steel-950/[0.03]",
        outlineDark:
          "border border-white/20 text-white hover:border-brand-400/60 hover:bg-white/[0.06]",
        ghost: "text-ink hover:bg-steel-950/[0.05]",
        ghostDark: "text-steel-200 hover:bg-white/[0.07] hover:text-white",
      },
      size: {
        sm: "h-10 px-4 text-[0.8125rem]",
        md: "h-12 px-6 text-sm",
        lg: "h-14 px-8 text-[0.9375rem]",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

/** Variants whose hover sweep must be light rather than dark. */
const LIGHT_SWEEP = new Set(["primary", "outlineDark", "ghostDark"]);

type ButtonProps = ComponentProps<"button"> &
  VariantProps<typeof button> & {
    asChild?: boolean;
    /** Appends a trailing arrow that translates on hover. */
    withArrow?: boolean;
    children: ReactNode;
  };

export function Button({
  className,
  variant = "primary",
  size,
  asChild = false,
  withArrow = false,
  children,
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot : "button";
  const lightSweep = LIGHT_SWEEP.has(variant ?? "primary");

  return (
    <Comp className={cn(button({ variant, size }), className)} {...props}>
      {/* Hover sweep: a wash that grows from the bottom edge. Purely
          decorative, and behind the label via the negative z-index. */}
      <span
        aria-hidden
        className={cn(
          "pointer-events-none absolute inset-0 -z-10 translate-y-full rounded-full",
          "transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
          "group-hover/btn:translate-y-0",
          lightSweep
            ? "bg-linear-to-t from-white/20 to-white/5"
            : "bg-linear-to-t from-steel-950/12 to-steel-950/0",
        )}
      />

      {/* `Slottable` marks which child the slotted element should merge with,
          so the sweep and the arrow render inside it rather than beside it. */}
      {asChild ? <Slottable>{children}</Slottable> : children}

      {withArrow ? (
        <ArrowRight
          aria-hidden
          className="size-4 shrink-0 transition-transform duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/btn:translate-x-1"
        />
      ) : null}
    </Comp>
  );
}

export { button as buttonVariants };

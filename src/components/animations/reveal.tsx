import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/utils";

type RevealVariant = "fade-up" | "fade" | "scale-in";

type RevealProps = {
  as?: ElementType;
  variant?: RevealVariant;
  /** Seconds added on top of the batch stagger. */
  delay?: number;
  className?: string;
  children: ReactNode;
};

/**
 * Declares a scroll reveal without shipping any JavaScript. `ScrollReveal`
 * picks the element up by attribute and animates it, so this stays a Server
 * Component and the content is always in the HTML for crawlers.
 */
export function Reveal({
  as: Tag = "div",
  variant = "fade-up",
  delay,
  className,
  children,
}: RevealProps) {
  return (
    <Tag
      data-animate={variant}
      data-reveal-delay={delay}
      className={className}
    >
      {children}
    </Tag>
  );
}

/**
 * Masked single-line reveal: the inner span slides up out of a clipped box.
 * Use for short one-line items such as list rows or numerals.
 */
export function RevealLine({
  as: Tag = "div",
  delay,
  className,
  children,
}: Omit<RevealProps, "variant">) {
  return (
    <Tag
      data-animate="clip-up"
      data-reveal-delay={delay}
      className={cn("overflow-hidden", className)}
    >
      <span className="block">{children}</span>
    </Tag>
  );
}

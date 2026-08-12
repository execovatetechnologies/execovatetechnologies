import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

type TextLinkProps = ComponentProps<typeof Link> & {
  tone?: "light" | "dark";
  /** Trailing diagonal arrow that lifts on hover. */
  arrow?: boolean;
};

/**
 * Inline link with an underline that wipes in from the left rather than simply
 * appearing — the recurring link treatment across the site.
 */
export function TextLink({
  tone = "light",
  arrow = true,
  className,
  children,
  ...props
}: TextLinkProps) {
  return (
    <Link
      className={cn(
        "group/link inline-flex items-center gap-1.5 text-sm font-medium transition-colors duration-300",
        tone === "dark"
          ? "text-brand-300 hover:text-brand-200"
          : "text-brand-700 hover:text-brand-800",
        className,
      )}
      {...props}
    >
      <span className="relative">
        {children}
        <span
          aria-hidden
          className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-current transition-transform duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/link:scale-x-100"
        />
      </span>
      {arrow ? (
        <ArrowUpRight
          aria-hidden
          className="size-4 shrink-0 transition-transform duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
        />
      ) : null}
    </Link>
  );
}

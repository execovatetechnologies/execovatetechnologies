import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/utils";

const widths = {
  /** Editorial measure for long-form prose. */
  prose: "max-w-[45rem]",
  narrow: "max-w-4xl",
  default: "max-w-[82.5rem]",
  wide: "max-w-[96rem]",
  full: "max-w-none",
} as const;

type ContainerProps = {
  as?: ElementType;
  width?: keyof typeof widths;
  className?: string;
  children: ReactNode;
};

export function Container({
  as: Tag = "div",
  width = "default",
  className,
  children,
}: ContainerProps) {
  return (
    <Tag className={cn("mx-auto w-full px-5 sm:px-8 lg:px-12", widths[width], className)}>
      {children}
    </Tag>
  );
}

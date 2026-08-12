import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ParallaxMedia } from "@/components/animations/parallax-media";
import { Badge } from "@/components/ui/badge";
import type { CaseStudy } from "@/data/case-studies";
import { cn } from "@/lib/utils";

/**
 * Compact case-study entry used in teasers and in the "further reading" rail.
 * The index page uses a full editorial row instead — see `CaseStudyRow`.
 */
export function CaseStudyCard({
  study,
  tone = "light",
  className,
}: {
  study: CaseStudy;
  tone?: "light" | "dark";
  className?: string;
}) {
  const dark = tone === "dark";

  return (
    <Link
      href={`/case-studies/${study.slug}`}
      className={cn(
        "group/case flex flex-col overflow-hidden rounded-3xl border transition-colors duration-500",
        dark
          ? "border-white/10 bg-white/[0.03] hover:border-brand-400/30 hover:bg-white/[0.06]"
          : "border-steel-950/8 bg-white hover:border-steel-950/16 hover:shadow-elevate",
        className,
      )}
    >
      <ParallaxMedia
        src={study.image}
        alt=""
        strength={0.08}
        sizes="(min-width: 1024px) 30vw, 100vw"
        className="aspect-[16/10] shrink-0"
        imageClassName="transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/case:scale-[1.04]"
        overlay="soft"
      />

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <div className="flex items-center gap-2.5">
          <Badge tone={dark ? "dark" : "muted"} size="sm">
            {study.sector}
          </Badge>
          {study.placeholder ? (
            <span
              className={cn(
                "font-mono text-[0.625rem] tracking-[0.12em] uppercase",
                dark ? "text-steel-500" : "text-ink-soft/60",
              )}
            >
              Representative
            </span>
          ) : null}
        </div>

        <h3
          className={cn(
            "mt-5 text-[1.0625rem] leading-snug font-medium",
            dark ? "text-white" : "text-ink",
          )}
        >
          {study.title}
        </h3>

        <p
          className={cn(
            "mt-3 text-[0.875rem] leading-relaxed",
            dark ? "text-steel-300" : "text-ink-soft",
          )}
        >
          {study.summary}
        </p>

        <span
          className={cn(
            "mt-6 inline-flex items-center gap-1.5 pt-1 text-[0.8125rem] font-medium",
            dark ? "text-brand-300" : "text-brand-700",
          )}
        >
          Read the engagement
          <ArrowUpRight
            aria-hidden
            className="size-3.5 transition-transform duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/case:-translate-y-0.5 group-hover/case:translate-x-0.5"
          />
        </span>
      </div>
    </Link>
  );
}

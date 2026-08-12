import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Insight } from "@/data/insights";
import { formatDate, pad } from "@/lib/utils";

/**
 * Editorial index row. The thumbnail is small and the type carries the row —
 * a page of equal-sized image cards would read as a blog template.
 */
export function InsightRow({ insight, index }: { insight: Insight; index: number }) {
  return (
    <article className="group/row border-t border-steel-950/10 last:border-b">
      <Link
        href={`/insights/${insight.slug}`}
        className="grid items-start gap-x-8 gap-y-5 py-8 sm:grid-cols-12"
      >
        <div className="flex items-center gap-4 sm:col-span-2 sm:flex-col sm:items-start sm:gap-3">
          <span className="font-mono text-[0.6875rem] text-brand-700/70">
            {pad(index + 1)}
          </span>
          <time
            dateTime={insight.date}
            className="text-[0.8125rem] text-ink-soft/70"
          >
            {formatDate(insight.date)}
          </time>
        </div>

        <div className="sm:col-span-7">
          <p className="eyebrow text-steel-500">{insight.category}</p>
          <h2 className="mt-3.5 text-title-2xs leading-snug font-medium text-ink transition-colors duration-300 group-hover/row:text-brand-700">
            {insight.title}
          </h2>
          <p className="mt-3 max-w-2xl text-[0.9375rem] leading-relaxed text-ink-soft">
            {insight.excerpt}
          </p>
          <span className="mt-5 inline-flex items-center gap-1.5 text-[0.8125rem] font-medium text-brand-700">
            {insight.readingMinutes} min read
            <ArrowUpRight
              aria-hidden
              className="size-3.5 transition-transform duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/row:-translate-y-0.5 group-hover/row:translate-x-0.5"
            />
          </span>
        </div>

        <div className="relative aspect-16/10 overflow-hidden rounded-xl sm:col-span-3">
          <Image
            src={insight.image}
            alt=""
            fill
            sizes="(min-width: 640px) 22vw, 100vw"
            className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/row:scale-[1.05]"
          />
        </div>
      </Link>
    </article>
  );
}

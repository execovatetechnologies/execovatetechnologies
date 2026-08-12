import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { MegaColumn, MegaFeature, NavItem, NavLink } from "@/data/navigation";
import { cn } from "@/lib/utils";

type MegaPanelProps = {
  item: Extract<NavItem, { kind: "mega" }>;
  onNavigate: () => void;
};

/**
 * Content of an open mega menu. Rendered inside the shared morphing panel, so
 * it owns layout only — never positioning, height or animation.
 */
export function MegaPanel({ item, onNavigate }: MegaPanelProps) {
  const isGrid = item.layout === "grid";

  return (
    <div className="grid gap-x-12 gap-y-10 lg:grid-cols-12">
      <div className={cn(item.feature ? "lg:col-span-8 xl:col-span-9" : "lg:col-span-12")}>
        {item.intro ? (
          <div className="mb-9 flex max-w-2xl flex-col gap-2">
            <h2 className="text-[1.0625rem] font-medium tracking-[-0.015em] text-ink">
              {item.intro.title}
            </h2>
            <p className="text-sm leading-relaxed text-ink-soft">
              {item.intro.description}
            </p>
          </div>
        ) : null}

        {isGrid ? (
          <ul className="grid gap-1 sm:grid-cols-2 xl:grid-cols-3">
            {item.columns[0]?.links.map((link) => (
              <li key={link.href}>
                <MegaLink link={link} onNavigate={onNavigate} />
              </li>
            ))}
          </ul>
        ) : (
          <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 xl:grid-cols-4">
            {item.columns.map((column) => (
              <MegaColumnBlock
                key={column.href}
                column={column}
                onNavigate={onNavigate}
              />
            ))}
          </div>
        )}
      </div>

      {item.feature ? (
        <aside className="flex flex-col gap-5 lg:col-span-4 xl:col-span-3">
          <FeatureCard feature={item.feature} onNavigate={onNavigate} />

          {item.footerLinks?.length ? (
            <ul className="flex flex-col">
              {item.footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={onNavigate}
                    className="group/foot flex items-center justify-between gap-3 border-t border-steel-950/8 py-3 text-[0.8125rem] font-medium text-ink-soft transition-colors duration-300 hover:text-brand-700"
                  >
                    {link.label}
                    <ArrowRight
                      aria-hidden
                      className="size-3.5 -translate-x-1 opacity-0 transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/foot:translate-x-0 group-hover/foot:opacity-100"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          ) : null}
        </aside>
      ) : null}
    </div>
  );
}

function MegaColumnBlock({
  column,
  onNavigate,
}: {
  column: MegaColumn;
  onNavigate: () => void;
}) {
  const Icon = column.icon;

  return (
    <div className="flex flex-col">
      <Link
        href={column.href}
        onClick={onNavigate}
        className="group/col mb-4 flex flex-col gap-2 border-b border-steel-950/8 pb-4"
      >
        <span className="flex items-center gap-2.5">
          {Icon ? (
            <Icon
              aria-hidden
              strokeWidth={1.6}
              className="size-4 shrink-0 text-brand-700"
            />
          ) : null}
          <span className="text-[0.9375rem] font-medium tracking-[-0.01em] text-ink transition-colors duration-300 group-hover/col:text-brand-700">
            {column.title}
          </span>
        </span>
        {column.eyebrow ? (
          <span className="eyebrow text-[0.625rem] text-steel-400">{column.eyebrow}</span>
        ) : null}
      </Link>

      <ul className="flex flex-col gap-0.5">
        {column.links.map((link) => (
          <li key={link.href}>
            <MegaLink link={link} onNavigate={onNavigate} compact />
          </li>
        ))}
      </ul>
    </div>
  );
}

function MegaLink({
  link,
  onNavigate,
  compact = false,
}: {
  link: NavLink;
  onNavigate: () => void;
  compact?: boolean;
}) {
  const Icon = link.icon;

  return (
    <Link
      href={link.href}
      onClick={onNavigate}
      className={cn(
        "group/item relative flex items-start gap-3 rounded-xl transition-colors duration-300",
        "hover:bg-steel-950/[0.035]",
        compact ? "px-2.5 py-2" : "p-3",
      )}
    >
      {Icon ? (
        <span
          aria-hidden
          className={cn(
            "mt-0.5 flex shrink-0 items-center justify-center rounded-lg transition-colors duration-300",
            "bg-steel-950/[0.05] text-steel-600",
            "group-hover/item:bg-brand-400/18 group-hover/item:text-brand-700",
            compact ? "size-7" : "size-9",
          )}
        >
          <Icon strokeWidth={1.6} className={compact ? "size-3.5" : "size-4"} />
        </span>
      ) : null}

      <span className="flex min-w-0 flex-col gap-0.5">
        <span className="flex items-center gap-1.5 text-[0.875rem] font-medium text-ink transition-colors duration-300 group-hover/item:text-brand-800">
          {link.label}
          <ArrowUpRight
            aria-hidden
            className="size-3 shrink-0 -translate-x-0.5 opacity-0 transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/item:translate-x-0 group-hover/item:opacity-100"
          />
        </span>
        {link.description ? (
          <span className="text-[0.75rem] leading-snug text-steel-500">
            {link.description}
          </span>
        ) : null}
      </span>
    </Link>
  );
}

function FeatureCard({
  feature,
  onNavigate,
}: {
  feature: MegaFeature;
  onNavigate: () => void;
}) {
  return (
    <Link
      href={feature.href}
      onClick={onNavigate}
      className="group/feature relative isolate flex min-h-[15rem] flex-col justify-end overflow-hidden rounded-2xl bg-steel-950 p-6"
    >
      <Image
        src={feature.image}
        alt=""
        fill
        sizes="(min-width: 1024px) 24rem, 100vw"
        className="object-cover opacity-35 transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/feature:scale-105 group-hover/feature:opacity-45"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-linear-to-t from-steel-950 via-steel-950/75 to-steel-950/25"
      />

      <div className="relative flex flex-col gap-2.5">
        <span className="eyebrow text-brand-400">{feature.eyebrow}</span>
        <h3 className="text-[1.0625rem] font-medium tracking-[-0.015em] text-white">
          {feature.title}
        </h3>
        <p className="text-[0.8125rem] leading-relaxed text-steel-300">
          {feature.description}
        </p>
        <span className="mt-2 inline-flex items-center gap-1.5 text-[0.8125rem] font-medium text-brand-300">
          {feature.cta}
          <ArrowRight
            aria-hidden
            className="size-3.5 transition-transform duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/feature:translate-x-1"
          />
        </span>
      </div>
    </Link>
  );
}

import Link from "next/link";
import type { Industry } from "@/data/industries";
import { pad } from "@/lib/utils";

/**
 * Sticky index of sectors. Anchor links rather than a client-side tablist,
 * because on this page the content for every sector is present in the document
 * — which is also what we want the crawler to see.
 */
export function SectorRail({ sectors }: { sectors: Industry[] }) {
  return (
    <nav aria-label="Sectors" className="lg:sticky lg:top-28">
      <p className="eyebrow text-brand-700">Sectors</p>

      <ul className="mt-6 -ml-2">
        {sectors.map((sector, i) => (
          <li key={sector.slug}>
            <Link
              href={`#${sector.slug}`}
              className="group flex items-baseline gap-3 rounded-lg px-2 py-2.5 transition-colors duration-300 hover:bg-steel-950/[0.04]"
            >
              <span className="font-mono text-[0.625rem] text-steel-400 transition-colors group-hover:text-brand-700">
                {pad(i + 1)}
              </span>
              <span className="text-[0.9375rem] leading-snug text-ink-soft transition-colors group-hover:text-ink">
                {sector.name}
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <p className="mt-8 max-w-[16rem] border-t border-steel-950/8 pt-6 text-[0.8125rem] leading-relaxed text-ink-soft/80">
        Not listed? The constraints usually rhyme with one of these. Tell us the
        process and we will say whether we have worked on its equivalent.
      </p>
    </nav>
  );
}

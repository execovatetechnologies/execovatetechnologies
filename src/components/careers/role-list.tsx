import { Plus } from "lucide-react";
import { Reveal } from "@/components/animations/reveal";
import { openRoles } from "@/data/careers";
import { site } from "@/lib/site";
import { pad } from "@/lib/utils";

/**
 * Roles expand in place using native `<details>`: keyboard operable, works
 * without JavaScript, and keeps every requirement in the crawled HTML.
 */
export function RoleList() {
  return (
    <ul>
      {openRoles.map((role, i) => (
        <Reveal
          as="li"
          key={role.slug}
          delay={i * 0.04}
          className="border-t border-steel-950/10 last:border-b"
        >
          <details id={role.slug} className="group/role scroll-mt-24">
            <summary className="flex cursor-pointer list-none items-start gap-5 py-7 outline-none [&::-webkit-details-marker]:hidden">
              <span className="mt-2 font-mono text-[0.6875rem] text-brand-700/70">
                {pad(i + 1)}
              </span>

              <div className="flex-1">
                <h3 className="text-title-2xs leading-snug font-medium text-ink transition-colors duration-300 group-hover/role:text-brand-700">
                  {role.title}
                </h3>

                <ul className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-[0.8125rem] text-ink-soft">
                  <li>{role.discipline}</li>
                  <li aria-hidden className="h-3 w-px bg-steel-950/12" />
                  <li>{role.location}</li>
                  <li aria-hidden className="h-3 w-px bg-steel-950/12" />
                  <li>{role.arrangement}</li>
                  <li aria-hidden className="h-3 w-px bg-steel-950/12" />
                  <li>{role.experience}</li>
                </ul>
              </div>

              <span
                aria-hidden
                className="mt-1 inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-steel-950/12 text-steel-600 transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/role:border-brand-600/50 group-hover/role:text-brand-700 group-open/role:rotate-45"
              >
                <Plus strokeWidth={1.6} className="size-4" />
              </span>
            </summary>

            <div className="grid gap-x-12 gap-y-8 pb-10 sm:grid-cols-12">
              <p className="text-[0.9375rem] leading-relaxed text-ink-soft sm:col-span-12 sm:pl-8 lg:col-span-4 lg:pl-8">
                {role.summary}
              </p>

              <div className="sm:col-span-6 lg:col-span-4">
                <p className="eyebrow text-steel-500">The work</p>
                <ul className="mt-4 space-y-2.5">
                  {role.responsibilities.map((item) => (
                    <li
                      key={item}
                      className="flex gap-2.5 text-[0.875rem] leading-relaxed text-ink-soft"
                    >
                      <span
                        aria-hidden
                        className="mt-2 size-1 shrink-0 rounded-full bg-brand-600"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="sm:col-span-6 lg:col-span-4">
                <p className="eyebrow text-steel-500">What you bring</p>
                <ul className="mt-4 space-y-2.5">
                  {role.requirements.map((item) => (
                    <li
                      key={item}
                      className="flex gap-2.5 text-[0.875rem] leading-relaxed text-ink-soft"
                    >
                      <span
                        aria-hidden
                        className="mt-2 size-1 shrink-0 rounded-full bg-steel-300"
                      />
                      {item}
                    </li>
                  ))}
                </ul>

                <p className="mt-6 text-[0.8125rem] leading-relaxed text-ink-soft/75">
                  Apply by email to{" "}
                  <a
                    href={`mailto:${site.email}?subject=${encodeURIComponent(
                      `Application — ${role.title}`,
                    )}`}
                    className="font-medium text-brand-700 underline decoration-brand-700/30 underline-offset-4 transition-colors hover:text-brand-800"
                  >
                    {site.email}
                  </a>
                  , with anything you have built that you are willing to talk
                  through.
                </p>
              </div>
            </div>
          </details>
        </Reveal>
      ))}
    </ul>
  );
}

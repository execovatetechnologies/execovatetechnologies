import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container, Section, SectionBody, SectionHeader } from "@/components/layout/section";
import { Reveal } from "@/components/animations/reveal";
import { Button } from "@/components/ui/button";
import { IconTile } from "@/components/ui/card";
import { images } from "@/data/images";
import { serviceGroups, type ServiceGroup } from "@/data/services";
import { cn } from "@/lib/utils";

/** A deliberate mosaic rather than five equal cards — the flagship leads. */
const SPANS: Record<string, string> = {
  "enterprise-platforms": "sm:col-span-2 lg:col-span-7",
  "ai-automation": "sm:col-span-2 lg:col-span-5",
  "software-engineering": "sm:col-span-1 lg:col-span-4",
  "cloud-devops": "sm:col-span-1 lg:col-span-4",
  "experience-support": "sm:col-span-2 lg:col-span-4",
};

export function Capabilities() {
  const [flagship, ...rest] = serviceGroups;

  return (
    <Section id="capabilities" tone="light" spacing="lg">
      <Container>
        <SectionHeader
          eyebrow="Capabilities"
          title="Five practices. *One* accountable team."
          lead="Grouped by the job each one does rather than by technology. Most engagements draw on three or four at once, under a single plan and a single owner."
          aside={
            <Button asChild variant="outline" size="md" withArrow>
              <Link href="/services">All services</Link>
            </Button>
          }
        />

        <SectionBody className="grid gap-4 sm:grid-cols-2 lg:grid-cols-12">
          <FlagshipTile group={flagship} />
          {rest.map((group, i) => (
            <PracticeTile key={group.slug} group={group} delay={0.06 + i * 0.05} />
          ))}
        </SectionBody>
      </Container>
    </Section>
  );
}

/** Dark, image-backed, roughly twice the presence of the others. */
function FlagshipTile({ group }: { group: ServiceGroup }) {
  return (
    <Reveal variant="fade" className={cn("on-dark flex", SPANS[group.slug])}>
      <Link
        href={`/services#${group.slug}`}
        className="group/card relative isolate flex w-full flex-col justify-between overflow-hidden rounded-3xl bg-steel-950 p-8 sm:p-10 lg:min-h-[28rem]"
      >
        <Image
          src={images.dataCentre}
          alt=""
          fill
          sizes="(min-width: 1024px) 58vw, 100vw"
          className="-z-20 object-cover opacity-25 transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/card:scale-[1.04]"
        />
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-linear-to-tr from-steel-950 via-steel-950/92 to-steel-950/60"
        />
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-[radial-gradient(72%_62%_at_86%_14%,rgba(112,214,209,0.2),transparent_70%)]"
        />

        <div className="flex items-start justify-between gap-4">
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-400/30 bg-brand-400/10 px-3 py-1.5 font-mono text-[0.6875rem] tracking-[0.14em] text-brand-300 uppercase">
            Flagship practice
          </span>
          <ArrowUpRight
            aria-hidden
            className="size-5 shrink-0 text-steel-400 transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/card:-translate-y-0.5 group-hover/card:translate-x-0.5 group-hover/card:text-brand-300"
          />
        </div>

        <div className="mt-16 lg:mt-0">
          <p className="eyebrow text-brand-400">{group.eyebrow}</p>
          <h3 className="mt-4 max-w-lg text-title-lg font-medium text-white">
            {group.headline}
          </h3>
          <p className="mt-5 max-w-xl leading-relaxed text-steel-300">
            {group.description}
          </p>

          <ul className="mt-8 grid gap-x-8 gap-y-2.5 border-t border-white/10 pt-6 sm:grid-cols-2">
            {group.services.map((service) => (
              <li
                key={service.slug}
                className="flex items-center gap-2.5 text-sm text-steel-200"
              >
                <span aria-hidden className="size-1 shrink-0 rounded-full bg-brand-400" />
                {service.name}
              </li>
            ))}
          </ul>
        </div>
      </Link>
    </Reveal>
  );
}

function PracticeTile({ group, delay }: { group: ServiceGroup; delay: number }) {
  return (
    <Reveal delay={delay} className={cn("flex", SPANS[group.slug])}>
      <Link
        href={`/services#${group.slug}`}
        className="group/card flex w-full flex-col rounded-3xl border border-steel-950/8 bg-canvas-muted p-7 transition-[transform,border-color,background-color,box-shadow] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-steel-950/14 hover:bg-white hover:shadow-elevate sm:p-8"
      >
        <div className="flex items-start justify-between gap-4">
          <IconTile icon={group.icon} tone="light" size="md" />
          <ArrowUpRight
            aria-hidden
            className="size-4 shrink-0 text-steel-400 transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/card:-translate-y-0.5 group-hover/card:translate-x-0.5 group-hover/card:text-brand-600"
          />
        </div>

        <p className="eyebrow mt-7 text-brand-700">{group.name}</p>
        <h3 className="mt-3 text-title-2xs font-medium text-ink">
          {group.headline}
        </h3>
        <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-soft">
          {group.description}
        </p>

        {/* Spacer keeps a minimum gap while pinning the list to the tile foot. */}
        <div aria-hidden className="mt-8 flex-1" />

        <ul className="space-y-2 border-t border-steel-950/8 pt-6">
          {group.services.map((service) => (
            <li
              key={service.slug}
              className="flex items-center gap-2.5 text-[0.8125rem] text-steel-500"
            >
              <span aria-hidden className="size-1 shrink-0 rounded-full bg-brand-500/70" />
              {service.name}
            </li>
          ))}
        </ul>
      </Link>
    </Reveal>
  );
}

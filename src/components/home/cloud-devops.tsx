import Link from "next/link";
import { Container, Section } from "@/components/layout/section";
import { Reveal } from "@/components/animations/reveal";
import { SplitText } from "@/components/animations/split-text";
import { DeliveryPipeline } from "@/components/diagrams/delivery-pipeline";
import { MediaBackdrop } from "@/components/sections/media-backdrop";
import { Button } from "@/components/ui/button";
import { IconTile } from "@/components/ui/card";
import { images } from "@/data/images";
import { findServiceGroup } from "@/data/services";

export function CloudDevOps() {
  const group = findServiceGroup("cloud-devops");
  if (!group) return null;

  return (
    <Section id="cloud-devops" tone="dark" spacing="lg">
      {/* Infrastructure at a whisper, under the usual engineering grid. */}
      <MediaBackdrop src={images.networkGlobe} veil="whisper" desaturate>
        <div className="absolute inset-0 bg-linear-to-b from-steel-950 via-transparent to-steel-950" />
      </MediaBackdrop>

      <Container>
        <div className="grid gap-y-10 lg:grid-cols-12 lg:gap-x-14">
          <div className="lg:col-span-6">
            <Reveal as="p" className="eyebrow mb-6 text-brand-400">
              Cloud &amp; DevOps
            </Reveal>
            <SplitText
              as="h2"
              text="Infrastructure that is *boring* on purpose."
              className="text-display-md text-white"
            />
          </div>

          <div className="lg:col-span-6 lg:pt-4">
            <Reveal as="p" delay={0.1} className="max-w-xl text-lg leading-relaxed text-steel-300">
              {group.description}
            </Reveal>
            <Reveal delay={0.16} className="mt-8">
              <Button asChild variant="outlineDark" size="md" withArrow>
                <Link href="/services#cloud-devops">Cloud &amp; DevOps services</Link>
              </Button>
            </Reveal>
          </div>
        </div>

        {/* --- The pipeline, drawn ----------------------------------------- */}
        <Reveal variant="fade" className="mt-20 sm:mt-24">
          <p className="eyebrow mb-7 text-steel-500">
            Commit to production, without a manual step
          </p>
          <DeliveryPipeline tone="dark" />
        </Reveal>

        {/* --- Services --------------------------------------------------- */}
        <div className="mt-20 grid gap-x-10 gap-y-px sm:grid-cols-2 lg:grid-cols-3">
          {group.services.map((service, i) => (
            <Reveal
              key={service.slug}
              delay={i * 0.05}
              className="group/card border-t border-white/10 pt-6"
            >
              <IconTile icon={service.icon} tone="dark" size="sm" />
              <h3 className="mt-5 text-[1.0625rem] font-medium text-white">
                {service.name}
              </h3>
              <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-steel-400">
                {service.tagline}
              </p>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}

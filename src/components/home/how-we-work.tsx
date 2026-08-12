import Link from "next/link";
import { Container, Section, SectionBody, SectionHeader } from "@/components/layout/section";
import { MediaFrame } from "@/components/sections/media-frame";
import { Button } from "@/components/ui/button";
import { images } from "@/data/images";
import { ProcessJourney } from "@/components/home/process-journey";

export function HowWeWork() {
  return (
    <Section id="how-we-work" tone="light" spacing="lg">
      <Container>
        <SectionHeader
          eyebrow="How we work"
          title="Five stages. Each one has an *exit condition*."
          lead="Programmes fail by moving forward without agreeing what finished looks like. Every stage below states the question it exists to answer and what you physically receive at the end of it."
          aside={
            <Button asChild variant="outline" size="md" withArrow>
              <Link href="/about#how-we-work">Our delivery model</Link>
            </Button>
          }
        />

        <MediaFrame
          src={images.workshop}
          aspect="aspect-16/9 sm:aspect-21/8"
          sizes="100vw"
          caption="Stage one is argument, not architecture. The drawings come after."
          className="mt-14 sm:mt-16"
        />

        <SectionBody>
          <ProcessJourney />
        </SectionBody>
      </Container>
    </Section>
  );
}

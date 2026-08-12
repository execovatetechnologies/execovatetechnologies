import Link from "next/link";
import { Container, Section, SectionBody, SectionHeader } from "@/components/layout/section";
import { Button } from "@/components/ui/button";
import { IndustriesExplorer } from "@/components/home/industries-explorer";

export function Industries() {
  return (
    <Section id="industries" tone="darker" spacing="lg">
      <Container>
        <SectionHeader
          eyebrow="Industries"
          title="The problem is *sector-specific*. So is the answer."
          lead="Select an industry to see where transformation usually pays back first, and which systems tend to be involved."
          tone="dark"
          aside={
            <Button asChild variant="outlineDark" size="md" withArrow>
              <Link href="/industries">All industries</Link>
            </Button>
          }
        />

        <SectionBody>
          <IndustriesExplorer />
        </SectionBody>
      </Container>
    </Section>
  );
}

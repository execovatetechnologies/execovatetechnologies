import { Hero } from "@/components/home/hero";
import { Outcomes } from "@/components/home/outcomes";
import { TechStrip } from "@/components/home/tech-strip";
import { Positioning } from "@/components/home/positioning";
import { Capabilities } from "@/components/home/capabilities";
import { EnterprisePlatforms } from "@/components/home/enterprise-platforms";
import { AiAutomation } from "@/components/home/ai-automation";
import { SoftwareEngineering } from "@/components/home/software-engineering";
import { CloudDevOps } from "@/components/home/cloud-devops";
import { Industries } from "@/components/home/industries";
import { HowWeWork } from "@/components/home/how-we-work";
import { Proof } from "@/components/home/proof";
import { CaseStudiesPreview } from "@/components/home/case-studies-preview";
import { WhyExecovate } from "@/components/home/why-execovate";
import { TechnologyEcosystem } from "@/components/home/technology-ecosystem";
import { Commitments } from "@/components/home/commitments";
import { Cta } from "@/components/sections/cta";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Outcomes />
      <TechStrip />
      <Positioning />
      <Capabilities />
      <EnterprisePlatforms />
      <AiAutomation />
      <SoftwareEngineering />
      <CloudDevOps />
      <Industries />
      <HowWeWork />
      <Proof />
      <CaseStudiesPreview />
      <WhyExecovate />
      <TechnologyEcosystem />
      <Commitments />
      <Cta />
    </>
  );
}

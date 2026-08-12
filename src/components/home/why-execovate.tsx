import { Container, Section } from "@/components/layout/section";
import { Reveal } from "@/components/animations/reveal";
import { SplitText } from "@/components/animations/split-text";
import { MediaFrame } from "@/components/sections/media-frame";
import { differentiators, positioning } from "@/data/company";
import { images } from "@/data/images";
import { pad } from "@/lib/utils";

export function WhyExecovate() {
  return (
    <Section id="why-execovate" tone="dark" spacing="lg">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(52%_44%_at_78%_0%,rgba(112,214,209,0.13),transparent_68%)]"
      />

      <Container>
        <div className="grid gap-y-12 lg:grid-cols-12 lg:gap-x-14">
          <div className="lg:col-span-5">
            <Reveal as="p" className="eyebrow mb-6 text-brand-400">
              Why Execovate
            </Reveal>
            <SplitText
              as="h2"
              text="A partner who can read a *balance sheet* and a stack trace."
              className="text-display-md text-white"
            />
            <Reveal as="p" delay={0.12} className="mt-7 max-w-md text-lg leading-relaxed text-steel-300">
              {positioning.belief}
            </Reveal>

            <MediaFrame
              src={images.architectureFacade}
              aspect="aspect-4/3 lg:aspect-4/5"
              tone="dark"
              sizes="(min-width: 1024px) 38vw, 100vw"
              caption="The people who own the commercial case and the people who own the runtime, in one team."
              className="mt-12 max-w-md"
            />
          </div>

          <ol className="lg:col-span-7">
            {differentiators.map((item, i) => (
              <Reveal
                as="li"
                key={item.title}
                delay={i * 0.04}
                className="group grid gap-x-6 gap-y-3 border-t border-white/10 py-7 last:border-b sm:grid-cols-[auto_1fr]"
              >
                <div className="flex items-center gap-4 sm:flex-col sm:items-start sm:gap-3">
                  <span className="font-mono text-[0.625rem] text-brand-400/70">
                    {pad(i + 1)}
                  </span>
                  <item.icon
                    aria-hidden
                    strokeWidth={1.5}
                    className="size-5 text-brand-300 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-0.5"
                  />
                </div>

                <div>
                  <h3 className="text-[1.0625rem] font-medium text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 max-w-xl leading-relaxed text-steel-300">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </Container>
    </Section>
  );
}

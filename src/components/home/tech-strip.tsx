import { Container } from "@/components/layout/container";
import { TechLogo } from "@/components/brand/tech-logo";
import { MediaBackdrop } from "@/components/sections/media-backdrop";
import { images } from "@/data/images";
import { ecosystemMarquee } from "@/data/technologies";

/**
 * A quiet credibility band between the outcomes and the argument. Two identical
 * groups, each carrying its own trailing gap, so translating the track by -50%
 * lands exactly one group over and the loop is seamless.
 */
export function TechStrip() {
  return (
    <section className="on-dark relative isolate overflow-hidden bg-steel-950 py-12 text-steel-100 sm:py-14">
      {/* An operations wall, kept to a whisper — the band stays a band. */}
      <MediaBackdrop src={images.controlRoom} veil="whisper" desaturate grid={false}>
        <div className="absolute inset-0 bg-linear-to-r from-steel-950 via-steel-950/85 to-steel-950" />
      </MediaBackdrop>

      <Container>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:gap-16">
          <div className="shrink-0 lg:max-w-[15rem]">
            <p className="eyebrow mb-3 text-brand-400">Operated in production</p>
            <p className="text-sm leading-relaxed text-steel-400">
              Platforms chosen per workload and cost profile — never as a
              standing preference.
            </p>
          </div>

          <div className="mask-fade-x relative min-w-0 flex-1">
            <div className="animate-marquee flex w-max hover:[animation-play-state:paused]">
              {[0, 1].map((group) => (
                <ul
                  key={group}
                  aria-hidden={group === 1}
                  className="flex shrink-0 items-center gap-x-9 pr-9"
                >
                  {ecosystemMarquee.map((name) => (
                    <li key={name} className="flex items-center gap-x-9">
                      <span className="group/tech flex items-center gap-2.5 text-[0.9375rem] whitespace-nowrap text-steel-300 transition-colors duration-300 hover:text-white">
                        <TechLogo
                          name={name}
                          className="size-[1.0625rem] text-steel-400 transition-colors duration-300 group-hover/tech:text-brand-300"
                        />
                        {name}
                      </span>
                      <span
                        aria-hidden
                        className="size-1 rounded-full bg-brand-400/50"
                      />
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

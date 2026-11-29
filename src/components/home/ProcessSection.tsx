import { processSteps } from "../../data/process";
import { Container } from "../common/Container";
import { SectionHeading } from "../common/SectionHeading";
import { Stagger, StaggerItem } from "../common/Reveal";

/**
 * Six-stage working approach — horizontal 6-column timeline on desktop
 * connected by a subtle 1px line behind the 01–06 badges.
 */
export function ProcessSection() {
  return (
    <section className="border-t border-line bg-mist">
      <Container className="py-20 lg:py-28">
        <SectionHeading
          eyebrow="Working Approach"
          title={
            <>
              A Structured Approach to <em>Every</em> Project.
            </>
          }
          lead="A proposed six-stage method that keeps quality, timelines and communication predictable from first brief to final delivery."
          align="center"
        />

        <div className="relative mt-16">
          {/* Subtle 1px horizontal line behind the 01–06 badges on desktop */}
          <div
            className="hidden lg:block absolute top-[18px] left-[4%] right-[4%] h-[1px] bg-[#E2E6EA] z-0"
            aria-hidden="true"
          />

          <Stagger
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 relative z-10"
            amount={0.05}
          >
            {processSteps.map((step) => (
              <StaggerItem
                key={step.number}
                className="flex flex-col items-start"
              >
                {/* Number badge */}
                <div className="relative z-10 inline-flex size-9 items-center justify-center rounded-full border border-[#E2E6EA] bg-white font-display text-xs font-bold tracking-wider text-bronze shadow-xs">
                  {step.number}
                </div>

                <h3 className="mt-4 font-display text-[15px] font-semibold leading-snug text-navy">
                  {step.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-steel">
                  {step.description}
                </p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </Container>
    </section>
  );
}

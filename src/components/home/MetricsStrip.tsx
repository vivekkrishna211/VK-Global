import { stats } from "../../data/stats";
import { CountUp } from "../common/CountUp";
import { Container } from "../common/Container";
import { Stagger, StaggerItem } from "../common/Reveal";

/**
 * Restrained 4-column metrics band with scroll-triggered count-up.
 * Explanatory text preserves the accurate context of every figure.
 */
export function MetricsStrip() {
  return (
    <section className="border-b border-line bg-white" aria-label="Key figures">
      <Container>
        <Stagger
          className="grid grid-cols-2 sm:grid-cols-4 gap-x-5 gap-y-8 sm:gap-x-0 sm:gap-y-0 py-10 sm:py-12 lg:py-14 sm:divide-x sm:divide-line"
          amount={0.05}
        >
          {stats.map((stat) => (
            <StaggerItem
              key={stat.label}
              className="sm:px-4 md:px-6 lg:px-8 sm:first:pl-0 sm:last:pr-0"
            >
              <span className="mb-4 sm:mb-5 block h-px w-8 bg-bronze/60" aria-hidden="true" />
              <p className="font-display text-3xl sm:text-3xl lg:text-[2.75rem] font-bold tracking-tight text-navy">
                <CountUp to={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-2.5 sm:mt-3 text-xs sm:text-sm font-semibold text-navy leading-snug">{stat.label}</p>
              <p className="mt-1.5 sm:mt-2 max-w-[30ch] text-[11px] sm:text-xs leading-relaxed text-steel">
                {stat.context}
              </p>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}

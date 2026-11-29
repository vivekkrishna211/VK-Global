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
          className="grid grid-cols-2 md:grid-cols-4 gap-x-6 sm:gap-x-8 gap-y-10 py-10 sm:py-12 lg:py-14 md:divide-x md:divide-line"
          amount={0.05}
        >
          {stats.map((stat) => (
            <StaggerItem
              key={stat.label}
              className="md:px-6 lg:px-8 md:first:pl-0 md:last:pr-0"
            >
              <span className="mb-5 block h-px w-8 bg-bronze/60" aria-hidden="true" />
              <p className="font-display text-4xl font-bold tracking-tight text-navy md:text-[2.75rem]">
                <CountUp to={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-3 text-sm font-semibold text-navy">{stat.label}</p>
              <p className="mt-2 max-w-[30ch] text-xs leading-relaxed text-steel">
                {stat.context}
              </p>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}

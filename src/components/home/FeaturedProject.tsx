import { Check } from "lucide-react";
import { Button } from "../common/Button";
import { Container } from "../common/Container";
import { Stagger, StaggerItem } from "../common/Reveal";
import { caseStudy } from "../../data/caseStudy";

const checklist = [
  "34 country datasets processed under a single revised requirement",
  "Different structures and layouts unified into one master dataset",
  "Master layout developed in approximately one week",
  "Weighting requirements managed across most markets",
  "Deliverables validated and transferred to designated locations",
];

/** Dark navy featured case-study section with 2-column balanced layout. */
export function FeaturedProject() {
  return (
    <section className="relative overflow-hidden bg-navy text-white">
      <Container className="py-20 lg:py-28">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/50">
          Featured Case Study
        </p>
        <h2
          className="mt-4 max-w-2xl font-display text-[clamp(1.65rem,2.8vw,2.35rem)] font-bold leading-[1.18] tracking-[-0.02em]"
          style={{ textWrap: "balance" }}
        >
          Complex Challenges. <em>Structured</em> Solutions.
        </h2>

        {/* 2-column balanced grid */}
        <div className="mt-12 sm:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 xl:gap-14 items-center">
          {/* Left: Heading + description + circular checkmark list + white pill button (lg:col-span-7) */}
          <div className="lg:col-span-7">
            <p className="max-w-xl text-[15px] leading-relaxed text-white/70">
              {caseStudy.summary}
            </p>
            <Stagger className="mt-9 space-y-3.5" amount={0.05}>
              {checklist.map((line) => (
                <StaggerItem key={line} className="flex items-start gap-3.5">
                  <span
                    className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full border border-white/25 text-bronze"
                    aria-hidden="true"
                  >
                    <Check size={11} strokeWidth={3} />
                  </span>
                  <span className="text-sm leading-relaxed text-white/80">{line}</span>
                </StaggerItem>
              ))}
            </Stagger>
            <div className="mt-10">
              <Button
                to={`/portfolio/${caseStudy.slug}`}
                variant="inverse"
                arrow
              >
                Explore Case Study
              </Button>
            </div>
          </div>

          {/* Right: elevated translucent card (lg:col-span-5) */}
          <div className="lg:col-span-5 relative rounded-xl border border-white/10 bg-white/[0.04] p-8 backdrop-blur-xs">
            {/* Visual summary: 34 markets -> 1 master dataset */}
            <div className="rounded-lg border border-white/10 bg-white/[0.03] p-4">
              <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.16em] text-white/60">
                <span>Data Consolidation Architecture</span>
                <span className="text-bronze">SPSS · Quantum</span>
              </div>

              <div className="mt-4 flex items-center justify-between gap-3 text-center">
                <div className="flex-1 rounded-md border border-white/10 bg-navy/60 px-3 py-3">
                  <span className="block font-display text-2xl font-bold text-white">34</span>
                  <span className="mt-0.5 block text-[11px] text-white/60 font-medium">
                    Markets In
                  </span>
                </div>

                <div className="flex flex-col items-center px-1 text-bronze">
                  <span className="text-sm font-semibold">→</span>
                  <span className="text-[9px] uppercase tracking-wider text-white/40">Unified</span>
                </div>

                <div className="flex-1 rounded-md border border-bronze/40 bg-bronze/10 px-3 py-3">
                  <span className="block font-display text-2xl font-bold text-white">1</span>
                  <span className="mt-0.5 block text-[11px] text-bronze font-medium">
                    Master Dataset
                  </span>
                </div>
              </div>
            </div>

            {/* Key project parameters */}
            <dl className="mt-6 grid grid-cols-2 gap-3">
              {caseStudy.highlights.map((highlight) => (
                <div
                  key={highlight.label}
                  className="rounded-lg border border-white/10 bg-white/[0.02] p-4"
                >
                  <dt className="sr-only">{highlight.label}</dt>
                  <dd>
                    <span className="block font-display text-2xl font-bold tracking-tight text-white">
                      {highlight.value}
                    </span>
                    <span className="mt-1 block text-xs leading-relaxed text-white/55">
                      {highlight.label}
                    </span>
                  </dd>
                </div>
              ))}
            </dl>

            <p className="mt-5 text-[11px] leading-relaxed text-white/40">
              Values reflect one documented project — not aggregate company history or a performance guarantee.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}

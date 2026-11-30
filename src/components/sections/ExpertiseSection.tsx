import { expertiseCategories, statisticalTools } from "../../data/expertise";
import { processSteps } from "../../data/process";
import { Container } from "../common/Container";
import { SectionHeading } from "../common/SectionHeading";
import { Reveal, Stagger, StaggerItem } from "../common/Reveal";
import { Icon } from "../common/Icon";

export function ExpertiseSection() {
  return (
    <section
      id="expertise"
      className="scroll-mt-20 border-b border-[#E2E6EA] bg-[#F7F8FA] py-20 lg:py-28"
    >
      <Container>
        <SectionHeading
          eyebrow="Technical Expertise & Process"
          title={
            <>
              Statistical Rigor. <em>Operational Precision.</em>
            </>
          }
          description="Direct execution by Mohana Krishnan across SPSS, Quantum tabulation, multivariate statistical techniques, and multi-point quality assurance, structured around the VK Global Delivery Framework."
        />

        {/* Core Tool & Methodology Highlight Pills */}
        <Reveal delay={0.05} className="mt-8">
          <div className="flex flex-wrap gap-2">
            {statisticalTools.map((tool) => (
              <span
                key={tool}
                className="rounded-full border border-[#E2E6EA] bg-white px-4 py-1.5 text-xs font-semibold text-[#172C45] shadow-2xs"
              >
                {tool}
              </span>
            ))}
          </div>
        </Reveal>

        {/* 6-Card Categorized Discipline Grid */}
        <Stagger
          className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          amount={0.05}
        >
          {expertiseCategories.map((category) => (
            <StaggerItem key={category.title} className="h-full">
              <div className="h-full rounded-xl border border-[#E2E6EA] bg-white p-7 shadow-xs">
                <div className="flex items-center justify-between border-b border-[#E2E6EA] pb-4 mb-5">
                  <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#172C45]">
                    {category.title}
                  </h3>
                  <span className="text-[#A88C68]">
                    <Icon name={category.icon} size={16} />
                  </span>
                </div>

                <ul className="space-y-2.5">
                  {category.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-xs text-charcoal/85 leading-relaxed"
                    >
                      <span
                        className="mt-1.5 size-1.5 shrink-0 rounded-full bg-[#A88C68]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </StaggerItem>
          ))}
        </Stagger>

        {/* Compact 6-Step VK Global Delivery Framework */}
        <div className="mt-20 pt-16 border-t border-[#E2E6EA]">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-steel">
              OUR WORK PROCESS
            </p>
            <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-navy">
              VK Global <em>Delivery</em> Framework.
            </h3>
          </Reveal>

          <div className="relative mt-12">
            {/* Subtle horizontal connector line on desktop */}
            <div
              className="hidden lg:block absolute top-[18px] left-[4%] right-[4%] h-[1px] bg-[#E2E6EA] z-0"
              aria-hidden="true"
            />

            <Stagger
              className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 relative z-10"
              amount={0.05}
            >
              {processSteps.map((step) => (
                <StaggerItem key={step.number} className="flex flex-col items-start">
                  <div className="relative z-10 inline-flex size-9 items-center justify-center rounded-full border border-[#E2E6EA] bg-white font-display text-xs font-bold tracking-wider text-bronze shadow-xs">
                    {step.number}
                  </div>
                  <h4 className="mt-4 font-display text-[15px] font-semibold leading-snug text-navy">
                    {step.title}
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-steel">
                    {step.description}
                  </p>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>
      </Container>
    </section>
  );
}

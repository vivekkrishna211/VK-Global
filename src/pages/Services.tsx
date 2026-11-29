import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Seo } from "../components/common/Seo";
import { PageBanner } from "../components/common/PageBanner";
import { Container } from "../components/common/Container";
import { Reveal, Stagger, StaggerItem } from "../components/common/Reveal";
import { CTASection } from "../components/common/CTASection";
import { Icon } from "../components/common/Icon";
import { services } from "../data/services";
import { processSteps } from "../data/process";

export function Services() {
  return (
    <>
      <Seo
        title="Services — V K Global"
        description="Six focused service areas covering the full journey of research data — from raw files to validated, client-ready deliverables."
        path="/services"
      />

      <PageBanner
        crumb="Services"
        eyebrow="SERVICES"
        title={
          <>
            Expertise Across the <em>Data Lifecycle.</em>
          </>
        }
        lead="Six focused service areas covering the full journey of research data — from raw files to validated, client-ready deliverables."
      />

      {/* 6-Card Services Grid (#FFFFFF) */}
      <section className="bg-white py-20 lg:py-24 border-b border-[#E2E6EA]">
        <Container>
          <Stagger
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            amount={0.05}
          >
            {services.map((service) => (
              <StaggerItem key={service.slug} className="h-full">
                <Link
                  to={`/services/${service.slug}`}
                  className="group flex h-full flex-col justify-between rounded-xl border border-[#E2E6EA] bg-white p-7 shadow-2xs transition-all duration-300 hover:-translate-y-0.5 hover:border-[#172C45]/40"
                >
                  <div>
                    {/* Dark navy #172C45 square icon box */}
                    <div className="flex size-9 items-center justify-center rounded-md bg-[#172C45] text-white">
                      <Icon name={service.icon} size={18} />
                    </div>

                    <h2 className="mt-5 font-display text-[17px] font-semibold text-[#172C45] leading-snug">
                      {service.title}
                    </h2>

                    <p className="mt-2.5 text-sm leading-relaxed text-steel">
                      {service.cardDescription}
                    </p>

                    {/* Hairline divider & bulleted highlights */}
                    <div className="mt-5 border-t border-[#E2E6EA] pt-4">
                      <ul className="space-y-2 text-xs text-charcoal/80">
                        {service.bullets.map((bullet) => (
                          <li key={bullet} className="flex items-start gap-2">
                            <span
                              className="mt-1.5 size-1 shrink-0 rounded-full bg-bronze"
                              aria-hidden="true"
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Pin EXPLORE SERVICE -> at the bottom */}
                  <div className="mt-6 pt-2">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#172C45]">
                      Explore Service
                      <ArrowRight
                        size={12}
                        className="transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      {/* Engagement Approach (#F7F8FA) */}
      <section className="bg-[#F7F8FA] py-20 lg:py-24">
        <Container>
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-steel">
              — ENGAGEMENT APPROACH
            </p>
            <h2 className="mt-3.5 font-display text-2xl md:text-3xl font-bold tracking-tight text-navy">
              A Structured Approach to Every Project.
            </h2>
          </Reveal>

          {/* Clean 3x2 grid where each item has full-width hairline, small number, title, and description */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10">
            {processSteps.map((step) => (
              <div key={step.number} className="border-t border-[#E2E6EA] pt-4">
                <span className="font-display text-xs font-semibold text-steel/60">
                  {step.number}
                </span>
                <h3 className="mt-1.5 font-display text-[15px] font-semibold text-navy">
                  {step.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-steel">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Contained Dark Navy CTA Card */}
      <CTASection />
    </>
  );
}

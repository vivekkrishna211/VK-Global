import { Check } from "lucide-react";
import { Seo } from "../components/common/Seo";
import { PageBanner } from "../components/common/PageBanner";
import { Container } from "../components/common/Container";
import { Reveal } from "../components/common/Reveal";
import { CTASection } from "../components/common/CTASection";
import { associations, associationsNote } from "../data/associations";
import { expertiseHighlights } from "../data/expertise";
import { founder } from "../config/siteConfig";

const founderChecklist = [
  "End-to-end data processing operations",
  "Market research data processing",
  "Analytics delivery & tabulation",
  "SPSS & Quantum expertise",
  "Project management & workload planning",
  "International client & research coordination",
  "Team leadership & mentoring",
  "Quality control & validation routines",
];

const founderStats = [
  { value: "18+", label: "Years of professional experience" },
  { value: "20+", label: "Team leadership" },
  { value: "34", label: "Markets in a documented project" },
];

export function About() {
  return (
    <>
      <Seo
        title="About — V K Global"
        description="A founder-led consultancy built on 18+ years of hands-on data operations, research processing and analytical delivery for international research programs."
        path="/about"
      />

      <PageBanner
        crumb="About"
        eyebrow="ABOUT V K GLOBAL"
        title={
          <>
            Experience That <em>Delivers Confidence.</em>
          </>
        }
        lead="A founder-led consultancy built on 18+ years of hands-on data operations, research processing and analytical delivery for international research programs."
      />

      {/* Section 1 — Practice Overview (2-Column Split on #FFFFFF) */}
      <section className="bg-white py-20 lg:py-24 border-b border-[#E2E6EA]">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left: Copy */}
            <div className="lg:col-span-6">
              <Reveal>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-steel">
                  — THE CONSULTANCY
                </p>
                <h2 className="mt-3.5 font-display text-2xl md:text-3xl font-bold tracking-tight text-navy leading-snug">
                  A focused practice, built around{" "}
                  <em className="font-serif italic font-normal text-[#C8B296]">
                    reliable delivery.
                  </em>
                </h2>
                <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-steel">
                  <p>
                    V K Global delivers professional data processing, market
                    research and analytics solutions. Every engagement draws on
                    deep operational experience and disciplined workflows
                    developed over hundreds of project handoffs.
                  </p>
                  <p>
                    Drawing on extensive mastery of tools such as SPSS and
                    Quantum, we consolidate messy multi-market datasets, build
                    unified layouts, and run disciplined quality checks that
                    research teams can depend on.
                  </p>
                </div>
              </Reveal>
            </div>

            {/* Right: Boardroom Meeting Photograph */}
            <div className="lg:col-span-6">
              <Reveal delay={0.1}>
                <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-[#E2E6EA] shadow-xs">
                  <img
                    src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80"
                    alt="Corporate meeting and collaborative data strategy discussion"
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      {/* Section 2 — Founder Profile (#F7F8FA background) */}
      <section className="bg-[#F7F8FA] py-20 lg:py-24 border-b border-[#E2E6EA]">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left (lg:col-span-4): Tall founder portrait card with real photography */}
            <div className="lg:col-span-4 mx-auto w-full max-w-[340px] lg:max-w-none">
              <Reveal>
                <div className="relative aspect-[4/4.6] rounded-xl overflow-hidden shadow-md border border-[#172C45]/20 bg-[#172C45]">
                  {/* Real founder portrait */}
                  <img
                    src={founder.portraitSrc}
                    alt={founder.portraitAlt}
                    className="h-full w-full object-cover object-top"
                    loading="lazy"
                  />

                  {/* Gradient overlay at the bottom for legibility of name badge */}
                  <div
                    className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#172C45]/90 via-[#172C45]/40 to-transparent"
                    aria-hidden="true"
                  />

                  {/* Bottom name + title badge */}
                  <div className="absolute inset-x-0 bottom-0 p-5 border-t border-white/10">
                    <p className="font-display text-xs font-bold uppercase tracking-[0.18em] text-white/95">
                      MOHANA KRISHNAN
                    </p>
                    <p className="mt-0.5 text-[11px] text-white/60">
                      Founder & Lead Consultant
                    </p>
                  </div>

                  {/* Overlapping bottom-right white quote card */}
                  <div className="absolute -bottom-3 -right-3 rounded-lg border border-[#E2E6EA] bg-white px-4 py-2.5 shadow-sm max-w-[210px] hidden sm:block z-10">
                    <p className="font-serif text-xs italic text-navy leading-snug">
                      "A structured approach to every project."
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Right (lg:col-span-8): Bio + 8 checks + 3 stats */}
            <div className="lg:col-span-8">
              <Reveal delay={0.05}>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-steel">
                  — FOUNDER
                </p>
                <h2 className="mt-3.5 font-display text-2xl md:text-3xl font-bold tracking-tight text-navy leading-snug">
                  Mohana Krishnan —{" "}
                  <em className="font-serif italic font-normal text-[#C8B296]">
                    Founder & Lead Consultant.
                  </em>
                </h2>

                <p className="mt-5 text-[15px] leading-relaxed text-steel">
                  Mohana Krishnan is a Data Operations and Market Research
                  professional with over 18 years of experience in managing
                  end-to-end data processing operations, analytics delivery,
                  project management and global research programs.
                </p>

                {/* 2-column checkmark list (8 items) */}
                <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3">
                  {founderChecklist.map((item) => (
                    <div key={item} className="flex items-start gap-2.5 text-sm text-charcoal/85">
                      <span className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full bg-[#172C45] text-white">
                        <Check size={10} strokeWidth={3} />
                      </span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-8 border-t border-[#E2E6EA]" />

                {/* 3 inline stat callouts */}
                <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-6">
                  {founderStats.map((stat) => (
                    <div key={stat.label}>
                      <span className="block font-display text-3xl font-bold text-navy">
                        {stat.value}
                      </span>
                      <span className="mt-1 block text-xs leading-relaxed text-steel">
                        {stat.label}
                      </span>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      {/* Section 3 — Vision & Mission (#FFFFFF) */}
      <section className="bg-white py-20 lg:py-24 border-b border-[#E2E6EA]">
        <Container>
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-steel">
              — VISION & MISSION
            </p>
            <h2 className="mt-3.5 font-display text-2xl md:text-3xl font-bold tracking-tight text-navy">
              What the practice is{" "}
              <em className="font-serif italic font-normal text-[#C8B296]">
                working towards.
              </em>
            </h2>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Vision Card */}
              <div className="rounded-xl border border-[#E2E6EA] bg-[#F7F8FA] p-8">
                <span className="inline-block rounded-md bg-bronze/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-bronze">
                  PROPOSED BRAND STATEMENT
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold text-navy">
                  Vision
                </h3>
                <blockquote className="mt-3 font-serif text-[15px] italic leading-relaxed text-charcoal">
                  "To become the trusted partner of choice for market research
                  agencies globally, recognized for precision, reliability, and
                  structured analytical delivery."
                </blockquote>
              </div>

              {/* Mission Card */}
              <div className="rounded-xl border border-[#E2E6EA] bg-[#F7F8FA] p-8">
                <span className="inline-block rounded-md bg-bronze/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-bronze">
                  PROPOSED BRAND STATEMENT
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold text-navy">
                  Mission
                </h3>
                <blockquote className="mt-3 font-serif text-[15px] italic leading-relaxed text-charcoal">
                  "Turning complex data into meaningful insights through
                  disciplined processes, transparent communication, and
                  uncompromised quality standards."
                </blockquote>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Section 4 — Core Capabilities Pill Cloud (#FFFFFF) */}
      <section className="bg-white py-16 lg:py-20 border-b border-[#E2E6EA]">
        <Container>
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-steel">
              — CORE CAPABILITIES
            </p>

            <div className="mt-6 flex flex-wrap gap-2.5">
              {expertiseHighlights.map((cap) => (
                <span
                  key={cap}
                  className="rounded-md border border-[#E2E6EA] bg-white px-3.5 py-2 text-[13px] font-medium text-[#172C45] shadow-2xs"
                >
                  {cap}
                </span>
              ))}
            </div>

            <p className="mt-5 text-xs italic text-steel">
              Capabilities reflect 18+ years of hands-on data operations
              experience and documented competencies.
            </p>
          </Reveal>
        </Container>
      </section>

      {/* Section 5 — Professional Associations (#F7F8FA) */}
      <section className="bg-[#F7F8FA] py-16 lg:py-20">
        <Container>
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-steel">
              — PROFESSIONAL ASSOCIATIONS
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-x-10 gap-y-4">
              {associations.map((name) => (
                <span
                  key={name}
                  className="font-display text-[17px] font-medium text-[#172C45]"
                >
                  {name}
                </span>
              ))}
            </div>

            <p className="mt-6 max-w-2xl text-xs italic leading-relaxed text-steel">
              {associationsNote}
            </p>
          </Reveal>
        </Container>
      </section>

      {/* Contained Dark Navy CTA Card */}
      <CTASection />
    </>
  );
}

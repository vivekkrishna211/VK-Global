import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Seo } from "../components/common/Seo";
import { PageBanner } from "../components/common/PageBanner";
import { Container } from "../components/common/Container";
import { Reveal, Stagger, StaggerItem } from "../components/common/Reveal";
import { CTASection } from "../components/common/CTASection";
import { WorldDots } from "../components/visuals/WorldDots";
import { flagshipCaseStudy, additionalStudies } from "../data/caseStudy";

type CategoryFilter = "All" | "Multi-Market Data" | "Statistical Tabulation" | "Operations & Quality";

const categoryFilters: CategoryFilter[] = [
  "All",
  "Multi-Market Data",
  "Statistical Tabulation",
  "Operations & Quality",
];

export function Portfolio() {
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>("All");

  const showFlagship =
    activeFilter === "All" || activeFilter === "Multi-Market Data";

  const filteredAdditional =
    activeFilter === "All"
      ? additionalStudies
      : additionalStudies.filter((item) => item.category === activeFilter);

  return (
    <>
      <Seo
        title="Portfolio — V K Global"
        description="An overview of complex data processing and research assignments demonstrating structured execution, analytical expertise and operational problem-solving."
        path="/portfolio"
      />

      <PageBanner
        crumb="Portfolio"
        eyebrow="PORTFOLIO"
        title={
          <>
            Selected Work & <em>Project Experience.</em>
          </>
        }
        lead="An overview of complex data processing and research assignments demonstrating structured execution, analytical expertise and operational problem-solving."
      />

      <section className="bg-white py-20 lg:py-24 border-b border-[#E2E6EA]">
        <Container>
          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-2.5">
            {categoryFilters.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveFilter(cat)}
                className={`rounded-full px-5 py-2.5 min-h-[44px] inline-flex items-center text-xs font-semibold transition-all duration-200 ${
                  activeFilter === cat
                    ? "bg-[#172C45] text-white shadow-xs"
                    : "border border-[#E2E6EA] bg-white text-navy hover:border-[#172C45]/50 hover:bg-[#F7F8FA]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Featured Horizontal Case Study Card (when All or Multi-Market Data) */}
          {showFlagship && (
            <Reveal className="mt-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 rounded-2xl border border-[#E2E6EA] bg-white shadow-xs overflow-hidden">
                {/* Left (lg:col-span-6): Dark navy panel with Dotted World Map SVG */}
                <div className="lg:col-span-6 bg-[#172C45] p-8 md:p-10 relative min-h-[340px] flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] uppercase font-semibold tracking-[0.18em] text-[#8FA1B5]">
                      MULTI-MARKET DATA · FLAGSHIP PROJECT
                    </span>
                  </div>

                  <div className="my-auto w-full py-4">
                    <WorldDots className="w-full h-auto max-h-[240px]" />
                  </div>

                  <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.16em] text-white/60">
                    <span className="size-1.5 rounded-full bg-[#C8B296]" />
                    <span>34 Markets · Master Dataset Integration</span>
                  </div>
                </div>

                {/* Right (lg:col-span-6): Content, mini-metrics, link */}
                <div className="lg:col-span-6 p-8 md:p-10 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A88C68]">
                        34 MARKETS
                      </p>
                      <span className="rounded-full bg-[#172C45]/5 px-2.5 py-0.5 text-[10px] font-semibold text-[#172C45]">
                        Documented Engagement
                      </span>
                    </div>

                    <h2 className="mt-2.5 font-display text-2xl font-bold tracking-tight text-navy">
                      {flagshipCaseStudy.title}
                    </h2>
                    <p className="mt-3.5 text-sm leading-relaxed text-steel">
                      {flagshipCaseStudy.summary}
                    </p>

                    {/* 3-column mini-metrics row */}
                    <div className="grid grid-cols-3 gap-4 border-t border-b border-[#E2E6EA] py-4 my-6">
                      <div>
                        <span className="block font-display text-2xl font-bold text-navy">
                          34
                        </span>
                        <span className="mt-1 block text-[11px] leading-tight text-steel">
                          Countries in a single program
                        </span>
                      </div>
                      <div>
                        <span className="block font-display text-2xl font-bold text-navy">
                          1
                        </span>
                        <span className="mt-1 block text-[11px] leading-tight text-steel">
                          Unified master dataset
                        </span>
                      </div>
                      <div>
                        <span className="block font-display text-2xl font-bold text-navy">
                          ~1 week
                        </span>
                        <span className="mt-1 block text-[11px] leading-tight text-steel">
                          Master layout development
                        </span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <Link
                      to={`/portfolio/${flagshipCaseStudy.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#172C45] hover:underline underline-offset-4"
                    >
                      EXPLORE CASE STUDY
                      <ArrowRight size={13} aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </Reveal>
          )}

          {/* Additional Structured Anonymized Case Study Cards */}
          {filteredAdditional.length > 0 && (
            <div className="mt-12">
              <Reveal>
                <div className="flex items-center justify-between border-b border-[#E2E6EA] pb-4 mb-8">
                  <h3 className="font-display text-base font-semibold text-navy uppercase tracking-wider text-xs">
                    {activeFilter === "All"
                      ? "Additional Documented Assignments"
                      : `${activeFilter} Case Studies`}
                  </h3>
                  <span className="text-xs text-steel">
                    {filteredAdditional.length} {filteredAdditional.length === 1 ? "project" : "projects"}
                  </span>
                </div>
              </Reveal>

              <Stagger
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                amount={0.05}
              >
                {filteredAdditional.map((study) => (
                  <StaggerItem key={study.slug} className="h-full">
                    <div className="h-full rounded-xl border border-[#E2E6EA] bg-[#F7F8FA] p-7 shadow-xs flex flex-col justify-between hover:border-[#172C45]/30 transition-all">
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#A88C68]">
                            {study.marketsLabel}
                          </span>
                          <span className="rounded-full border border-[#E2E6EA] bg-white px-2 py-0.5 text-[9px] font-semibold text-navy">
                            {study.category}
                          </span>
                        </div>

                        <h4 className="mt-4 font-display text-lg font-bold text-navy leading-snug">
                          {study.title}
                        </h4>

                        <p className="mt-3 text-xs leading-relaxed text-steel">
                          {study.summary}
                        </p>

                        {/* Highlights row */}
                        <div className="grid grid-cols-2 gap-3 border-t border-[#E2E6EA] py-3.5 my-5">
                          {study.highlights.slice(0, 2).map((h) => (
                            <div key={h.label}>
                              <span className="block font-display text-lg font-bold text-navy">
                                {h.value}
                              </span>
                              <span className="text-[10px] leading-tight text-steel">
                                {h.label}
                              </span>
                            </div>
                          ))}
                        </div>

                        {/* Tool tags */}
                        <div className="flex flex-wrap gap-1.5">
                          {study.tools.map((t) => (
                            <span
                              key={t}
                              className="rounded-md border border-[#E2E6EA] bg-white px-2 py-0.5 text-[10px] font-medium text-navy"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="mt-6 pt-3 border-t border-[#E2E6EA]">
                        <Link
                          to={`/portfolio/${study.slug}`}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#172C45] hover:underline underline-offset-4"
                        >
                          View Study Details
                          <ArrowRight size={12} aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </StaggerItem>
                ))}
              </Stagger>
            </div>
          )}

          {/* Footnote below cards */}
          <Reveal delay={0.05} className="mt-12">
            <p className="text-xs italic text-steel max-w-3xl leading-relaxed">
              ⓘ Documented case studies above reflect real-world data processing, tabulation,
              and operational quality workflows. Client identities, proprietary questions, and specific commercial details remain anonymized to preserve confidentiality.
            </p>
          </Reveal>
        </Container>
      </section>

      {/* Contained Dark Navy CTA Card */}
      <CTASection />
    </>
  );
}

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import {
  flagshipCaseStudy,
  additionalStudies,
  type CaseStudyItem,
} from "../../data/caseStudy";
import { Container } from "../common/Container";
import { SectionHeading } from "../common/SectionHeading";
import { Reveal, Stagger, StaggerItem } from "../common/Reveal";
import { WorldDots } from "../visuals/WorldDots";
import { CaseStudyModal } from "./CaseStudyModal";

type CategoryFilter =
  | "All"
  | "Multi-Market Data"
  | "Statistical Tabulation"
  | "Operations & Quality";

const categoryFilters: CategoryFilter[] = [
  "All",
  "Multi-Market Data",
  "Statistical Tabulation",
  "Operations & Quality",
];

export function PortfolioSection() {
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>("All");
  const [selectedStudy, setSelectedStudy] = useState<CaseStudyItem | null>(null);

  const showFlagship =
    activeFilter === "All" || activeFilter === "Multi-Market Data";

  const filteredAdditional =
    activeFilter === "All"
      ? additionalStudies
      : additionalStudies.filter((item) => item.category === activeFilter);

  return (
    <section
      id="portfolio"
      className="scroll-mt-20 border-b border-[#E2E6EA] bg-white py-16 sm:py-20 lg:py-28"
    >
      <Container>
        <SectionHeading
          eyebrow="Portfolio"
          title={
            <>
              Selected Projects & <em>Case Studies</em>.
            </>
          }
          description="Complex multi-market data processing, automated tabulation, and quality audit assignments demonstrating structured execution and analytical precision."
        />

        {/* Category Filter Tabs */}
        <div className="mt-10 flex flex-wrap items-center gap-2.5">
          {categoryFilters.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveFilter(cat)}
              className={`rounded-full px-5 py-2.5 min-h-[44px] inline-flex items-center text-xs font-semibold transition-all duration-200 cursor-pointer ${
                activeFilter === cat
                  ? "bg-[#172C45] text-white shadow-xs"
                  : "border border-[#E2E6EA] bg-white text-navy hover:border-[#172C45]/50 hover:bg-[#F7F8FA]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Featured 34-Market Case Study */}
        {showFlagship && (
          <Reveal className="mt-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 rounded-2xl border border-[#E2E6EA] bg-white shadow-xs overflow-hidden">
              {/* Left (lg:col-span-6): Navy panel with WorldDots */}
              <div className="lg:col-span-6 bg-[#172C45] p-6 sm:p-8 md:p-10 relative min-h-[260px] sm:min-h-[340px] flex flex-col justify-between">
                <div>
                  <span className="text-[10px] uppercase font-semibold tracking-[0.18em] text-[#8FA1B5]">
                    MULTI-MARKET DATA · FLAGSHIP CASE STUDY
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

              {/* Right (lg:col-span-6): Summary, highlights, modal trigger */}
              <div className="lg:col-span-6 p-6 sm:p-8 md:p-10 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A88C68]">
                      34 MARKETS
                    </p>
                    <span className="rounded-full bg-[#172C45]/5 px-2.5 py-0.5 text-[10px] font-semibold text-[#172C45]">
                      Documented Engagement
                    </span>
                  </div>

                  <h3 className="mt-2.5 font-display text-xl sm:text-2xl font-bold tracking-tight text-navy">
                    {flagshipCaseStudy.title}
                  </h3>
                  <p className="mt-3.5 text-sm leading-relaxed text-steel">
                    {flagshipCaseStudy.summary}
                  </p>

                  <div className="grid grid-cols-3 gap-2.5 sm:gap-4 border-t border-b border-[#E2E6EA] py-4 my-6">
                    <div>
                      <span className="block font-display text-xl sm:text-2xl font-bold text-navy">
                        34
                      </span>
                      <span className="mt-1 block text-[11px] leading-tight text-steel">
                        Markets unified
                      </span>
                    </div>
                    <div>
                      <span className="block font-display text-xl sm:text-2xl font-bold text-navy">
                        1
                      </span>
                      <span className="mt-1 block text-[11px] leading-tight text-steel">
                        Master dataset
                      </span>
                    </div>
                    <div>
                      <span className="block font-display text-xl sm:text-2xl font-bold text-navy">
                        ~1 week
                      </span>
                      <span className="mt-1 block text-[11px] leading-tight text-steel">
                        Layout turnaround
                      </span>
                    </div>
                  </div>
                </div>

                <div>
                  <button
                    type="button"
                    onClick={() => setSelectedStudy(flagshipCaseStudy)}
                    className="inline-flex min-h-[44px] items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#172C45] hover:underline underline-offset-4 cursor-pointer"
                  >
                    View Case Study Details
                    <ArrowRight size={13} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </Reveal>
        )}

        {/* 3 Anonymized Project Cards */}
        {filteredAdditional.length > 0 && (
          <div className="mt-12">
            <Stagger
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              amount={0.05}
            >
              {filteredAdditional.map((study) => (
                <StaggerItem key={study.slug} className="h-full">
                  <div className="h-full rounded-xl border border-[#E2E6EA] bg-[#F7F8FA] p-5 sm:p-7 shadow-xs flex flex-col justify-between hover:border-[#172C45]/30 transition-all">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#A88C68]">
                          {study.marketsLabel}
                        </span>
                        <span className="rounded-full border border-[#E2E6EA] bg-white px-2.5 py-0.5 text-[9px] font-semibold text-navy">
                          {study.category}
                        </span>
                      </div>

                      <h3 className="mt-4 font-display text-lg font-bold text-navy leading-snug">
                        {study.title}
                      </h3>

                      <p className="mt-3 text-xs leading-relaxed text-steel">
                        {study.summary}
                      </p>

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
                      <button
                        type="button"
                        onClick={() => setSelectedStudy(study)}
                        className="inline-flex min-h-[44px] items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#172C45] hover:underline underline-offset-4 cursor-pointer"
                      >
                        View Case Study Details
                        <ArrowRight size={12} aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        )}
      </Container>

      <CaseStudyModal
        study={selectedStudy}
        onClose={() => setSelectedStudy(null)}
      />
    </section>
  );
}

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, ShieldCheck } from "lucide-react";
import { careerHistory, careerNote } from "../../data/associations";
import { Container } from "../common/Container";
import { SectionHeading } from "../common/SectionHeading";
import { Reveal, Stagger, StaggerItem } from "../common/Reveal";

const faqs = [
  {
    q: "What is your typical turnaround time for data processing or tabulation requests?",
    a: "Standard single-market ad-hoc tabulations and data cleanings are typically completed within 24 to 48 hours. Complex multi-country integration programs or large multi-wave trackers are scoped with clear milestone checkpoints so your deliverables arrive right on schedule.",
  },
  {
    q: "Which statistical tools and analytical techniques do you support?",
    a: "I specialize in IBM SPSS Statistics and Quantum. My analytical work covers ASCII, column-binary, CSV, Excel, and SPSS (.sav) file formats, including cross-tabulation, correlation, regression analysis, significance testing (z/t tests), factor analysis, and complex rim/target weighting.",
  },
  {
    q: "Why partner with VK Global instead of a larger data processing agency?",
    a: "Engaging VK Global gives you direct access to Mohana Krishnan's 18+ years of senior corporate operations experience with zero agency overhead and no handoffs to junior analysts. He personally reviews your specifications, writes the validation routines, and stays accessible across time zones.",
  },
  {
    q: "How do you safeguard client data security and confidentiality?",
    a: "I adhere strictly to market research data confidentiality practices. All survey files are processed on secure encrypted local storage, NDAs are signed prior to data exchange, and respondent records are never shared with third parties.",
  },
  {
    q: "Can you handle mid-project scope changes, questionnaire edits, or weighting adjustments?",
    a: "Yes. Research briefs often evolve mid-stream, including my flagship 34-market assignment where consolidation requirements shifted midway. I audit downstream variable impacts, update mapping syntax systematically, and re-verify all affected tables.",
  },
  {
    q: "How are engagements structured: per project or ongoing retainer?",
    a: "I offer flexible engagement models tailored to your workload: fixed-scope per-project pricing for ad-hoc studies, ongoing retainer bandwidth for recurring brand trackers, or overflow surge capacity during peak fieldwork periods.",
  },
  {
    q: "What quality control checkpoints do you apply before returning deliverables?",
    a: "Every dataset and table deck goes through multi-stage validation: structural layout checks, routing & base-size verification, speeder/straightliner screening, weighting diagnostics, and final manual spot-checks against your tab plan.",
  },
  {
    q: "What materials do you need from me to get started?",
    a: "Simply share your raw data file(s), final questionnaire or annotated codebook, banner/tabulation specifications, weighting instructions (if applicable), and target delivery deadline.",
  },
];

export function ExperienceSection() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const toggleFaq = (idx: number) => {
    setOpenFaq((prev) => (prev === idx ? null : idx));
  };

  return (
    <section
      id="experience"
      className="scroll-mt-20 border-b border-[#E2E6EA] bg-[#F7F8FA] py-20 lg:py-28"
    >
      <Container>
        <SectionHeading
          eyebrow="Leadership & Career History"
          title={
            <>
              18+ Years of <em>Completed Corporate Experience.</em>
            </>
          }
          description="Completed corporate leadership roles held by Mohana Krishnan across premier global market research and analytics organizations, now backing VK Global."
        />

        {/* Leadership Sub-Badge & Info Notice */}
        <Reveal delay={0.05} className="mt-6 space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#C8B296]/45 bg-white px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#172C45] shadow-2xs">
            <span className="size-1.5 rounded-full bg-[#A88C68]" aria-hidden="true" />
            <span>Mohana Krishnan's Prior Leadership & Technical Experience</span>
          </div>
          <div className="rounded-lg border border-[#E2E6EA] bg-white p-4 text-xs text-steel leading-relaxed">
            ⓘ {careerNote}
          </div>
        </Reveal>

        {/* 4-Card Past-Tense Career Timeline */}
        <Stagger
          className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6"
          amount={0.05}
        >
          {careerHistory.map((entry) => (
            <StaggerItem key={entry.organization} className="h-full">
              <div className="group h-full rounded-xl border border-[#E2E6EA] bg-white p-7 shadow-xs flex flex-col justify-between transition-all duration-300 hover:border-[#172C45]/30">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E2E6EA]/80">
                    {/* Verified logo badges OR clean typographic wordmark badge */}
                    {entry.logos && entry.logos.length > 0 ? (
                      <div className="flex flex-wrap items-center gap-3">
                        {entry.logos.map((logo) => {
                          const nameLower = logo.name.toLowerCase();
                          const isStacked = nameLower === "metrixlab" || nameLower === "wns";
                          return (
                            <div
                              key={logo.name}
                              className="flex h-14 sm:h-16 max-w-full items-center justify-center overflow-hidden rounded-xl border border-[#E2E6EA] bg-white px-4 py-2.5"
                            >
                              <img
                                src={logo.src}
                                alt={logo.alt}
                                className={
                                  isStacked
                                    ? "max-h-9 sm:max-h-10 max-w-full w-auto h-auto object-contain transition-transform duration-300 group-hover:scale-105"
                                    : "max-h-7 sm:max-h-8 max-w-full w-auto h-auto object-contain transition-transform duration-300 group-hover:scale-105"
                                }
                                loading="lazy"
                              />
                            </div>
                          );
                        })}
                      </div>
                    ) : (
                      <span className="inline-flex h-14 sm:h-16 items-center rounded-xl border border-[#E2E6EA] bg-[#F7F8FA] px-5 font-display text-base font-bold tracking-wide text-[#172C45]">
                        {entry.wordmarkBadge}
                      </span>
                    )}

                    <span className="rounded-full border border-[#E2E6EA] bg-[#F7F8FA] px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-steel">
                      {entry.roleLabel}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-lg font-semibold text-navy">
                    {entry.organization}
                  </h3>

                  {entry.note && (
                    <p className="mt-1 text-[11px] italic font-medium text-[#A88C68]">
                      {entry.note}
                    </p>
                  )}

                  <p className="mt-3 text-xs sm:text-[13px] text-steel leading-relaxed">
                    {entry.summary}
                  </p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </Stagger>

        {/* Direct Independent Consulting FAQ */}
        <div className="mt-20 pt-16 border-t border-[#E2E6EA]">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-steel">
                  FREQUENTLY ASKED QUESTIONS
                </p>
                <h3 className="mt-3 font-display text-2xl md:text-3xl font-bold tracking-tight text-navy">
                  Working With VK Global <em>Directly.</em>
                </h3>
              </div>
              <div className="flex items-center gap-2 text-xs text-steel">
                <ShieldCheck size={16} className="text-[#A88C68]" />
                <span>Led & executed directly by Mohana Krishnan</span>
              </div>
            </div>
          </Reveal>

          <div className="mt-10 max-w-3xl space-y-3">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div
                  key={index}
                  className="rounded-xl border border-[#E2E6EA] bg-white overflow-hidden shadow-2xs transition-all"
                >
                  <button
                    type="button"
                    onClick={() => toggleFaq(index)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 p-5 text-left transition-colors hover:bg-mist/50 min-h-[56px] cursor-pointer"
                  >
                    <span className="font-display text-sm font-semibold text-navy flex items-center gap-3">
                      <span className="text-[11px] font-mono text-[#A88C68] shrink-0">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      {faq.q}
                    </span>
                    <ChevronDown
                      size={18}
                      className={`text-steel shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-navy" : ""
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: "easeInOut" }}
                      >
                        <div className="px-5 pb-5 pt-1 text-xs md:text-[13px] leading-relaxed text-steel border-t border-[#E2E6EA]/60 bg-white">
                          <p>{faq.a}</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}

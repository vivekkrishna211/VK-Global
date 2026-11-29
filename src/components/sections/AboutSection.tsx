import { Check } from "lucide-react";
import { profile } from "../../config/siteConfig";
import { Container } from "../common/Container";
import { SectionHeading } from "../common/SectionHeading";
import { Reveal } from "../common/Reveal";
import { Button } from "../common/Button";

const strengths = [
  "End-to-end market research data processing",
  "Statistical tabulation (SPSS & Quantum)",
  "Correlation, regression & factor analysis",
  "Significance testing & multi-market weighting",
  "Cross-country dataset consolidation",
  "Speeder, straightliner & logic validation",
  "Prior management of teams of 20+ specialists",
  "SOP development & process standardization",
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="scroll-mt-20 border-b border-[#E2E6EA] bg-[#F7F8FA] py-16 sm:py-20 lg:py-28"
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Left (lg:col-span-5): High-resolution portrait card */}
          <div className="lg:col-span-5 mx-auto w-full max-w-[360px] lg:max-w-none">
            <Reveal>
              <div className="relative rounded-2xl border border-[#E2E6EA] bg-white p-3 sm:p-3.5 shadow-sm">
                <div className="relative aspect-[4/5] max-h-[420px] lg:max-h-none w-full overflow-hidden rounded-xl border border-[#C8B296]/35 bg-[#172C45]">
                  <img
                    src={profile.portraitSrc}
                    alt={profile.portraitAlt}
                    className="h-full w-full object-cover object-top"
                    loading="lazy"
                  />

                  {/* Bottom gradient scrim for readable overlay */}
                  <div
                    className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#172C45]/90 via-[#172C45]/45 to-transparent"
                    aria-hidden="true"
                  />

                  {/* Name & Specialist Title overlay */}
                  <div className="absolute inset-x-0 bottom-0 border-t border-white/10 px-5 py-4">
                    <p className="font-display text-xs font-bold uppercase tracking-[0.18em] text-white/95">
                      {profile.wordmark}
                    </p>
                    <p className="mt-0.5 text-[11px] text-white/75">
                      {profile.title}
                    </p>
                  </div>
                </div>

                {/* Floating bottom-right quote card */}
                <div className="mt-3 sm:mt-0 sm:absolute sm:-bottom-4 sm:right-4 lg:-right-4 rounded-lg border border-[#E2E6EA] bg-white px-4 py-2.5 sm:px-5 sm:py-3 shadow-sm sm:max-w-[235px]">
                  <p className="font-serif text-xs sm:text-[13px] italic text-[#172C45] leading-snug">
                    "A structured approach to every project."
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right (lg:col-span-7): Personal Bio, Strengths & Education */}
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="About Me"
              title={
                <>
                  Experience That Delivers <em>Confidence</em>.
                </>
              }
            />

            <Reveal delay={0.05}>
              <p className="mt-6 text-[15px] leading-relaxed text-charcoal">
                Following an{" "}
                <strong className="font-semibold text-navy">
                  18+ year completed corporate career
                </strong>{" "}
                managing global data operations and market research delivery at
                Toluna & MetrixLab, WNS Global Services, MarketTools Research
                Pvt Ltd, and IMRB International, I now work full-time as an{" "}
                <strong className="font-semibold text-navy">
                  independent Data Operations & Market Research Specialist
                </strong>
                .
              </p>

              <p className="mt-4 text-[15px] leading-relaxed text-steel">
                I partner directly with research agencies, consultancies, and
                insights teams on independent consulting and freelance projects,
                delivering direct, hands-on technical execution in SPSS and
                Quantum without agency overhead or junior handoffs.
              </p>

              {/* Core strengths 2-column checklist */}
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3">
                {strengths.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-charcoal/85"
                  >
                    <span className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full bg-[#172C45] text-white">
                      <Check size={10} strokeWidth={3} />
                    </span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              {/* Education Credentials */}
              <div className="mt-9 border-t border-[#E2E6EA] pt-7">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-steel">
                  EDUCATION & ACADEMIC CREDENTIALS
                </p>
                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {profile.education.map((edu) => (
                    <div
                      key={edu.institution}
                      className="flex flex-col justify-between rounded-xl border border-[#E2E6EA] bg-white p-5 shadow-2xs transition-all hover:border-[#172C45]/30"
                    >
                      <div className="inline-flex h-12 w-fit items-center rounded-lg border border-[#E2E6EA] bg-white px-3 py-1.5">
                        <img
                          src={edu.logoSrc}
                          alt={edu.logoAlt}
                          className="h-8 sm:h-9 w-auto max-w-[165px] object-contain"
                          loading="lazy"
                        />
                      </div>
                      <div className="mt-3.5">
                        <p className="font-display text-xs font-bold uppercase tracking-wide text-navy">
                          {edu.institution}
                        </p>
                        <p className="mt-1 text-xs leading-snug text-steel">
                          {edu.degree}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <Button href="#experience" variant="secondary" className="w-full sm:w-auto" arrow>
                  View Career History
                </Button>
                <Button href="#contact" className="w-full sm:w-auto" arrow>
                  Discuss Availability
                </Button>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}

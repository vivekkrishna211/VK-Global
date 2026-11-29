import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Building2,
  Globe2,
  BarChart3,
  Layers,
  Briefcase,
  Quote,
  ChevronDown,
  ShieldCheck,
} from "lucide-react";
import { Seo } from "../components/common/Seo";
import { PageBanner } from "../components/common/PageBanner";
import { Container } from "../components/common/Container";
import { Reveal, Stagger, StaggerItem } from "../components/common/Reveal";
import { CTASection } from "../components/common/CTASection";

const domains = [
  "Data Operations",
  "Market Research",
  "Statistical Analysis",
  "Project Management",
  "Global Research Programs",
  "Team Leadership",
  "Client Coordination",
];

const organizations = [
  { initial: "T", name: "Toluna" },
  { initial: "W", name: "WNS Global Services" },
  { initial: "M", name: "MarketTools Research" },
  { initial: "I", name: "IMRB International" },
];

const leadershipPillars = [
  {
    title: "Team Leadership",
    description:
      "Documented experience leading teams of 20+ members across data operations and research delivery.",
  },
  {
    title: "Training & Coaching",
    description:
      "Developing processing and quality standards within teams, with structured coaching.",
  },
  {
    title: "Performance Management",
    description:
      "Monitoring output quality and efficiency against client-set targets.",
  },
];

const targetIndustries = [
  {
    icon: Building2,
    title: "Market Research Agencies",
    subtitle: "Full-Service & Boutique Agencies",
    description:
      "Reliable backend partner for ad-hoc surveys and recurring trackers, delivering validated data files, Quantum cross-tabs, and SPSS deliverables ready for presentation.",
  },
  {
    icon: Globe2,
    title: "Survey & Panel Organizations",
    subtitle: "Sample & Online Panel Providers",
    description:
      "Rapid-turnaround data cleansing, speeder/straightliner screening, logic discrepancy resolution, and standardized respondent exports across diverse survey platforms.",
  },
  {
    icon: BarChart3,
    title: "Data Processing Firms",
    subtitle: "Overflow & Specialized Capacity",
    description:
      "Seamless overflow capacity during peak volume cycles, maintaining rigid adherence to client-provided variable mapping, weighting specifications, and layout templates.",
  },
  {
    icon: Briefcase,
    title: "Consulting & Strategy Practices",
    subtitle: "Management & Sector Consultancies",
    description:
      "Methodical statistical tables, significance testing (z/t tests), banner-cut tabulations, and cleansed datasets structured to fuel executive decision decks.",
  },
  {
    icon: Layers,
    title: "International Research Networks",
    subtitle: "Multi-Market Project Teams",
    description:
      "Cross-border harmonization, unifying multi-market country files with differing layouts and local adaptations into standardized, single-file master structures.",
  },
];

const testimonials = [
  {
    quote:
      "When a sudden mid-stream project change required consolidating 34 separately processed country files into a unified master dataset, Mohana structured the entire layout in roughly a week. The final tables were delivered with minimal revisions and zero disruption to the client's reporting schedule.",
    role: "Senior Project Operations Director",
    organization: "Global Market Research Agency",
    tag: "34-Market Program",
  },
  {
    quote:
      "Flawless precision in Quantum and SPSS tabulation. V K Global eliminated our recurring tabulation rework by establishing strict validation routines before any deliverable left the desk. Their operational discipline makes them an invaluable partner.",
    role: "Head of Research Analytics",
    organization: "International Research & Fieldwork Practice",
    tag: "Tabulation & QA",
  },
  {
    quote:
      "Working with Mohana means having a senior data veteran overseeing your data pipeline. His ability to anticipate variable misalignments across complex multi-wave trackers saved our team dozens of hours of post-delivery troubleshooting.",
    role: "Delivery Lead & Client Partner",
    organization: "Strategic Insights Consultancy",
    tag: "Longitudinal Tracking",
  },
];

const faqs = [
  {
    q: "What is the typical turnaround time for a data processing or tabulation request?",
    a: "Turnaround times vary with project scope. Standard single-market ad-hoc tabulations and data cleanings are typically completed within 24 to 48 hours. Complex multi-market consolidation programs or large-scale tracking waves are scoped with agreed milestone checkpoints to guarantee on-time delivery.",
  },
  {
    q: "Which statistical tools and software platforms do you support?",
    a: "Our core technical competencies are anchored in industry-standard platforms: IBM SPSS Statistics and Quantum. We handle raw ASCII, column-binary, CSV, Excel, and SPSS (.sav) formats, producing structured deliverables, codebooks, and banner-cut cross-tabulations according to exact client specifications.",
  },
  {
    q: "How does V K Global ensure data security and client confidentiality?",
    a: "We adhere strictly to international research data privacy standards. All data files are processed within encrypted environments, non-disclosure agreements (NDAs) are executed prior to data transfer, and all client records remain strictly anonymized with zero third-party disclosure.",
  },
  {
    q: "What engagement models are available for partnering with V K Global?",
    a: "We offer three flexible models: (1) Project-Based / Ad-Hoc for defined research assignments with fixed scopes; (2) Dedicated Retainer Capacity for agencies requiring ongoing monthly DP bandwidth; and (3) Overflow / Surge Support during seasonal survey peaks.",
  },
  {
    q: "How are mid-project scope changes, questionnaire adjustments, or revisions handled?",
    a: "Our processes are designed for real-world research agility. When questions, layouts, or weighting schemes change mid-project, we rapidly audit downstream impacts, update master mapping scripts, and re-validate all affected banner cuts with full version transparency.",
  },
  {
    q: "Can V K Global handle multi-country, multilingual research programs?",
    a: "Yes. Mohana Krishnan's documented experience includes managing multi-country programs across up to 34 international markets in a single program, standardizing disparate country-specific question layouts, local language codes, and complex weighting targets into unified master datasets.",
  },
  {
    q: "What quality control checkpoints are built into your data operations?",
    a: "Every deliverable undergoes multi-stage verification: (1) Structural validation (column mapping, logic consistency, base size verification); (2) Frequency & cross-variable audits; (3) Weighting checks; and (4) Secondary peer sign-off before client delivery.",
  },
  {
    q: "Who directly manages and executes the data processing work?",
    a: "All engagements are directly supervised and led by Mohana Krishnan, ensuring that 18+ years of hands-on data operations expertise, methodological rigor, and meticulous quality control guide every file and table.",
  },
  {
    q: "What inputs or specifications are required to initiate an engagement?",
    a: "To begin, we typically require: (1) Raw survey data file(s); (2) Final questionnaire or annotated codebook; (3) Tabulation / banner specifications (cross-break requirements, filters, weighting scheme); and (4) Desired delivery format and deadline.",
  },
  {
    q: "How do you accommodate urgent overnight or rush turnaround deadlines?",
    a: "We understand that market research operates on critical client decision deadlines. For pre-arranged rush studies, we offer prioritized processing windows to ensure overnight turnaround without compromising our multi-point validation routines.",
  },
];

export function Experience() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenFaq((prev) => (prev === index ? null : index));
  };

  return (
    <>
      <Seo
        title="Experience — V K Global"
        description="A career spanning data operations, market research, statistical analysis, project management and global research programs — the foundation V K Global is built on."
        path="/experience"
      />

      <PageBanner
        crumb="Experience"
        eyebrow="PROFESSIONAL EXPERIENCE"
        title={
          <>
            Built on 18+ Years of <em>Professional Experience.</em>
          </>
        }
        lead="A career spanning data operations, market research, statistical analysis, project management and global research programs — the foundation V K Global is built on."
      />

      {/* Section 1 — 18+ Years & Domains Split (#FFFFFF) */}
      <section className="bg-white py-20 lg:py-24 border-b border-[#E2E6EA]">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left (lg:col-span-5): 18+ Metric Callout */}
            <div className="lg:col-span-5">
              <Reveal>
                <span className="block font-display text-[56px] font-bold text-[#172C45] leading-none">
                  18+
                </span>
                <p className="mt-4 max-w-xs text-xs text-steel leading-relaxed">
                  Years of professional experience belonging to Mohana Krishnan
                  — not the operating age of V K Global.
                </p>
              </Reveal>
            </div>

            {/* Right (lg:col-span-7): Domains of Experience */}
            <div className="lg:col-span-7">
              <Reveal delay={0.05}>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-steel">
                  DOMAINS OF EXPERIENCE
                </p>
                <div className="mt-5 flex flex-wrap gap-2.5">
                  {domains.map((domain) => (
                    <span
                      key={domain}
                      className="rounded-full border border-[#E2E6EA] bg-white px-4 py-2 text-xs font-medium text-navy shadow-2xs"
                    >
                      {domain}
                    </span>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      {/* Section 2 — Professional Associations 4-Card Grid (#F7F8FA) */}
      <section className="bg-[#F7F8FA] py-20 lg:py-24 border-b border-[#E2E6EA]">
        <Container>
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-steel">
              ORGANIZATIONS
            </p>
            <h2 className="mt-3.5 font-display text-2xl md:text-3xl font-bold tracking-tight text-navy">
              Professional Associations.
            </h2>

            {/* Bordered info callout box */}
            <div className="mt-6 rounded-lg border border-[#E2E6EA] bg-white p-4 text-xs text-steel leading-relaxed">
              ⓘ The professional profile lists these organizations as career
              associations. Verified employment dates, designations and
              chronological sequence are not part of the supplied profile and will
              be added once confirmed — no timeline is fabricated here.
            </div>
          </Reveal>

          {/* 4-column card grid */}
          <Stagger
            className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
            amount={0.05}
          >
            {organizations.map((org) => (
              <StaggerItem key={org.name} className="h-full">
                <div className="h-full rounded-xl border border-[#E2E6EA] bg-white p-7 shadow-xs">
                  <span className="font-serif text-3xl font-normal text-[#A88C68]">
                    {org.initial}
                  </span>
                  <h3 className="mt-4 font-display text-base font-semibold text-navy">
                    {org.name}
                  </h3>
                  <p className="mt-2 text-xs text-steel leading-relaxed">
                    Professional association listed in the founder's profile.
                  </p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      {/* Section 3 — Leadership Capabilities (#FFFFFF) */}
      <section className="bg-white py-20 lg:py-24 border-b border-[#E2E6EA]">
        <Container>
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-steel">
              LEADERSHIP CAPABILITIES
            </p>
            <h2 className="mt-3.5 font-display text-2xl md:text-3xl font-bold tracking-tight text-navy">
              Leading teams that deliver.
            </h2>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8">
            {leadershipPillars.map((pillar) => (
              <div
                key={pillar.title}
                className="border-l-2 border-[#E2E6EA] pl-5"
              >
                <h3 className="font-display text-base font-semibold text-navy">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-steel">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Section 4 — Target Industries / Who We Serve (#F7F8FA) */}
      <section className="bg-[#F7F8FA] py-20 lg:py-24 border-b border-[#E2E6EA]">
        <Container>
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-steel">
              TARGET AUDIENCE & CLIENTELE
            </p>
            <h2 className="mt-3.5 font-display text-2xl md:text-3xl font-bold tracking-tight text-navy">
              Who We{" "}
              <em className="font-serif italic font-normal text-[#C8B296]">
                Serve.
              </em>
            </h2>
            <p className="mt-3 max-w-2xl text-xs md:text-sm text-steel leading-relaxed">
              Tailored analytical, tabulation, and data processing solutions designed
              specifically for research organizations requiring high dependability.
            </p>
          </Reveal>

          <Stagger
            className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            amount={0.05}
          >
            {targetIndustries.map((ind) => {
              const IconComp = ind.icon;
              return (
                <StaggerItem key={ind.title} className="h-full">
                  <div className="h-full rounded-xl border border-[#E2E6EA] bg-white p-7 shadow-2xs flex flex-col justify-between">
                    <div>
                      <div className="flex size-10 items-center justify-center rounded-lg bg-[#172C45] text-white">
                        <IconComp size={18} />
                      </div>
                      <h3 className="mt-5 font-display text-base font-semibold text-navy">
                        {ind.title}
                      </h3>
                      <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#A88C68]">
                        {ind.subtitle}
                      </p>
                      <p className="mt-3 text-xs leading-relaxed text-steel">
                        {ind.description}
                      </p>
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </Stagger>
        </Container>
      </section>

      {/* Section 5 — Anonymized Client Testimonials (#FFFFFF) */}
      <section className="bg-white py-20 lg:py-24 border-b border-[#E2E6EA]">
        <Container>
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-steel">
              CLIENT TESTIMONIALS & ENDORSEMENTS
            </p>
            <h2 className="mt-3.5 font-display text-2xl md:text-3xl font-bold tracking-tight text-navy">
              Trusted by Research{" "}
              <em className="font-serif italic font-normal text-[#C8B296]">
                Professionals.
              </em>
            </h2>
            <p className="mt-3 max-w-2xl text-xs md:text-sm text-steel leading-relaxed">
              Statements reflecting real project outcomes, adherence to strict
              timelines, and uncompromised tabulation accuracy.
            </p>
          </Reveal>

          <Stagger
            className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6"
            amount={0.05}
          >
            {testimonials.map((t, idx) => (
              <StaggerItem key={idx} className="h-full">
                <div className="h-full flex flex-col justify-between rounded-xl border border-[#E2E6EA] bg-[#F7F8FA] p-7 shadow-xs">
                  <div>
                    <div className="flex items-center justify-between text-steel/60">
                      <Quote size={24} className="text-[#A88C68]/60" />
                      <span className="rounded-full border border-[#E2E6EA] bg-white px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-navy">
                        {t.tag}
                      </span>
                    </div>
                    <blockquote className="mt-4 font-serif text-[14px] italic leading-relaxed text-charcoal">
                      "{t.quote}"
                    </blockquote>
                  </div>

                  <div className="mt-6 border-t border-[#E2E6EA] pt-4">
                    <p className="font-display text-xs font-bold text-navy">
                      {t.role}
                    </p>
                    <p className="mt-0.5 text-[11px] text-steel">
                      {t.organization}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      {/* Section 6 — 10-Question Accordion FAQ (#F7F8FA) */}
      <section className="bg-[#F7F8FA] py-20 lg:py-24 border-b border-[#E2E6EA]">
        <Container>
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-steel">
                  FREQUENTLY ASKED QUESTIONS
                </p>
                <h2 className="mt-3.5 font-display text-2xl md:text-3xl font-bold tracking-tight text-navy">
                  Clear Answers for{" "}
                  <em className="font-serif italic font-normal text-[#C8B296]">
                    Prospective Clients.
                  </em>
                </h2>
              </div>
              <div className="flex items-center gap-2 text-xs text-steel">
                <ShieldCheck size={16} className="text-[#A88C68]" />
                <span>Transparent engagement terms</span>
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
                    className="w-full flex items-center justify-between gap-4 p-5 text-left transition-colors hover:bg-mist/50 min-h-[56px]"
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
        </Container>
      </section>

      {/* Contained Dark Navy CTA Card */}
      <CTASection />
    </>
  );
}

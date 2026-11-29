import { useParams, Link } from "react-router-dom";
import { Check, ArrowUpRight } from "lucide-react";
import { Seo } from "../components/common/Seo";
import { PageBanner } from "../components/common/PageBanner";
import { Container } from "../components/common/Container";
import { SectionHeading } from "../components/common/SectionHeading";
import { Reveal, Stagger, StaggerItem } from "../components/common/Reveal";
import { CTASection } from "../components/common/CTASection";
import { NotFound } from "./NotFound";
import { getCaseStudy } from "../data/caseStudy";

export function CaseStudyDetail() {
  const { slug } = useParams();
  const study = getCaseStudy(slug);

  if (!study) return <NotFound />;

  return (
    <>
      <Seo
        title={`${study.title} — ${study.marketsLabel} — V K Global`}
        description="Documented case study: 34 differently structured country datasets consolidated into one master dataset after a mid-project requirement change — delivered with minimal revisions."
        path={`/portfolio/${study.slug}`}
      />

      <PageBanner
        crumb="Case Study"
        eyebrow="CASE STUDY"
        title={
          <>
            {study.title} — <em>{study.marketsLabel}</em>.
          </>
        }
        lead={study.summary}
      />

      {/* Background */}
      <section className="bg-white">
        <Container className="grid gap-12 py-20 lg:grid-cols-[0.8fr,1.2fr] lg:gap-20 lg:py-24">
          <SectionHeading
            eyebrow="Project Background"
            title={
              <>
                How the Brief <em>Changed</em>.
              </>
            }
          />
          <Reveal delay={0.08}>
            <div className="space-y-5 text-[15px] leading-relaxed text-steel">
              {study.background.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              <div className="flex flex-wrap gap-2 pt-2">
                {study.tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-full border border-line bg-mist px-4 py-1.5 text-xs font-semibold text-navy"
                  >
                    {tool}
                  </span>
                ))}
                <span className="rounded-full border border-line bg-mist px-4 py-1.5 text-xs font-semibold text-navy">
                  {study.category}
                </span>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Challenges */}
      <section className="border-t border-line bg-mist">
        <Container className="py-20 lg:py-24">
          <SectionHeading
            eyebrow="The Challenge"
            title={
              <>
                Operational Complexity, <em>Resolved</em>.
              </>
            }
          />
          <Stagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" amount={0.05}>
            {study.challenges.map((challenge, index) => (
              <StaggerItem
                key={challenge.title}
                className="rounded-xl border border-line bg-white p-7"
              >
                <span className="text-[11px] font-semibold tracking-wider text-steel/70">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-2 font-display text-base font-semibold text-navy">
                  {challenge.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-steel">
                  {challenge.description}
                </p>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      {/* Approach — vertical numbered timeline */}
      <section className="bg-white">
        <Container className="grid gap-12 py-20 lg:grid-cols-[0.8fr,1.2fr] lg:gap-20 lg:py-24">
          <SectionHeading
            eyebrow="Structured Approach"
            title={
              <>
                Engineered Process & <em>Methodology</em>.
              </>
            }
            lead="The response to project requirements was disciplined and structural: establishing unified conventions, validating every checkpoint, and executing with systematic precision."
          />
          <Reveal delay={0.08}>
            <ol className="relative space-y-8 border-l border-line pl-8">
              {study.approach.map((step, index) => (
                <li key={step.title} className="relative">
                  <span
                    className="absolute -left-[41px] top-0.5 grid size-5 place-items-center rounded-full border border-line bg-white font-display text-[9px] font-bold text-navy"
                    aria-hidden="true"
                  >
                    {index + 1}
                  </span>
                  <h3 className="font-display text-base font-semibold text-navy">
                    {step.title}
                  </h3>
                  <p className="mt-2 max-w-xl text-sm leading-relaxed text-steel">
                    {step.description}
                  </p>
                </li>
              ))}
            </ol>
          </Reveal>
        </Container>
      </section>

      {/* Outcome */}
      <section className="border-t border-line bg-mist">
        <Container className="grid gap-12 py-20 lg:grid-cols-[1.1fr,0.9fr] lg:gap-16 lg:py-24">
          <div>
            <SectionHeading
              eyebrow="Verified Outcome"
              title={
                <>
                  Delivered. Then <em>Trusted Again</em>.
                </>
              }
            />
            <Stagger className="mt-10 space-y-5" amount={0.05}>
              {study.outcomes.map((outcome) => (
                <StaggerItem key={outcome.title} className="flex items-start gap-4">
                  <span
                    className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-navy text-white"
                    aria-hidden="true"
                  >
                    <Check size={12} strokeWidth={3} />
                  </span>
                  <div>
                    <h3 className="font-display text-[15px] font-semibold text-navy">
                      {outcome.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-steel">
                      {outcome.description}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </div>

          {/* Elevated highlight panel */}
          <Reveal delay={0.1}>
            <div className="rounded-xl bg-navy p-8 text-white lg:p-10">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-bronze">
                At a Glance
              </p>
              <dl className="mt-7 space-y-px overflow-hidden rounded-lg bg-white/10">
                {study.highlights.map((highlight) => (
                  <div key={highlight.label} className="bg-navy p-5">
                    <dt className="sr-only">{highlight.label}</dt>
                    <dd className="flex items-baseline justify-between gap-6">
                      <span className="font-display text-2xl font-bold tracking-tight text-white">
                        {highlight.value}
                      </span>
                      <span className="text-right text-xs leading-relaxed text-white/55">
                        {highlight.label}
                      </span>
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="mt-6 text-[11px] leading-relaxed text-white/40">{study.note}</p>
            </div>
          </Reveal>
        </Container>
      </section>

      <CTASection
        eyebrow="Similar Challenge?"
        title={
          <>
            Bring Your Most <em>Complex</em> Dataset.
          </>
        }
        text="If your data spans markets, structures and revised requirements, this is exactly the kind of program V K Global is built for."
        primaryLabel="Start a Conversation"
        secondaryLabel="View All Work"
        secondaryTo="/portfolio"
      />
      <p className="sr-only">
        <Link to="/portfolio">Back to portfolio</Link>
      </p>
      <div className="bg-white pb-4 text-center">
        <Link
          to="/portfolio"
          className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-navy"
        >
          Back to portfolio
          <ArrowUpRight size={12} aria-hidden="true" />
        </Link>
      </div>
    </>
  );
}

import { useParams, Link } from "react-router-dom";
import { Check, ArrowUpRight } from "lucide-react";
import { Seo } from "../components/common/Seo";
import { PageBanner } from "../components/common/PageBanner";
import { Container } from "../components/common/Container";
import { SectionHeading } from "../components/common/SectionHeading";
import { Reveal, Stagger, StaggerItem } from "../components/common/Reveal";
import { Button } from "../components/common/Button";
import { CTASection } from "../components/common/CTASection";
import { NotFound } from "./NotFound";
import { getService } from "../data/services";
import { caseStudy } from "../data/caseStudy";

export function ServiceDetail() {
  const { slug } = useParams();
  const service = getService(slug);

  if (!service) return <NotFound />;

  const number = ["01", "02", "03", "04"];

  return (
    <>
      <Seo
        title={`${service.title} — V K Global`}
        description={`${service.cardDescription} Delivered by V K Global with structured workflows, validation and reliable project coordination.`}
        path={`/services/${service.slug}`}
      />

      <PageBanner
        crumb={service.title}
        eyebrow="SERVICE LINE"
        title={
          <>
            {service.bannerTitle.pre} <em>{service.bannerTitle.em}</em>{" "}
            {service.bannerTitle.post}
          </>
        }
        lead={service.lead}
      />

      {/* Overview */}
      <section className="bg-white">
        <Container className="grid gap-14 py-20 lg:grid-cols-[1.1fr,0.9fr] lg:gap-20 lg:py-24">
          <div>
            <SectionHeading
              eyebrow="Service Overview"
              title={
                <>
                  What This Service <em>Covers</em>.
                </>
              }
            />
            <Reveal delay={0.08}>
              <div className="mt-7 space-y-5 text-[15px] leading-relaxed text-steel">
                {service.overview.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </Reveal>
          </div>
          <Reveal delay={0.12}>
            <div className="rounded-xl border border-line bg-mist p-8">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-bronze">
                At a Glance
              </p>
              <ul className="mt-6 space-y-3.5">
                {service.capabilities.slice(0, 5).map((capability) => (
                  <li key={capability.title} className="flex items-start gap-3 text-sm text-charcoal/85">
                    <Check size={15} strokeWidth={2.5} className="mt-0.5 shrink-0 text-navy" aria-hidden="true" />
                    {capability.title}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Detailed capabilities */}
      <section className="border-t border-line bg-mist">
        <Container className="py-20 lg:py-24">
          <SectionHeading
            eyebrow="Detailed Capabilities"
            title={
              <>
                Where the Work <em>Happens</em>.
              </>
            }
          />
          <Stagger className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3" amount={0.05}>
            {service.capabilities.map((capability, index) => (
              <StaggerItem
                key={capability.title}
                className="rounded-xl border border-line bg-white p-7 transition-colors duration-300 hover:border-navy/40"
              >
                <span className="text-[11px] font-semibold tracking-wider text-steel/70">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-2 font-display text-base font-semibold text-navy">
                  {capability.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-steel">
                  {capability.description}
                </p>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      {/* Typical requirements */}
      <section className="bg-white">
        <Container className="grid gap-12 py-20 lg:grid-cols-[0.8fr,1.2fr] lg:gap-20 lg:py-24">
          <SectionHeading
            eyebrow="Typical Project Requirements"
            title={
              <>
                What We Start <em>From</em>.
              </>
            }
            lead="Clients typically arrive with some combination of the following — and the engagement is shaped around what is actually available."
          />
          <Reveal delay={0.08}>
            <ul className="grid gap-x-12 sm:grid-cols-2">
              {service.requirements.map((requirement) => (
                <li
                  key={requirement}
                  className="flex items-start gap-3 border-b border-line py-4 text-sm text-charcoal/85"
                >
                  <span className="mt-[9px] h-px w-4 shrink-0 bg-bronze" aria-hidden="true" />
                  {requirement}
                </li>
              ))}
            </ul>
          </Reveal>
        </Container>
      </section>

      {/* Delivery approach + tools */}
      <section className="border-t border-line bg-mist">
        <Container className="py-20 lg:py-24">
          <SectionHeading
            eyebrow="Proposed Delivery Approach"
            title={
              <>
                How It <em>Runs</em>.
              </>
            }
          />
          <Stagger className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4" amount={0.05}>
            {service.approach.map((step, index) => (
              <StaggerItem key={step.title} className="border-t border-line pt-5">
                <span className="font-display text-sm font-bold tracking-wider text-bronze">
                  {number[index]}
                </span>
                <h3 className="mt-3 font-display text-[15px] font-semibold text-navy">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-steel">
                  {step.description}
                </p>
              </StaggerItem>
            ))}
          </Stagger>

          <Reveal delay={0.1}>
            <div className="mt-14 flex flex-wrap items-center gap-3 border-t border-line pt-10">
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-steel">
                Relevant technical expertise
              </span>
              {service.tools.map((tool) => (
                <span
                  key={tool}
                  className="rounded-full border border-line bg-white px-4 py-1.5 text-xs font-semibold text-navy"
                >
                  {tool}
                </span>
              ))}
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Related case study */}
      <section className="bg-white">
        <Container className="pb-20 lg:pb-24">
          <Reveal>
            <div className="grid items-center gap-8 rounded-xl bg-navy p-8 text-white lg:grid-cols-[1fr,auto] lg:p-12">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-bronze">
                  Related Case Study
                </p>
                <p className="mt-4 max-w-2xl font-display text-xl font-semibold leading-snug text-white md:text-2xl">
                  {service.caseNote}
                </p>
                <p className="mt-4 text-sm text-white/55">
                  {caseStudy.title} — {caseStudy.marketsLabel}
                </p>
              </div>
              <Button to={`/portfolio/${caseStudy.slug}`} variant="inverse" size="sm" arrow>
                Read Case Study
              </Button>
            </div>
          </Reveal>
          <p className="mt-8 text-center text-xs text-steel">
            Explore all service lines on the{" "}
            <Link
              to="/services"
              className="inline-flex items-center gap-1 font-semibold text-navy underline decoration-line underline-offset-4 transition-colors hover:decoration-navy"
            >
              services overview
              <ArrowUpRight size={12} aria-hidden="true" />
            </Link>
            .
          </p>
        </Container>
      </section>

      <CTASection
        eyebrow="Enquire"
        title={
          <>
            Discuss This <em>Service</em>.
          </>
        }
        text="Share your requirements and V K Global will respond with a structured view of how the work would be delivered."
        primaryLabel="Start a Conversation"
        secondaryLabel="Back to Services"
        secondaryTo="/services"
      />
    </>
  );
}

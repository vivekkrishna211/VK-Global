import { Button } from "../common/Button";
import { Container } from "../common/Container";
import { SectionHeading } from "../common/SectionHeading";
import { Reveal } from "../common/Reveal";
import { FounderPortrait } from "../visuals/FounderPortrait";
import { site } from "../../data/site";

const highlights = [
  "End-to-end data processing operations",
  "Analytics delivery, weighting & tabulation",
  "Leadership of teams of 20+ professionals",
  "International client & research-team coordination",
  "Data validation & quality control",
  "Process improvement & SOP development",
];

/**
 * Two-column founder introduction: true side-by-side grid with floating badges
 * and 6-bullet 2-column highlight grid.
 */
export function FounderIntro() {
  return (
    <section className="bg-mist">
      <Container className="py-20 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 xl:gap-16 items-center">
          {/* Left: Portrait card with floating badges (lg:col-span-5) */}
          <div className="lg:col-span-5 mx-auto w-full max-w-[380px] lg:max-w-none">
            <Reveal>
              <FounderPortrait showBadges />
            </Reveal>
          </div>

          {/* Right: Bio & 2-column bullet grid (lg:col-span-7) */}
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="The Consultancy"
              title={
                <>
                  Experience That Delivers <em>Confidence</em>.
                </>
              }
            />
            <Reveal delay={0.05}>
              <blockquote className="mt-7 border-l-2 border-bronze pl-5 text-[15px] leading-relaxed text-charcoal">
                "{site.founder.name} is a Data Operations and Market Research
                professional with over 18 years of experience in managing
                end-to-end data processing operations, analytics delivery,
                project management and global research programs."
              </blockquote>
              <p className="mt-6 text-[15px] leading-relaxed text-steel">
                V K Global brings that experience to every engagement: structured
                processing workflows, disciplined quality checks and coordinated
                delivery that research teams and clients can depend on — across
                single-market studies and multi-country programs alike.
              </p>

              {/* 6 founder highlights in a clean 2-column bulleted grid */}
              <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3">
                {highlights.map((line) => (
                  <li key={line} className="flex items-start gap-3 text-sm text-charcoal/85">
                    <span
                      className="mt-[7px] size-1.5 shrink-0 rounded-full bg-bronze"
                      aria-hidden="true"
                    />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-10">
                <Button to="/about" variant="secondary" arrow>
                  Read More
                </Button>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}

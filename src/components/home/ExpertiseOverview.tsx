import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Container } from "../common/Container";
import { SectionHeading } from "../common/SectionHeading";
import { Reveal } from "../common/Reveal";
import { expertiseHighlights } from "../../data/expertise";

/** Homepage technical expertise: structured 2-column capability list. */
export function ExpertiseOverview() {
  return (
    <section className="bg-mist">
      <Container className="py-20 lg:py-28">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <SectionHeading
            eyebrow="Technical Foundation"
            title={
              <>
                Built on Technical Knowledge and{" "}
                <em>Operational</em> Experience.
              </>
            }
            lead="Tools only matter when they are backed by judgment. Every engagement draws on deep, hands-on command of the research data pipeline — gained across 18+ years of delivery."
          />
          <Link
            to="/expertise"
            className="group inline-flex items-center gap-2 rounded-full border border-line bg-white px-5 py-2.5 text-xs font-semibold text-navy transition-all hover:border-navy"
          >
            View Full Expertise
            <ArrowRight
              size={13}
              className="transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>

        {/* Clean 2-column structured row list */}
        <Reveal delay={0.05} className="mt-14">
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-12 border-t border-[#E2E6EA]">
            {expertiseHighlights.map((item, index) => (
              <li
                key={item}
                className="py-4 border-b border-[#E2E6EA] flex items-center gap-3 text-[15px] font-medium text-[#172C45]"
              >
                <span
                  className="size-2 rounded-full bg-[#A88C68] shrink-0"
                  aria-hidden="true"
                />
                <span className="flex-1">{item}</span>
                <span className="text-[11px] font-semibold tracking-wider text-steel/60">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}

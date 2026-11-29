import { ShieldCheck, Database, Globe, CheckCircle, Sliders, Users } from "lucide-react";
import { Container } from "../common/Container";
import { SectionHeading } from "../common/SectionHeading";
import { Stagger, StaggerItem } from "../common/Reveal";

const valuePillars = [
  {
    icon: ShieldCheck,
    title: "18+ Years Proven Domain Expertise",
    description:
      "Every project is guided by Mohana Krishnan's nearly two decades of hands-on data operations and market research delivery experience.",
  },
  {
    icon: Database,
    title: "Specialized Tool Mastery (SPSS & Quantum)",
    description:
      "Deep technical proficiency in IBM SPSS Statistics and Quantum syntax, ensuring fast, reproducible cross-tabulations and weighting.",
  },
  {
    icon: Globe,
    title: "Multi-Market Global Scale",
    description:
      "Proven capability to harmonize complex multi-country studies across up to 34 international markets into single, unified master datasets.",
  },
  {
    icon: Users,
    title: "End-to-End Delivery Ownership",
    description:
      "Senior founder-led accountability on every file. No junior handoffs, no ambiguity — direct oversight from raw data to final tables.",
  },
  {
    icon: CheckCircle,
    title: "Rigorous Quality Control Routines",
    description:
      "Systematic multi-stage verification protocols checking base counts, cross-variable logic, and outlier distributions before delivery.",
  },
  {
    icon: Sliders,
    title: "Agile & Flexible Engagement Models",
    description:
      "Whether you need ad-hoc project support, dedicated monthly retainer capacity, or overflow bandwidth during peak fieldwork cycles.",
  },
];

export function ValueProposition() {
  return (
    <section className="bg-white py-20 lg:py-28 border-b border-[#E2E6EA]">
      <Container>
        <SectionHeading
          eyebrow="Why Choose V K Global"
          title={
            <>
              The Principles Behind <em>Dependable Delivery.</em>
            </>
          }
          lead="A specialized consultancy engineered around accuracy, operational discipline, and senior-led accountability for international research organizations."
        />

        <Stagger
          className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          amount={0.05}
        >
          {valuePillars.map((pillar) => {
            const IconComp = pillar.icon;
            return (
              <StaggerItem key={pillar.title} className="h-full">
                <div className="h-full rounded-xl border border-[#E2E6EA] bg-[#F7F8FA] p-7 shadow-2xs flex flex-col justify-between hover:border-[#172C45]/30 hover:bg-white transition-all">
                  <div>
                    <div className="flex size-10 items-center justify-center rounded-lg bg-[#172C45] text-white">
                      <IconComp size={18} />
                    </div>
                    <h3 className="mt-5 font-display text-base font-semibold text-navy leading-snug">
                      {pillar.title}
                    </h3>
                    <p className="mt-2.5 text-xs leading-relaxed text-steel">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>
      </Container>
    </section>
  );
}

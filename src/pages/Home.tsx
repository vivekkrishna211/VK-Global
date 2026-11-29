import { Seo } from "../components/common/Seo";
import { Hero } from "../components/home/Hero";
import { Ticker } from "../components/common/Ticker";
import { MetricsStrip } from "../components/home/MetricsStrip";
import { FounderIntro } from "../components/home/FounderIntro";
import { ServicesOverview } from "../components/home/ServicesOverview";
import { ValueProposition } from "../components/home/ValueProposition";
import { FeaturedProject } from "../components/home/FeaturedProject";
import { ExpertiseOverview } from "../components/home/ExpertiseOverview";
import { AssociationsStrip } from "../components/home/AssociationsStrip";
import { ProcessSection } from "../components/home/ProcessSection";
import { CTASection } from "../components/common/CTASection";

export function Home() {
  return (
    <>
      <Seo
        title="V K Global — Data Processing, Market Research & Analytics Consultancy"
        description="V K Global delivers professional data processing, market research and analytics solutions — backed by 18+ years of industry experience, SPSS & Quantum expertise and reliable project delivery."
        path="/"
      />
      <Hero />
      <Ticker />
      <MetricsStrip />
      <FounderIntro />
      <ServicesOverview />
      <ValueProposition />
      <FeaturedProject />
      <ExpertiseOverview />
      <AssociationsStrip />
      <ProcessSection />
      <CTASection
        eyebrow="Get in Touch"
        title={
          <>
            Let's Discuss Your Next <em>Project</em>.
          </>
        }
        text="Looking for reliable support with data processing, market research or analytical projects? Connect with V K Global to discuss your requirements."
        primaryLabel="Start a Conversation"
        secondaryLabel="Explore Expertise"
        secondaryTo="/expertise"
      />
    </>
  );
}

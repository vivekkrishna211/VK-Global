import { Seo } from "../components/common/Seo";
import { PageBanner } from "../components/common/PageBanner";
import { Container } from "../components/common/Container";
import { Reveal, Stagger, StaggerItem } from "../components/common/Reveal";
import { CTASection } from "../components/common/CTASection";
import { expertiseCategories } from "../data/expertise";

export function Expertise() {
  return (
    <>
      <Seo
        title="Expertise — V K Global"
        description="The capabilities behind every engagement, organized into seven working disciplines — statistical tools, data operations, quality, delivery, leadership, client management and process improvement."
        path="/expertise"
      />

      <PageBanner
        crumb="Expertise"
        eyebrow="EXPERTISE"
        title={
          <>
            Technical Knowledge. <em>Operational Experience.</em>
          </>
        }
        lead="The capabilities behind every engagement, organized into seven working disciplines — statistical tools, data operations, quality, delivery, leadership, client management and process improvement."
      />

      {/* 7-Card Categorized Capabilities Grid (#FFFFFF) */}
      <section className="bg-white py-20 lg:py-24 border-b border-[#E2E6EA]">
        <Container>
          <Stagger
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
            amount={0.05}
          >
            {expertiseCategories.map((category) => (
              <StaggerItem key={category.title} className="h-full">
                <div className="h-full rounded-xl border border-[#E2E6EA] bg-white p-7 shadow-xs">
                  <h2 className="border-b border-[#E2E6EA] pb-4 mb-4 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#172C45]">
                    {category.title}
                  </h2>
                  <ul className="space-y-3">
                    {category.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-xs text-charcoal/85 leading-relaxed"
                      >
                        <span
                          className="mt-1.5 size-1.5 shrink-0 rounded-full bg-[#A88C68]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </StaggerItem>
            ))}
          </Stagger>

          {/* Footnote below grid */}
          <Reveal delay={0.05} className="mt-12 border-t border-[#E2E6EA] pt-6">
            <p className="text-xs italic text-steel">
              Tools note: SPSS and Quantum are the statistical tools supported by
              the founder's professional profile. No additional technologies,
              certifications or expertise are claimed on this page.
            </p>
          </Reveal>
        </Container>
      </section>

      {/* Contained Dark Navy CTA Card */}
      <CTASection />
    </>
  );
}

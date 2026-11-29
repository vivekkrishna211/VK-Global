import { Seo } from "../components/common/Seo";
import { PageBanner } from "../components/common/PageBanner";
import { Container } from "../components/common/Container";

const sections = [
  {
    heading: "1. About these terms",
    body: [
      "These terms govern the use of this website and describe how engagements with V K Global are proposed. They are a draft prepared for launch and should be reviewed with legal counsel before the site goes live.",
    ],
  },
  {
    heading: "2. Services",
    body: [
      "V K Global provides data processing, market research data processing, statistical analysis and tabulation, data quality assurance, project and operations management, and process improvement services. The scope, deliverables, timelines and fees of any engagement are defined in a separate written proposal or agreement.",
    ],
  },
  {
    heading: "3. Website content",
    body: [
      "Content on this website is provided for general information. Statistics and case-study details reflect specific documented projects and do not constitute guarantees of results for future engagements.",
    ],
  },
  {
    heading: "4. Intellectual property",
    body: [
      "All content, branding and materials on this website belong to V K Global unless otherwise stated, and may not be reproduced without permission.",
    ],
  },
  {
    heading: "5. Enquiries and data",
    body: [
      "Details submitted through the enquiry form are handled as described in the privacy policy. Submitting an enquiry does not create a client relationship.",
    ],
  },
  {
    heading: "6. Liability",
    body: [
      "To the extent permitted by law, V K Global is not liable for indirect or consequential loss arising from use of this website. Liability for services is defined in the applicable service agreement.",
    ],
  },
  {
    heading: "7. Governing law",
    body: [
      "[CONFIGURE: governing jurisdiction to be confirmed.]",
    ],
  },
];

export function Terms() {
  return (
    <>
      <Seo
        title="Terms & Conditions — V K Global"
        description="Draft terms and conditions for the V K Global website."
        path="/terms"
      />
      <PageBanner
        crumb="Terms & Conditions"
        title={
          <>
            Terms & <em>Conditions</em>.
          </>
        }
        lead="Draft terms — to be finalized with legal counsel before launch."
      />
      <section className="bg-white">
        <Container className="max-w-3xl py-20 lg:py-24">
          <p className="text-xs uppercase tracking-[0.16em] text-steel">Last updated: [date to be added]</p>
          <div className="mt-10 space-y-10">
            {sections.map((section) => (
              <div key={section.heading}>
                <h2 className="font-display text-lg font-bold text-navy">{section.heading}</h2>
                <div className="mt-3 space-y-3 text-sm leading-relaxed text-steel">
                  {section.body.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}

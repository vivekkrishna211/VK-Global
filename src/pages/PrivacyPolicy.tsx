import { Seo } from "../components/common/Seo";
import { PageBanner } from "../components/common/PageBanner";
import { Container } from "../components/common/Container";

const sections = [
  {
    heading: "Overview",
    body: [
      "This privacy policy describes how information submitted through this website is handled. It is a draft prepared for launch and should be reviewed with legal counsel before the site goes live.",
    ],
  },
  {
    heading: "Information collected",
    body: [
      "When you use the enquiry form, we collect the details you choose to provide: your name, company, business email, phone number, country, service required, project description, expected timeline and any file you attach.",
      "No other personal data is collected, and no advertising or third-party tracking scripts are used.",
    ],
  },
  {
    heading: "How information is used",
    body: [
      "Information submitted through the enquiry form is used solely to understand and respond to your enquiry. It is not sold, rented or shared with third parties for marketing purposes.",
    ],
  },
  {
    heading: "Storage and security",
    body: [
      "Form submissions are retained only for as long as needed to handle your enquiry. Once a mail-delivery backend is configured, credentials are stored server-side and never exposed to the browser.",
    ],
  },
  {
    heading: "Your choices",
    body: [
      "You may request correction or deletion of the details you have submitted at any time, using any of the contact channels listed on the contact page once they are configured.",
    ],
  },
  {
    heading: "Contact",
    body: [
      "Questions about this policy can be directed to the contact details published on the contact page. [CONFIGURE: replace with the business email and phone once finalized.]",
    ],
  },
];

export function PrivacyPolicy() {
  return (
    <>
      <Seo
        title="Privacy Policy — V K Global"
        description="How V K Global handles information submitted through this website."
        path="/privacy-policy"
      />
      <PageBanner
        crumb="Privacy Policy"
        title={
          <>
            Privacy <em>Policy</em>.
          </>
        }
        lead="Draft policy — to be finalized with legal counsel before launch."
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

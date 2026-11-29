import { Seo } from "../components/common/Seo";
import { PageBanner } from "../components/common/PageBanner";
import { Container } from "../components/common/Container";
import { Reveal } from "../components/common/Reveal";
import { ContactInfo } from "../components/contact/ContactInfo";
import { ContactForm } from "../components/contact/ContactForm";

export function Contact() {
  return (
    <>
      <Seo
        title="Contact — V K Global"
        description="Tell us about your requirements and we'll be happy to discuss how V K Global can support your project."
        path="/contact"
      />

      <PageBanner
        crumb="Contact"
        eyebrow="CONTACT"
        title={
          <>
            Let's Talk About <em>Your Project.</em>
          </>
        }
        lead="Tell us about your requirements and we'll be happy to discuss how V K Global can support your project."
      />

      {/* 2-Column Contact Split (#FFFFFF) */}
      <section className="bg-white py-20 lg:py-24 border-b border-[#E2E6EA]">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left (lg:col-span-5): Contact Details & 5 stacked cards */}
            <div className="lg:col-span-5">
              <Reveal>
                <h2 className="font-display text-2xl font-bold text-navy">
                  Contact Details
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-steel">
                  Direct channels for reaching V K Global and Mohana Krishnan.
                  Reach out via email, phone, or WhatsApp — or use the enquiry form to send a detailed brief.
                </p>

                <div className="mt-8">
                  <ContactInfo />
                </div>
              </Reveal>
            </div>

            {/* Right (lg:col-span-7): Elevated form card */}
            <div className="lg:col-span-7">
              <Reveal delay={0.05}>
                <ContactForm />
              </Reveal>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

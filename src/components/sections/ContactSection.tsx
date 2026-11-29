import { Container } from "../common/Container";
import { SectionHeading } from "../common/SectionHeading";
import { Reveal } from "../common/Reveal";
import { ContactInfo } from "../contact/ContactInfo";
import { ContactForm } from "../contact/ContactForm";

export function ContactSection() {
  return (
    <section
      id="contact"
      className="scroll-mt-20 bg-white py-20 lg:py-28"
    >
      <Container>
        <SectionHeading
          eyebrow="Get in Touch"
          title={
            <>
              Let's Talk About <em>Your Project.</em>
            </>
          }
          description="Available directly for independent consulting, ad-hoc tabulation, data cleaning, and multi-market operations support, without agency overhead."
        />

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left (lg:col-span-5): Direct Contact Cards & Resume / CV Download */}
          <div className="lg:col-span-5">
            <Reveal>
              <ContactInfo />
            </Reveal>
          </div>

          {/* Right (lg:col-span-7): Direct Project Enquiry Form */}
          <div className="lg:col-span-7">
            <Reveal delay={0.05}>
              <ContactForm />
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}

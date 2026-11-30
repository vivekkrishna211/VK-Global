import { services } from "../../data/services";
import { Container } from "../common/Container";
import { SectionHeading } from "../common/SectionHeading";
import { Button } from "../common/Button";
import { Stagger, StaggerItem } from "../common/Reveal";
import { ServiceCard } from "../services/ServiceCard";

export function ServicesSection() {
  return (
    <section
      id="services"
      className="scroll-mt-20 border-b border-[#E2E6EA] bg-white py-20 lg:py-28"
    >
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-8">
          <SectionHeading
            eyebrow="What VK Global Offers"
            title={
              <>
                Capabilities Across the Data <em>Lifecycle</em>.
              </>
            }
            description="Six specialized consulting areas led and executed directly by Mohana Krishnan, covering every stage from raw survey intake to validated, presentation-ready delivery."
          />
          <Button href="#contact" variant="secondary" arrow>
            Request Support
          </Button>
        </div>

        <Stagger
          className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          amount={0.05}
        >
          {services.map((service) => (
            <StaggerItem key={service.slug} className="h-full">
              <ServiceCard service={service} />
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}

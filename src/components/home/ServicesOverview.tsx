import { services } from "../../data/services";
import { Container } from "../common/Container";
import { SectionHeading } from "../common/SectionHeading";
import { Button } from "../common/Button";
import { Stagger, StaggerItem } from "../common/Reveal";
import { ServiceCard } from "../services/ServiceCard";

/** Homepage 6-card services grid (3×2 on desktop). */
export function ServicesOverview() {
  return (
    <section className="bg-white">
      <Container className="py-20 lg:py-28">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <SectionHeading
            eyebrow="What We Do"
            title={
              <>
                Expertise Across the Data <em>Lifecycle</em>.
              </>
            }
            lead="Six focused service lines covering the full journey of research and operational data — from raw intake to validated, decision-ready delivery."
          />
          <Button to="/services" variant="secondary" arrow>
            View All Services
          </Button>
        </div>

        {/* 6 service cards in grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 */}
        <Stagger className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" amount={0.05}>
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

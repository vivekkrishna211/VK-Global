import { associations, associationsNote } from "../../data/associations";
import { Container } from "../common/Container";
import { Stagger, StaggerItem } from "../common/Reveal";

/** Restrained text-based presentation of the founder's professional associations. */
export function AssociationsStrip() {
  return (
    <section className="bg-white">
      <Container className="py-20 lg:py-24">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-steel">
            Professional Associations
          </p>
          <h2 className="mt-4 font-display text-2xl font-bold tracking-[-0.02em] text-navy md:text-3xl">
            A Career Spent Among <em>Established</em> Organizations.
          </h2>
        </div>

        <Stagger className="mx-auto mt-12 grid max-w-4xl gap-4 sm:grid-cols-2 lg:grid-cols-4" amount={0.05}>
          {associations.map((name) => (
            <StaggerItem
              key={name}
              className="rounded-lg border border-line bg-white px-6 py-6 text-center transition-colors duration-300 hover:border-navy/40"
            >
              <span className="font-display text-[15px] font-semibold leading-snug text-navy">
                {name}
              </span>
            </StaggerItem>
          ))}
        </Stagger>

        <p className="mx-auto mt-8 max-w-xl text-center text-xs italic leading-relaxed text-steel">
          {associationsNote}
        </p>
      </Container>
    </section>
  );
}

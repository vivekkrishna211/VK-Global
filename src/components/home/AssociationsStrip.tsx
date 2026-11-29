import { verifiedLogos } from "../../config/siteConfig";
import { Container } from "../common/Container";
import { Reveal } from "../common/Reveal";

/**
 * Hero credibility / associations strip rendering verified organization logos
 * (Toluna, MetrixLab, WNS Global Services, MarketTools, Kantar).
 */
export function AssociationsStrip() {
  return (
    <section
      className="border-b border-line bg-white py-10 sm:py-12"
      aria-label="Prior career associations"
    >
      <Container>
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
            <div className="shrink-0">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-steel">
                PRIOR CORPORATE BACKGROUND
              </p>
              <p className="mt-1 text-xs text-steel/80">
                18+ years across established global research organizations
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-5 flex-1 md:max-w-4xl lg:grid lg:grid-cols-5">
              {verifiedLogos.map((logo) => {
                const isStacked = logo.id === "metrixlab" || logo.id === "wns";
                return (
                  <div
                    key={logo.id}
                    className="group flex h-20 sm:h-24 w-[calc(50%-0.5rem)] sm:w-[calc(33.333%-0.875rem)] lg:w-auto items-center justify-center rounded-xl border border-[#E2E6EA] bg-white px-4 sm:px-5 transition-all duration-300 hover:border-[#172C45]/35 hover:shadow-xs"
                  >
                    <img
                      src={logo.src}
                      alt={logo.alt}
                      className={
                        isStacked
                          ? "h-10 sm:h-12 w-auto max-w-[140px] object-contain transition-transform duration-300 group-hover:scale-105"
                          : "h-7 sm:h-9 w-auto max-w-[165px] object-contain transition-transform duration-300 group-hover:scale-105"
                      }
                      loading="lazy"
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

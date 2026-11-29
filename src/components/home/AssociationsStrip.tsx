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
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1.5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-steel">
                PRIOR CORPORATE BACKGROUND
              </p>
              <p className="text-xs text-steel/80">
                18+ years across established global research organizations
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
              {verifiedLogos.map((logo) => {
                const isStacked = logo.id === "metrixlab" || logo.id === "wns";
                return (
                  <div
                    key={logo.id}
                    className="group flex h-20 sm:h-24 w-full items-center justify-center overflow-hidden rounded-xl border border-[#E2E6EA] bg-white px-4 py-3 transition-all duration-300 hover:border-[#172C45]/35 hover:shadow-xs"
                  >
                    <img
                      src={logo.src}
                      alt={logo.alt}
                      className={
                        isStacked
                          ? "max-h-12 sm:max-h-14 max-w-full w-auto h-auto object-contain transition-transform duration-300 group-hover:scale-105"
                          : "max-h-8 sm:max-h-10 max-w-full w-auto h-auto object-contain transition-transform duration-300 group-hover:scale-105"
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

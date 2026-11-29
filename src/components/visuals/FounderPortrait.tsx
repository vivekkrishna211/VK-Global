import { site } from "../../data/site";
import { cx } from "../../lib/cx";

/**
 * Clean typographic portrait placeholder for the founder.
 * Supports optional floating editorial badges.
 */
export function FounderPortrait({
  className,
  showBadges = false,
}: {
  className?: string;
  showBadges?: boolean;
}) {
  return (
    <div className={cx("relative w-full", className)}>
      <figure className="relative rounded-2xl border border-line bg-white p-3.5 shadow-sm">
        <div className="relative flex aspect-[4/5] flex-col items-center justify-center overflow-hidden rounded-xl bg-navy">
          {/* Subtle architectural dot grid */}
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage: "radial-gradient(rgba(255,255,255,0.2) 1px, transparent 1px)",
              backgroundSize: "20px 20px",
            }}
            aria-hidden="true"
          />
          <div className="absolute -right-16 -top-16 size-48 rounded-full bg-white/[0.05] blur-2xl" aria-hidden="true" />

          <span className="relative font-serif text-7xl sm:text-8xl text-white/90">
            {site.founder.initials}
          </span>
          <span className="relative mt-4 text-[10px] font-semibold uppercase tracking-[0.24em] text-white/50">
            {site.founder.name}
          </span>
        </div>

        <figcaption className="flex items-center justify-between px-3 pb-1 pt-3.5">
          <div>
            <span className="block font-display text-sm font-semibold text-navy">
              {site.founder.name}
            </span>
            <span className="mt-0.5 block text-xs text-steel">
              {site.founder.role}
            </span>
          </div>
          <span className="text-[11px] font-semibold tracking-wide text-bronze uppercase">
            18+ Years Exp
          </span>
        </figcaption>

        {showBadges && (
          <>
            {/* Floating top-left badge */}
            <div className="absolute -top-3.5 left-4 sm:left-5 bg-white border border-[#E2E6EA] text-[10px] tracking-[0.15em] uppercase px-3 py-1.5 sm:px-3.5 sm:py-1.5 rounded-full shadow-xs font-semibold text-navy">
              PHOTOGRAPH TO BE ADDED
            </div>

            {/* Floating bottom-right quote card with safe responsive containment */}
            <div className="absolute -bottom-4 right-2 sm:right-4 lg:-right-4 bg-white border border-[#E2E6EA] px-4 py-2.5 sm:px-5 sm:py-3 rounded-lg shadow-sm italic font-serif text-xs sm:text-sm text-[#172C45] max-w-[210px] sm:max-w-[240px]">
              "Precision in Data. Confidence in Decisions."
            </div>
          </>
        )}
      </figure>
    </div>
  );
}

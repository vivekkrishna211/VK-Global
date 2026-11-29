import { founder } from "../../config/siteConfig";
import { cx } from "../../lib/cx";

/**
 * Founder portrait card using the real high-resolution photograph.
 * Falls back gracefully to the typographic MK initials if the image fails to load.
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
        {/* Portrait image — object-cover object-top to keep the face fully visible */}
        <div className="relative flex aspect-[4/5] overflow-hidden rounded-xl bg-navy">
          <img
            src={founder.portraitSrc}
            alt={founder.portraitAlt}
            className="h-full w-full object-cover object-top"
            loading="lazy"
            onError={(e) => {
              /* Graceful fallback: show initials if image fails */
              const target = e.currentTarget;
              target.style.display = "none";
              const fallback = target.nextElementSibling as HTMLElement | null;
              if (fallback) fallback.style.display = "flex";
            }}
          />
          {/* Hidden initials fallback — shown only on image error */}
          <div
            className="absolute inset-0 items-center justify-center bg-navy"
            style={{ display: "none" }}
            aria-hidden="true"
          >
            <div
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage: "radial-gradient(rgba(255,255,255,0.2) 1px, transparent 1px)",
                backgroundSize: "20px 20px",
              }}
            />
            <span className="relative font-serif text-7xl sm:text-8xl text-white/90">
              {founder.initials}
            </span>
          </div>

          {/* Subtle gradient overlay at the bottom for name readability */}
          <div
            className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#172C45]/80 via-[#172C45]/30 to-transparent"
            aria-hidden="true"
          />

          {/* Founder name overlaid at the bottom of the portrait */}
          <div className="absolute inset-x-0 bottom-0 px-4 pb-4">
            <p className="font-display text-xs font-bold uppercase tracking-[0.16em] text-white/95">
              {founder.name}
            </p>
            <p className="mt-0.5 text-[11px] text-white/65">{founder.role}</p>
          </div>
        </div>

        <figcaption className="flex items-center justify-between px-3 pb-1 pt-3.5">
          <div>
            <span className="block font-display text-sm font-semibold text-navy">
              {founder.name}
            </span>
            <span className="mt-0.5 block text-xs text-steel">{founder.role}</span>
          </div>
          <span className="text-[11px] font-semibold tracking-wide text-bronze uppercase">
            18+ Years Exp
          </span>
        </figcaption>

        {showBadges && (
          <>
            {/* Floating bottom-right quote card */}
            <div className="absolute -bottom-4 right-2 sm:right-4 lg:-right-4 bg-white border border-[#E2E6EA] px-4 py-2.5 sm:px-5 sm:py-3 rounded-lg shadow-sm italic font-serif text-xs sm:text-sm text-[#172C45] max-w-[210px] sm:max-w-[240px]">
              "Precision in Data. Confidence in Decisions."
            </div>
          </>
        )}
      </figure>
    </div>
  );
}

import { site, tickerItems } from "../../data/site";
import { cx } from "../../lib/cx";

/** Full-width, bordered infinite ticker of uppercase capability keywords. */
export function Ticker({ className }: { className?: string }) {
  const row = (hidden: boolean) => (
    <ul
      aria-hidden={hidden || undefined}
      className="flex shrink-0 items-center gap-8 pr-8"
    >
      {tickerItems.map((item) => (
        <li key={item} className="flex items-center gap-8">
          <span className="whitespace-nowrap font-display text-xs font-semibold uppercase tracking-[0.18em] text-steel">
            {item}
          </span>
          <span className="text-bronze" aria-hidden="true">
            •
          </span>
        </li>
      ))}
    </ul>
  );

  return (
    <div
      className={cx("overflow-hidden border-y border-line bg-white py-4 marquee-hover", className)}
      aria-label={`${site.positioning} — capabilities`}
    >
      <div className="flex w-max animate-marquee">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}

import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import type { Service } from "../../data/services";
import { Icon } from "../common/Icon";
import { cx } from "../../lib/cx";

/**
 * Service card with crisp proportions, top-left icon badge, and bottom-pinned link.
 */
export function ServiceCard({
  service,
  detailed = false,
  className,
}: {
  service: Service;
  detailed?: boolean;
  className?: string;
}) {
  return (
    <Link
      to={`/services/${service.slug}`}
      className={cx(
        "group flex h-full min-h-[290px] flex-col justify-between rounded-xl border border-[#E2E6EA] bg-white p-8 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#172C45]/40",
        className,
      )}
    >
      <div>
        {/* Top-left icon badge: w-10 h-10 rounded-lg bg-[#F4F6F9] border border-[#E2E6EA] flex items-center justify-center text-[#172C45] */}
        <div className="flex size-10 items-center justify-center rounded-lg border border-[#E2E6EA] bg-[#F4F6F9] text-[#172C45] transition-colors duration-200 group-hover:bg-[#172C45] group-hover:text-white group-hover:border-[#172C45]">
          <Icon name={service.icon} size={18} />
        </div>

        <h3 className="mt-5 font-display text-lg font-semibold leading-snug text-navy">
          {service.title}
        </h3>
        <p className="mt-2.5 text-sm leading-relaxed text-steel">
          {service.cardDescription}
        </p>

        {detailed && (
          <ul className="mt-5 space-y-2 border-t border-line pt-4">
            {service.bullets.map((bullet) => (
              <li key={bullet} className="flex items-start gap-2.5 text-[13px] text-charcoal/80">
                <span className="mt-[7px] size-1 shrink-0 rounded-full bg-bronze" aria-hidden="true" />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Bottom link pinned to card bottom */}
      <span className="mt-auto inline-flex items-center gap-2 pt-6 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#172C45]">
        Explore Service
        <ArrowRight
          size={13}
          className="transition-transform duration-200 group-hover:translate-x-1"
          aria-hidden="true"
        />
      </span>
    </Link>
  );
}

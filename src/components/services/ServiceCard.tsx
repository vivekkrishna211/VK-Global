import type { Service } from "../../data/services";
import { Icon } from "../common/Icon";
import { cx } from "../../lib/cx";

/**
 * Self-contained service card displaying icon, scope summary, key deliverables,
 * and technical tool tags, without separate-page routing links.
 */
export function ServiceCard({
  service,
  className,
}: {
  service: Service;
  detailed?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cx(
        "group flex h-full flex-col justify-between rounded-xl border border-[#E2E6EA] bg-white p-7 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#172C45]/35 hover:shadow-xs",
        className,
      )}
    >
      <div>
        <div className="flex size-10 items-center justify-center rounded-lg border border-[#E2E6EA] bg-[#F4F6F9] text-[#172C45] transition-colors duration-200 group-hover:bg-[#172C45] group-hover:text-white group-hover:border-[#172C45]">
          <Icon name={service.icon} size={18} />
        </div>

        <h3 className="mt-5 font-display text-[17px] font-semibold leading-snug text-navy">
          {service.title}
        </h3>

        <p className="mt-2.5 text-sm leading-relaxed text-steel">
          {service.cardDescription}
        </p>

        <ul className="mt-5 space-y-2 border-t border-[#E2E6EA] pt-4">
          {service.bullets.map((bullet) => (
            <li
              key={bullet}
              className="flex items-start gap-2.5 text-xs text-charcoal/80 leading-relaxed"
            >
              <span
                className="mt-[6px] size-1 shrink-0 rounded-full bg-bronze"
                aria-hidden="true"
              />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 flex flex-wrap gap-1.5 pt-3 border-t border-[#E2E6EA]/70">
        {service.tools.map((tool) => (
          <span
            key={tool}
            className="rounded-md bg-[#F7F8FA] border border-[#E2E6EA] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-navy/80"
          >
            {tool}
          </span>
        ))}
      </div>
    </div>
  );
}

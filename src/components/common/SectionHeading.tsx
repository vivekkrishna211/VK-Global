import type { ReactNode } from "react";
import { cx } from "../../lib/cx";

/** Editorial section heading: eyebrow + display title + optional description. */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  dark = false,
  className,
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: string;
  align?: "left" | "center";
  dark?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cx(
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow && (
        <p
          className={cx(
            "text-xs font-semibold uppercase tracking-[0.16em]",
            dark ? "text-white/50" : "text-steel",
          )}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={cx(
          "mt-4 font-display text-[clamp(1.65rem,2.8vw,2.35rem)] font-bold leading-[1.18] tracking-[-0.02em]",
          dark ? "text-white" : "text-navy",
        )}
        style={{ textWrap: "balance" }}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cx(
            "mt-5 max-w-2xl text-base leading-relaxed",
            dark ? "text-white/70" : "text-steel",
            align === "center" && "mx-auto",
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}

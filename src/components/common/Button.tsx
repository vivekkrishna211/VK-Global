import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { cx } from "../../lib/cx";

type Variant = "primary" | "secondary" | "inverse";
type Size = "md" | "sm";

const base =
  "group inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-200 focus-visible:outline-white";

const variants: Record<Variant, string> = {
  primary: "bg-navy text-white hover:bg-navy-soft",
  secondary:
    "border border-line bg-white text-navy hover:border-navy focus-visible:outline-navy",
  inverse: "bg-white text-navy hover:bg-mist focus-visible:outline-white",
};

const sizes: Record<Size, string> = {
  md: "px-6 py-3 text-sm min-h-[44px]",
  sm: "px-5 py-2.5 text-[13px] min-h-[42px] sm:min-h-[44px]",
};

export function Button({
  children,
  to,
  href,
  onClick,
  type = "button",
  variant = "primary",
  size = "md",
  arrow = false,
  className,
  disabled,
}: {
  children: ReactNode;
  to?: string;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  variant?: Variant;
  size?: Size;
  arrow?: boolean;
  className?: string;
  disabled?: boolean;
}) {
  const classes = cx(base, variants[variant], sizes[size], disabled && "opacity-60", className);

  const content = (
    <>
      {children}
      {arrow && (
        <ArrowRight
          size={15}
          strokeWidth={2}
          className="transition-transform duration-200 group-hover:translate-x-[3px]"
          aria-hidden="true"
        />
      )}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes}>
        {content}
      </Link>
    );
  }
  if (href) {
    return (
      <a href={href} className={classes}>
        {content}
      </a>
    );
  }
  return (
    <button type={type} onClick={onClick} className={classes} disabled={disabled}>
      {content}
    </button>
  );
}

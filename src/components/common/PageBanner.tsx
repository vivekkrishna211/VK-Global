import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { Container } from "./Container";

/**
 * Dark Navy Page Hero Banner (#172C45 with subtle radial vignette).
 * Breadcrumb -> Eyebrow -> Main H1 with champagne bronze editorial italic -> Lead description.
 */
export function PageBanner({
  crumb,
  eyebrow,
  title,
  lead,
  children,
}: {
  crumb: string;
  eyebrow?: string;
  title: ReactNode;
  lead?: string;
  children?: ReactNode;
}) {
  return (
    <section
      className="relative overflow-hidden bg-[#172C45] text-white"
      style={{
        backgroundImage:
          "radial-gradient(ellipse 90% 75% at 50% 0%, rgba(31, 58, 90, 0.7) 0%, rgba(23, 44, 69, 1) 100%)",
      }}
    >
      {/* Subtle architectural ambient line detail */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255, 255, 255, 0.15) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.15) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
        aria-hidden="true"
      />

      <Container className="relative pb-16 pt-32 md:pb-20 md:pt-36">
        {/* 1. Breadcrumb (Home / PageName) in 12px muted slate (#8FA1B5) */}
        <nav aria-label="Breadcrumb">
          <ol className="flex items-center gap-1.5 text-[12px] text-[#8FA1B5]">
            <li>
              <Link
                to="/"
                className="transition-colors hover:text-white focus-visible:outline-white"
              >
                Home
              </Link>
            </li>
            <li aria-hidden="true" className="text-[#8FA1B5]/50">
              /
            </li>
            <li aria-current="page" className="text-white/80">
              {crumb}
            </li>
          </ol>
        </nav>

        {/* 2. Eyebrow label in 11px uppercase tracking-[0.18em] text-[#8FA1B5] */}
        {eyebrow && (
          <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8FA1B5]">
            {eyebrow}
          </p>
        )}

        {/* 3. Main H1 with fluid typography scaling & balance */}
        <h1
          className="mt-3.5 max-w-3xl font-display text-[clamp(1.95rem,3.6vw,2.875rem)] font-semibold leading-[1.12] tracking-[-0.02em] text-white [&>em]:font-serif [&>em]:italic [&>em]:font-normal [&>em]:text-[#C8B296]"
          style={{ textWrap: "balance" }}
        >
          {title}
        </h1>

        {/* 4. Lead description (max-w-[600px] text-[15px] leading-[1.65] text-[#B8C4D0]) */}
        {lead && (
          <p className="mt-5 max-w-[600px] text-[15px] leading-[1.65] text-[#B8C4D0]">
            {lead}
          </p>
        )}

        {children}
      </Container>
    </section>
  );
}

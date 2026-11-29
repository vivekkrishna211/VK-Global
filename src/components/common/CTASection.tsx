import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Reveal } from "./Reveal";

/**
 * Contained Dark Navy CTA Card (Above Footer on All Inner Pages).
 * Rounded-2xl bg-[#172C45] with subtle radial gradient, centered H2, subtitle, and white pill button.
 */
export function CTASection({
  title = (
    <>
      Let's Discuss Your <em>Next Project.</em>
    </>
  ),
  text = "Looking for reliable support with data processing, market research or analytical projects? Connect with V K Global to discuss your requirements.",
  primaryLabel = "Start a Conversation",
  primaryTo = "/contact",
}: {
  eyebrow?: string;
  title?: ReactNode;
  text?: string;
  primaryLabel?: string;
  primaryTo?: string;
  secondaryLabel?: string;
  secondaryTo?: string;
}) {
  return (
    <section className="bg-white py-4">
      <div className="mx-auto my-16 md:my-20 max-w-[1140px] px-6">
        <Reveal>
          <div
            className="relative overflow-hidden rounded-2xl bg-[#172C45] px-8 py-14 text-center text-white shadow-xl md:py-16"
            style={{
              backgroundImage:
                "radial-gradient(ellipse 80% 70% at 50% 20%, rgba(31, 58, 90, 0.8) 0%, rgba(23, 44, 69, 1) 100%)",
            }}
          >
            {/* Subtle corner glow */}
            <div
              className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-white/[0.04] blur-2xl"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-24 -left-24 size-72 rounded-full bg-bronze/10 blur-2xl"
              aria-hidden="true"
            />

            <h2 className="mx-auto max-w-2xl font-display text-2xl font-bold tracking-[-0.02em] text-white md:text-3xl [&>em]:font-serif [&>em]:italic [&>em]:font-normal [&>em]:text-[#C8B296]">
              {title}
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#B8C4D0]">
              {text}
            </p>

            <div className="mt-8 flex justify-center">
              <Link
                to={primaryTo}
                className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-xs md:text-sm font-semibold text-[#172C45] transition-all duration-200 hover:bg-[#F7F8FA] hover:shadow-md"
              >
                {primaryLabel}
                <ArrowRight
                  size={14}
                  className="transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

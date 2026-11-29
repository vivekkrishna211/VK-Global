import type { MouseEvent } from "react";
import { contact, navSections, profile } from "../../config/siteConfig";
import { scrollToSection } from "../../lib/scroll";

/** Minimal personal portfolio footer with smooth-scroll links and MK branding. */
export function Footer() {
  const handleAnchor = (e: MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    scrollToSection(id);
  };

  return (
    <footer className="relative overflow-hidden bg-[#172C45] text-white">
      <div className="mx-auto max-w-[1240px] px-6 md:px-10 pt-16 lg:pt-20 pb-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Col 1 (lg:col-span-5): MK Monogram + MOHANA KRISHNAN + tagline & summary */}
          <div className="lg:col-span-5">
            <a
              href="#home"
              onClick={(e) => handleAnchor(e, "home")}
              className="inline-flex items-center gap-2.5"
            >
              <span className="flex size-7 items-center justify-center rounded-md bg-white font-bold text-[11px] tracking-wider text-[#172C45]">
                {profile.initials}
              </span>
              <span className="font-display text-[13px] font-semibold tracking-[0.18em] text-white">
                {profile.wordmark}
              </span>
            </a>

            <p className="mt-5 text-[13px] leading-relaxed text-[#9FB0C2] max-w-sm">
              {profile.tagline} Independent Data Operations & Market Research
              Specialist offering 18+ years of expertise in SPSS, Quantum
              tabulation, statistical analysis, and multi-country quality
              assurance.
            </p>
          </div>

          {/* Col 2 (lg:col-span-3): NAVIGATION */}
          <nav aria-label="Footer Sections" className="lg:col-span-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/50">
              PORTFOLIO SECTIONS
            </p>
            <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2.5">
              {navSections.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={(e) => handleAnchor(e, item.id)}
                    className="text-xs text-white/70 transition-colors hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Col 3 (lg:col-span-4): DIRECT CONTACT */}
          <div className="lg:col-span-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/50">
              DIRECT CONTACT
            </p>
            <ul className="mt-5 space-y-2.5 text-xs">
              <li>
                <a
                  href={contact.emailHref}
                  className="text-white/75 transition-colors hover:text-white break-all"
                >
                  {contact.email}
                </a>
              </li>
              <li>
                <a
                  href={contact.phoneHref}
                  className="text-white/75 transition-colors hover:text-white"
                >
                  {contact.phone}
                </a>
              </li>
              <li>
                <a
                  href={contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/75 transition-colors hover:text-white"
                >
                  LinkedIn Profile ↗
                </a>
              </li>
              <li className="text-white/55">{contact.location}</li>
            </ul>
            <div className="mt-6 flex flex-wrap gap-2.5">
              <a
                href={contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#25D366]/40 bg-[#25D366]/10 px-5 py-2 text-xs font-medium text-[#25D366] transition-colors hover:bg-[#25D366] hover:text-white hover:border-[#25D366]"
              >
                WhatsApp Chat
              </a>
              <a
                href="#contact"
                onClick={(e) => handleAnchor(e, "contact")}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-2 text-xs font-medium text-white transition-colors hover:bg-white hover:text-[#172C45]"
              >
                Send an Enquiry
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Giant Outlined Watermark */}
      <div className="w-full overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none relative z-0 select-none text-center font-display text-[clamp(1.45rem,7.8vw,8rem)] font-bold tracking-[0.12em] text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.08)] leading-none max-w-[1440px] mx-auto -mb-[0.18em] whitespace-nowrap"
        >
          {profile.wordmark}
        </div>
      </div>

      {/* Minimal Personal Copyright Bar */}
      <div className="relative z-10 border-t border-white/10 bg-[#172C45]">
        <div className="mx-auto flex max-w-[1240px] flex-col items-center justify-between gap-3 px-6 py-5 text-xs text-white/45 md:flex-row md:px-10">
          <p>© 2026 {profile.name}. All rights reserved.</p>
          <p>{profile.positioning}</p>
        </div>
      </div>
    </footer>
  );
}

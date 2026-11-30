import type { MouseEvent } from "react";
import { brand, contact, navSections, profile } from "../../config/siteConfig";
import { scrollToSection } from "../../lib/scroll";

/** Footer for VK Global (run and led by Mohana Krishnan) with logo, anchor links, and direct contact. */
export function Footer() {
  const handleAnchor = (e: MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    scrollToSection(id);
  };

  return (
    <footer className="relative overflow-hidden bg-[#172C45] text-white">
      <div className="mx-auto max-w-[1240px] px-6 md:px-10 pt-16 lg:pt-20 pb-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Col 1 (lg:col-span-5): Approved VK Global logo + brand & leadership statement */}
          <div className="lg:col-span-5">
            <a
              href="#home"
              onClick={(e) => handleAnchor(e, "home")}
              className="inline-flex items-center gap-3"
            >
              <span className="flex h-10 items-center justify-center rounded-lg bg-white px-2.5 py-1.5 shadow-2xs">
                <img
                  src={brand.logoSrc}
                  alt={brand.logoAlt}
                  className="h-7 w-auto object-contain"
                />
              </span>
              <div className="flex flex-col leading-none">
                <span className="font-display text-sm font-bold tracking-[0.16em] text-white">
                  {brand.wordmark}
                </span>
                <span className="mt-1 text-[10px] font-medium uppercase tracking-widest text-[#9FB0C2]">
                  {brand.runBy}
                </span>
              </div>
            </a>

            <p className="mt-5 text-[13px] leading-relaxed text-[#9FB0C2] max-w-sm">
              VK Global | Data Operations & Market Research Specialist. Run and
              led by Mohana Krishnan, bringing 18+ years of expertise in SPSS,
              Quantum tabulation, statistical analysis, and multi-country
              quality assurance.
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
          className="pointer-events-none relative z-0 select-none text-center font-display text-[clamp(2.2rem,9.5vw,8rem)] font-bold tracking-[0.12em] text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.08)] leading-none max-w-[1440px] mx-auto -mb-[0.18em] whitespace-nowrap"
        >
          {brand.wordmark}
        </div>
      </div>

      {/* Brand Copyright Bar with Direct Links */}
      <div className="relative z-10 border-t border-white/10 bg-[#172C45]">
        <div className="mx-auto flex max-w-[1240px] flex-col items-center justify-between gap-3 px-6 py-5 text-xs text-white/55 md:flex-row md:px-10">
          <p>© 2026 {brand.companyName}. All rights reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-5">
            <a
              href="#home"
              onClick={(e) => handleAnchor(e, "home")}
              className="transition-colors hover:text-white"
            >
              Back to Top
            </a>
            <span className="text-white/25" aria-hidden="true">·</span>
            <a
              href={contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-white"
            >
              Mohana Krishnan on LinkedIn
            </a>
            <span className="text-white/25 hidden sm:inline" aria-hidden="true">·</span>
            <span className="hidden sm:inline text-white/40">{profile.positioning}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

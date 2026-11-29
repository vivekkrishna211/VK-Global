import { Link } from "react-router-dom";
import { services } from "../../data/services";
import { contact } from "../../config/siteConfig";

const companyLinks = [
  { label: "About", to: "/about" },
  { label: "Expertise", to: "/expertise" },
  { label: "Portfolio", to: "/portfolio" },
  { label: "Experience", to: "/experience" },
  { label: "Contact", to: "/contact" },
];

/** Corporate navy footer matching reference Emergent design pixel-for-pixel. */
export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#172C45] text-white">
      <div className="mx-auto max-w-[1240px] px-6 md:px-10 pt-16 lg:pt-20 pb-4">
        {/* 4-column layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Col 1 (lg:col-span-4): Logo + V K GLOBAL + tagline + bio */}
          <div className="lg:col-span-4">
            <Link to="/" className="flex items-center gap-2.5">
              <span className="flex size-7 items-center justify-center rounded-md bg-white font-bold text-sm text-[#172C45]">
                V
              </span>
              <span className="font-display text-[13px] font-semibold tracking-[0.18em] text-white">
                V K GLOBAL
              </span>
            </Link>

            <p className="mt-5 text-[13px] leading-relaxed text-[#9FB0C2] max-w-sm">
              Turning Complex Data Into Meaningful Insights. Professional data
              processing, market research and analytics consultancy led by Mohana
              Krishnan, Founder & Lead Consultant.
            </p>
          </div>

          {/* Col 2 (lg:col-span-3): SERVICES */}
          <nav aria-label="Footer — Services" className="lg:col-span-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/50">
              SERVICES
            </p>
            <ul className="mt-5 space-y-2.5">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    to={`/services/${service.slug}`}
                    className="text-xs leading-snug text-white/70 transition-colors hover:text-white"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Col 3 (lg:col-span-2): COMPANY */}
          <nav aria-label="Footer — Company" className="lg:col-span-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/50">
              COMPANY
            </p>
            <ul className="mt-5 space-y-2.5">
              {companyLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-xs text-white/70 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-5 flex items-center gap-2.5 pt-3 text-[11px] text-white/50">
              <Link to="/privacy-policy" className="hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <span>·</span>
              <Link to="/terms" className="hover:text-white transition-colors">
                Terms
              </Link>
            </div>
          </nav>

          {/* Col 4 (lg:col-span-3): CONTACT */}
          <div className="lg:col-span-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/50">
              CONTACT
            </p>
            <ul className="mt-5 space-y-2.5 text-xs">
              <li>
                <a
                  href={contact.emailHref}
                  className="text-white/70 transition-colors hover:text-white break-all"
                >
                  {contact.email}
                </a>
              </li>
              <li>
                <a
                  href={contact.phoneHref}
                  className="text-white/70 transition-colors hover:text-white"
                >
                  {contact.phone}
                </a>
              </li>
              <li className="text-white/40">[ City, India — to be confirmed ]</li>
            </ul>
            <div className="mt-6 flex flex-col gap-2">
              <a
                href={contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#25D366]/40 bg-[#25D366]/10 px-5 py-2 text-xs font-medium text-[#25D366] transition-colors hover:bg-[#25D366] hover:text-white hover:border-[#25D366]"
              >
                WhatsApp Chat
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-2 text-xs font-medium text-white transition-colors hover:bg-white hover:text-[#172C45]"
              >
                Discuss a Project
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Giant Outlined / Translucent Watermark with Ultrawide & Mobile Bounds */}
      <div className="w-full overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none relative z-0 select-none text-center font-display text-[clamp(3.25rem,13vw,11rem)] font-bold tracking-[0.14em] text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.08)] leading-none max-w-[1440px] mx-auto -mb-[0.22em]"
        >
          V K GLOBAL
        </div>
      </div>

      {/* Copyright & Tagline Bar */}
      <div className="relative z-10 border-t border-white/10 bg-[#172C45]">
        <div className="mx-auto flex max-w-[1240px] flex-col items-center justify-between gap-3 px-6 py-5 text-xs text-white/40 md:flex-row md:px-10">
          <p>© 2026 V K Global. All rights reserved.</p>
          <p>Data Processing · Market Research · Analytics</p>
        </div>
      </div>
    </footer>
  );
}

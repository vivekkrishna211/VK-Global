import { useEffect, useState } from "react";
import type { MouseEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Menu, X } from "lucide-react";
import { navSections, profile } from "../../config/siteConfig";
import { scrollToSection } from "../../lib/scroll";
import { Button } from "../common/Button";
import { cx } from "../../lib/cx";

/**
 * Sticky glassmorphic personal portfolio navbar:
 * MK monogram badge + MOHANA KRISHNAN wordmark, flat smooth-scroll navigation,
 * IntersectionObserver scroll-spy, and responsive mobile drawer.
 */
export function Navbar() {
  const [activeId, setActiveId] = useState<string>("home");
  const [mobileOpen, setMobileOpen] = useState(false);

  /* Lock body scroll while the mobile drawer is open */
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  /* Scroll-spy via IntersectionObserver for active section underline */
  useEffect(() => {
    const sections = navSections
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        // Pick the most prominent intersecting section
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-20% 0px -55% 0px",
        threshold: [0, 0.15, 0.4, 0.7],
      },
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (
    e: MouseEvent<HTMLAnchorElement>,
    id: string,
  ) => {
    e.preventDefault();
    setActiveId(id);
    setMobileOpen(false);
    document.body.style.overflow = "";
    requestAnimationFrame(() => {
      scrollToSection(id);
    });
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 w-full max-w-[1240px] items-center justify-between gap-3 px-4 sm:px-6 md:px-10">
        {/* Monogram Badge & Wordmark */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, "home")}
          className="flex items-center gap-2 sm:gap-2.5 shrink-0 min-h-[44px]"
          aria-label={`${profile.name}, scroll to top`}
        >
          <span className="flex size-7 shrink-0 items-center justify-center rounded-md bg-navy font-bold text-[11px] tracking-wider text-white">
            {profile.initials}
          </span>
          <span className="font-display text-xs sm:text-[13px] font-semibold tracking-[0.14em] sm:tracking-[0.18em] text-navy whitespace-nowrap">
            {profile.wordmark}
          </span>
        </a>

        {/* Flat Desktop Navigation */}
        <nav className="hidden items-center lg:flex" aria-label="Primary">
          <ul className="flex items-center gap-4 xl:gap-7 text-[13px] xl:text-sm">
            {navSections.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.id)}
                    className={cx(
                      "group relative py-2 font-medium transition-colors hover:text-navy whitespace-nowrap",
                      isActive ? "text-navy" : "text-charcoal/75",
                    )}
                  >
                    {item.label}
                    <span
                      className={cx(
                        "absolute inset-x-0 -bottom-[2px] h-[2px] origin-left bg-navy transition-transform duration-200",
                        isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
                      )}
                    />
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Right CTA Button */}
        <div className="hidden lg:block ml-2 xl:ml-4 shrink-0">
          <Button href="#contact" size="sm" arrow>
            Get in Touch
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          className="grid size-11 place-items-center rounded-lg text-navy transition-colors hover:bg-panel lg:hidden min-h-[44px] min-w-[44px]"
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          onClick={() => setMobileOpen((v) => !v)}
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-line bg-white lg:hidden shadow-lg"
          >
            <nav className="mx-auto max-w-[1240px] px-4 sm:px-6 py-4" aria-label="Mobile Navigation">
              <ul className="space-y-1">
                {navSections.map((item) => {
                  const isActive = activeId === item.id;
                  return (
                    <li key={item.id}>
                      <a
                        href={item.href}
                        onClick={(e) => handleNavClick(e, item.id)}
                        className={cx(
                          "flex min-h-[44px] items-center justify-between rounded-lg px-3 py-3 text-base font-medium transition-colors",
                          isActive
                            ? "bg-mist text-navy font-semibold"
                            : "text-charcoal/80 hover:bg-mist hover:text-navy",
                        )}
                      >
                        <span>{item.label}</span>
                        <ArrowRight size={15} className="text-bronze shrink-0" aria-hidden="true" />
                      </a>
                    </li>
                  );
                })}
              </ul>
              <div className="mt-4 pt-4 border-t border-line">
                <Button
                  href="#contact"
                  className="w-full min-h-[48px]"
                  onClick={() => {
                    setActiveId("contact");
                    setMobileOpen(false);
                    document.body.style.overflow = "";
                    requestAnimationFrame(() => {
                      scrollToSection("contact");
                    });
                  }}
                  arrow
                >
                  Get in Touch
                </Button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

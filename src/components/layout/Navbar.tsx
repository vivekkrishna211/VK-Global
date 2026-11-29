import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { nav, site } from "../../data/site";
import { services } from "../../data/services";
import { Icon } from "../common/Icon";
import { Button } from "../common/Button";
import { cx } from "../../lib/cx";

/**
 * Sticky glassmorphic navbar:
 * white/95 + backdrop blur + hairline border, animated services
 * mega-dropdown, active underline indicators and a mobile drawer.
 */
export function Navbar() {
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();
  const megaRef = useRef<HTMLLIElement>(null);
  const closeTimer = useRef<number | undefined>(undefined);

  const servicesActive = pathname.startsWith("/services");

  /* Close everything on route change */
  useEffect(() => {
    setMegaOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  /* Outside click + Escape close the mega menu */
  useEffect(() => {
    if (!megaOpen) return;
    const onPointerDown = (event: PointerEvent) => {
      if (megaRef.current && !megaRef.current.contains(event.target as Node)) {
        setMegaOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMegaOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [megaOpen]);

  /* Lock body scroll while the mobile drawer is open */
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const openMega = () => {
    window.clearTimeout(closeTimer.current);
    setMegaOpen(true);
  };
  const scheduleCloseMega = () => {
    closeTimer.current = window.setTimeout(() => setMegaOpen(false), 120);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 w-full max-w-[1240px] items-center justify-between px-6 md:px-10">
        {/* Logo Mark */}
        <Link to="/" className="flex items-center gap-2.5" aria-label={`${site.name} — home`}>
          <span className="flex size-7 items-center justify-center rounded-md bg-navy font-bold text-sm text-white">
            V
          </span>
          <span className="font-display text-[13px] font-semibold tracking-[0.18em] text-navy">
            V K GLOBAL
          </span>
        </Link>

        {/* Desktop navigation */}
        <nav className="hidden items-center lg:flex" aria-label="Primary">
          <ul className="flex items-center gap-3.5 xl:gap-7 text-[13px] xl:text-sm">
            {nav.map((item) =>
              "mega" in item && item.mega ? (
                <li
                  key={item.to}
                  ref={megaRef}
                  className="relative"
                  onMouseEnter={openMega}
                  onMouseLeave={scheduleCloseMega}
                >
                  <button
                    type="button"
                    aria-expanded={megaOpen}
                    aria-haspopup="true"
                    onClick={() => setMegaOpen((v) => !v)}
                    className={cx(
                      "group relative flex items-center gap-1.5 py-2 font-medium transition-colors hover:text-navy",
                      servicesActive || megaOpen ? "text-navy" : "text-charcoal/75",
                    )}
                  >
                    {item.label}
                    <ChevronDown
                      size={14}
                      className={cx("transition-transform duration-200", megaOpen && "rotate-180")}
                      aria-hidden="true"
                    />
                    <span
                      className={cx(
                        "absolute inset-x-0 -bottom-[2px] h-[2px] origin-left bg-navy transition-transform duration-200",
                        servicesActive || megaOpen
                          ? "scale-x-100"
                          : "scale-x-0 group-hover:scale-x-100",
                      )}
                    />
                  </button>
                </li>
              ) : (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    className={({ isActive }) =>
                      cx(
                        "group relative py-2 font-medium transition-colors hover:text-navy",
                        isActive ? "text-navy" : "text-charcoal/75",
                      )
                    }
                  >
                    {({ isActive }) => (
                      <>
                        {item.label}
                        <span
                          className={cx(
                            "absolute inset-x-0 -bottom-[2px] h-[2px] origin-left bg-navy transition-transform duration-200",
                            isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
                          )}
                        />
                      </>
                    )}
                  </NavLink>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="hidden lg:block ml-2 xl:ml-4">
          <Button to="/contact" size="sm" arrow>
            Discuss a Project
          </Button>
        </div>

        {/* Mobile toggle */}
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

      {/* Services mega-dropdown */}
      <AnimatePresence>
        {megaOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="absolute inset-x-0 top-full hidden lg:block"
          >
            <div className="mx-auto w-full max-w-[1240px] px-6 md:px-10">
              <div
                className="mt-1 w-full max-w-3xl rounded-xl border border-line bg-white p-6 shadow-xl shadow-navy/5"
                onMouseEnter={openMega}
                onMouseLeave={scheduleCloseMega}
              >
                <div className="grid grid-cols-2 gap-1">
                  {services.map((service) => (
                    <Link
                      key={service.slug}
                      to={`/services/${service.slug}`}
                      className="group flex gap-4 rounded-lg p-3 transition-colors hover:bg-mist"
                    >
                      <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-panel text-navy">
                        <Icon name={service.icon} size={18} />
                      </span>
                      <span>
                        <span className="flex items-center gap-2 font-display text-sm font-semibold text-navy">
                          {service.title}
                          <ArrowRight
                            size={13}
                            className="-translate-x-1 opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100"
                            aria-hidden="true"
                          />
                        </span>
                        <span className="mt-1 block text-xs leading-relaxed text-steel">
                          {service.cardDescription}
                        </span>
                      </span>
                    </Link>
                  ))}
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-line pt-4">
                  <span className="text-xs text-steel">
                    Six service lines across the data lifecycle.
                  </span>
                  <Link
                    to="/services"
                    className="group inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-navy"
                  >
                    All services
                    <ArrowRight
                      size={13}
                      className="transition-transform duration-200 group-hover:translate-x-[3px]"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto border-t border-line bg-white lg:hidden"
          >
            <div className="px-6 py-6">
              <ul className="space-y-1">
                {nav.map((item) => (
                  <li key={item.to}>
                    <NavLink
                      to={item.to}
                      className={({ isActive }) =>
                        cx(
                          "flex items-center rounded-lg px-4 py-3 min-h-[44px] font-display text-base font-semibold transition-colors",
                          isActive ? "bg-mist text-navy" : "text-charcoal hover:bg-mist",
                        )
                      }
                    >
                      {item.label}
                    </NavLink>
                  </li>
                ))}
              </ul>

              <div className="mt-6 border-t border-line pt-6">
                <p className="px-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-steel">
                  Service lines
                </p>
                <ul className="mt-3 grid gap-1">
                  {services.map((service) => (
                    <li key={service.slug}>
                      <Link
                        to={`/services/${service.slug}`}
                        className="flex items-center gap-3 rounded-lg px-4 py-3 min-h-[44px] text-sm text-charcoal transition-colors hover:bg-mist"
                      >
                        <Icon name={service.icon} size={16} className="text-navy shrink-0" />
                        <span>{service.title}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pb-4">
                <Button to="/contact" className="w-full min-h-[44px]">
                  Discuss a Project
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

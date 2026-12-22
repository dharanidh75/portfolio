import { useEffect, useState } from "react";

const NAV_LINKS = [
  { id: "hero",     label: "Home" },
  { id: "arcvex",   label: "Arcvex" },
  { id: "projects", label: "Projects" },
  { id: "about",    label: "About" },
  { id: "blog",     label: "Writing" },
  { id: "contact",  label: "Contact" },
];

export default function Navbar({ activeSection, scrollTo }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  // Monitor scroll for subtle elevation (compositor friendly)
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Accessibility: close mobile menu on Escape key (baseline-ui / WCAG 2.2)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && mobileOpen) {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileOpen]);

  // Accessibility: prevent body background scroll when mobile drawer is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const handleNavClick = (id) => {
    setMobileOpen(false);
    scrollTo(id);
  };

  return (
    <header
      className={`site-header${scrolled ? " is-scrolled" : ""}`}
      role="banner"
    >
      <div className="site-header-container">
        {/* Brand logo button - min 44x44px touch target (ui-ux-pro-max Touch & Interaction) */}
        <button
          type="button"
          className="header-brand-btn"
          onClick={() => handleNavClick("hero")}
          aria-label="Dharanidharan J - Return to top"
        >
          <span className="header-brand-monogram">DJ</span>
          <span className="header-brand-divider" aria-hidden="true" />
          <span className="header-brand-caption">PORTFOLIO</span>
        </button>

        {/* Desktop Navigation (Semantic nav & list; baseline-ui components) */}
        <nav className="header-nav" aria-label="Main Navigation">
          <ul className="header-nav-list" role="list">
            {NAV_LINKS.map(({ id, label }) => {
              const isActive = activeSection === id;
              return (
                <li key={id} role="listitem">
                  <button
                    type="button"
                    className={`header-nav-link${isActive ? " is-active" : ""}`}
                    onClick={() => handleNavClick(id)}
                    aria-current={isActive ? "page" : undefined}
                  >
                    <span className="header-nav-label">{label}</span>
                    {isActive && (
                      <span className="header-active-bar" aria-hidden="true" />
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Right Action / Mobile Toggle Area */}
        <div className="header-actions">
          {/* Accessible Mobile Menu Toggle Button (44x44px touch target) */}
          <button
            type="button"
            className={`header-mobile-toggle${mobileOpen ? " is-active" : ""}`}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
          >
            <span className="hamburger-box" aria-hidden="true">
              <span className="hamburger-bar bar-1" />
              <span className="hamburger-bar bar-2" />
              <span className="hamburger-bar bar-3" />
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Drawer Backdrop (Accessibility: click to dismiss) */}
      <div
        className={`header-backdrop${mobileOpen ? " is-visible" : ""}`}
        onClick={() => setMobileOpen(false)}
        aria-hidden="true"
      />

      {/* Mobile Drawer (Accessible modal dialog; baseline-ui & ui-ux-pro-max) */}
      <div
        id="mobile-nav-drawer"
        className={`header-mobile-drawer${mobileOpen ? " is-open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation Menu"
      >
        <div className="mobile-drawer-header">
          <span className="mobile-drawer-tag">[ SYSTEM NAVIGATION ]</span>
          <span className="mobile-drawer-sub">COIMBATORE // IN</span>
        </div>

        <ul className="mobile-nav-list" role="list">
          {NAV_LINKS.map(({ id, label }) => {
            const isActive = activeSection === id;
            return (
              <li key={id} role="listitem">
                <button
                  type="button"
                  className={`mobile-nav-link${isActive ? " is-active" : ""}`}
                  onClick={() => handleNavClick(id)}
                  aria-current={isActive ? "page" : undefined}
                >
                  <span className="mobile-nav-label">{label}</span>
                  {isActive && (
                    <span className="mobile-active-chip" aria-hidden="true">
                      ACTIVE
                    </span>
                  )}
                </button>
              </li>
            );
          })}
        </ul>

        <div className="mobile-drawer-footer">
          <button
            type="button"
            className="mobile-drawer-cta"
            onClick={() => handleNavClick("contact")}
          >
            GET IN TOUCH ↗
          </button>
        </div>
      </div>
    </header>
  );
}

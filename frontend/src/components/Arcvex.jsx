import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { ARCVEX_DATA } from "../data/portfolioData";

// Reduced-motion detection
const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const isMobile = () =>
  typeof window !== "undefined" && window.matchMedia("(max-width: 767px)").matches;

// Scroll-reveal variants (transform + opacity only — compositor-safe)
const contentVariants = {
  hidden: { opacity: 0, y: 36 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] } },
};

const staticVariants = {
  hidden: { opacity: 1, y: 0 },
  visible: { opacity: 1, y: 0 },
};

export default function Arcvex() {
  const sectionRef = useRef(null);
  const contentRef = useRef(null);
  const isInView = useInView(contentRef, { once: true, amount: 0.2 });

  const reduced = prefersReducedMotion() || isMobile();
  const variants = reduced ? staticVariants : contentVariants;

  const handleCtaClick = (e) => {
    if (!ARCVEX_DATA.ctaUrl) {
      e.preventDefault();
      const contactEl = document.getElementById("contact");
      if (contactEl) {
        contactEl.scrollIntoView({
          behavior: prefersReducedMotion() ? "auto" : "smooth",
        });
      }
    }
  };

  // Logo Strip Items: Only approved client logos (ARCVEX brand logo removed per request)
  const qualifyingClients = ARCVEX_DATA.clients.filter((c) => c.approved);
  const showLogoStrip = qualifyingClients.length >= 1;

  return (
    <section id="arcvex" className="arcvex-dark-section" ref={sectionRef}>
      {/* ── Background Watermark: Large ARCVEX logo (subtle decorative watermark) ── */}
      <div className="arcvex-watermark-wrap" aria-hidden="true">
        {ARCVEX_DATA.logoPath ? (
          <img
            src={ARCVEX_DATA.logoPath}
            alt=""
            className="arcvex-watermark-img"
            loading="lazy"
          />
        ) : null}
      </div>

      <div className="arcvex-inner-container">
        {/* Centered foreground content */}
        <motion.div
          ref={contentRef}
          className="arcvex-centered-content"
          variants={variants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {/* Small top label */}
          <span className="arcvex-top-label">{ARCVEX_DATA.sectionLabel}</span>

          {/* Refined tagline matching reference image */}
          {ARCVEX_DATA.tagline && (
            <p className="arcvex-tagline">{ARCVEX_DATA.tagline}</p>
          )}

          {/* Large solid bold type matching reference image */}
          <h2 className="arcvex-hero-title" aria-label="ARCVEX.">
            <span className="arcvex-title-text">{ARCVEX_DATA.brand}</span>
            <span className="arcvex-title-dot" aria-hidden="true" />
          </h2>

          {/* Role line */}
          <div className="arcvex-role-line">{ARCVEX_DATA.role}</div>

          {/* Approved copy */}
          <p className="arcvex-body-copy">{ARCVEX_DATA.copy}</p>

          {/* Primary CTA button */}
          {ARCVEX_DATA.ctaLabel && (
            <div className="arcvex-cta-wrap">
              {ARCVEX_DATA.ctaUrl ? (
                <a
                  href={ARCVEX_DATA.ctaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="arcvex-cta-btn"
                  aria-label={`${ARCVEX_DATA.ctaLabel} (opens in new tab)`}
                >
                  {ARCVEX_DATA.ctaLabel}
                </a>
              ) : (
                <button
                  type="button"
                  onClick={handleCtaClick}
                  className="arcvex-cta-btn"
                  aria-label={`${ARCVEX_DATA.ctaLabel} (scroll to contact)`}
                >
                  {ARCVEX_DATA.ctaLabel}
                </button>
              )}
            </div>
          )}
        </motion.div>

        {/* ── Logo Strip (pinned to bottom; fully visible in 100svh) ── */}
        {showLogoStrip && (
          <div className="arcvex-logo-strip-wrap" aria-label="Trusted by and partner marks">
            <div className="arcvex-strip-caption">Trusted by</div>
            <div className={`arcvex-logo-strip ${reduced ? "static-strip" : ""}`}>
              {qualifyingClients.map((item, idx) => {
                const imgClass = item.isMonochrome
                  ? "strip-logo-monochrome"
                  : "strip-logo-original";

                return (
                  <div key={item.name || idx} className="strip-item-cell">
                    {item.logo ? (
                      <img
                        src={item.logo}
                        alt={item.altText || item.name}
                        className={`strip-logo-img ${imgClass}`}
                        loading="eager"
                        onError={(e) => {
                          e.currentTarget.parentElement.style.display = "none";
                        }}
                      />
                    ) : (
                      <span className="strip-logo-text">{item.name}</span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}


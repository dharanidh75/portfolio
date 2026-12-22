import { useEffect, useRef } from "react";
import { CONTACT_DATA, ARCVEX_DATA } from "../data/portfolioData";

export default function Contact() {
  const itemsRef = useRef([]);

  useEffect(() => {
    const timer = setTimeout(() => {
      itemsRef.current.forEach((el) => el && el.classList.add("visible"));
    }, 150);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            observer.unobserve(e.target);
          }
        });
      },
      { threshold: 0.05 }
    );
    itemsRef.current.forEach((el) => el && observer.observe(el));
    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, []);

  const arcvexWebsiteUrl = CONTACT_DATA.arcvexCard?.url || ARCVEX_DATA.websiteUrl || ARCVEX_DATA.ctaUrl || "https://arcvex.tech";

  return (
    <section id="contact" className="contact-section">
      <div className="fade-in" ref={(el) => (itemsRef.current[0] = el)}>
        <div className="section-header">
          <span className="section-counter">06 /</span>
          <h2 className="section-title">Contact</h2>
        </div>
      </div>

      <div className="contact-inner">
        {/* LEFT COLUMN: Headline, subtext, and Email/GitHub/LinkedIn cards */}
        <div className="contact-left-col fade-in" ref={(el) => (itemsRef.current[1] = el)}>
          <h3 className="contact-headline">
            Let's build<br /><span>something great.</span>
          </h3>
          <p className="contact-sub">{CONTACT_DATA.subtext}</p>
          
          <div className="contact-links" role="list" aria-label="Social and Contact Links">
            {CONTACT_DATA.links.map(({ href, label, value, type }) => (
              <a
                key={label}
                className="contact-link"
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                role="listitem"
                aria-label={`${label}: ${value}${href.startsWith("http") ? " (opens in new tab)" : ""}`}
              >
                <div className="contact-link-icon" aria-hidden="true">
                  {type === "email" && (
                    <svg width="16" height="16" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5" fill="none">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                      <polyline points="22,6 12,13 2,6"/>
                    </svg>
                  )}
                  {type === "github" && (
                    <svg width="16" height="16" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5" fill="none">
                      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
                    </svg>
                  )}
                  {type === "linkedin" && (
                    <svg width="16" height="16" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5" fill="none">
                      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
                      <rect x="2" y="9" width="4" height="12"/>
                      <circle cx="4" cy="4" r="2"/>
                    </svg>
                  )}
                  {type === "leetcode" && (
                    <svg width="16" height="16" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5" fill="none">
                      <polyline points="16 18 22 12 16 6"/>
                      <polyline points="8 6 2 12 8 18"/>
                    </svg>
                  )}
                </div>
                <div className="contact-link-text">
                  <div className="contact-link-label">{label}</div>
                  <div className="contact-link-value">{value}</div>
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* RIGHT COLUMN: Quick Facts definition list card + Resume & ARCVEX cards */}
        <div
          className="contact-right-col fade-in"
          ref={(el) => (itemsRef.current[2] = el)}
        >
          {/* Quick Facts Card: Rendered as a proper definition list inside a styled card with dividers */}
          <div className="contact-facts-card">
            <div className="contact-facts-header">
              <span className="contact-facts-dot" aria-hidden="true" />
              <span className="contact-facts-title">Quick Facts</span>
            </div>
            <dl className="contact-facts-dl">
              {CONTACT_DATA.quickFacts.map(({ label, value, isAccent }) => (
                <div className="contact-fact-row" key={label}>
                  <dt className="contact-fact-dt">{label}</dt>
                  <dd className={`contact-fact-dd${isAccent ? " fact-accent" : ""}`}>
                    {isAccent && <span className="status-dot" aria-hidden="true" />}
                    <span>{value}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Two balancing cards: Resume & ARCVEX */}
          <div className="contact-extra-cards">
            {/* Resume Card (download PDF, new tab; hidden if missing) */}
            {CONTACT_DATA.resume?.url && (
              <a
                href={CONTACT_DATA.resume.url}
                target="_blank"
                rel="noopener noreferrer"
                download={CONTACT_DATA.resume.fileName}
                className="contact-link contact-action-card"
                aria-label="Download Resume PDF (opens in new tab)"
              >
                <div className="contact-link-icon" aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5" fill="none">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                    <polyline points="14 2 14 8 20 8"/>
                    <line x1="12" y1="18" x2="12" y2="12"/>
                    <polyline points="9 15 12 18 15 15"/>
                  </svg>
                </div>
                <div className="contact-link-text">
                  <div className="contact-link-label">Resume</div>
                  <div className="contact-link-value">{CONTACT_DATA.resume.fileName}</div>
                </div>
                <span className="contact-action-badge">Download ↗</span>
              </a>
            )}

            {/* ARCVEX Card (redirects to the external ARCVEX website) */}
            <a
              href={arcvexWebsiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-link contact-action-card"
              aria-label="Visit ARCVEX Studio Website (opens in new tab)"
            >
              <div className="contact-link-icon" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5" fill="none">
                  <polygon points="12 2 2 7 12 12 22 7 12 2"/>
                  <polyline points="2 17 12 22 22 17"/>
                  <polyline points="2 12 12 17 22 12"/>
                </svg>
              </div>
              <div className="contact-link-text">
                <div className="contact-link-label">Venture</div>
                <div className="contact-link-value">{CONTACT_DATA.arcvexCard?.label || "ARCVEX Studio"}</div>
              </div>
              <span className="contact-action-badge">{CONTACT_DATA.arcvexCard?.actionLabel || "Visit ↗"}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

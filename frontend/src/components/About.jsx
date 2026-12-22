import { useEffect, useRef } from "react";
import { ABOUT_DATA } from "../data/portfolioData";

// Reduced-motion detection
const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function About() {
  const itemsRef = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            observer.unobserve(e.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    itemsRef.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleArcvexScroll = (e) => {
    e.preventDefault();
    const targetId = ABOUT_DATA.aboutArcvex.ctaTargetId || "arcvex";
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({
        behavior: prefersReducedMotion() ? "auto" : "smooth",
      });
    }
  };

  return (
    <section id="about" className="about-section">
      <div className="about-inner">
        <div className="fade-in" ref={(el) => (itemsRef.current[0] = el)}>
          <div className="section-header">
            <span className="section-counter">{ABOUT_DATA.sectionCounter}</span>
            <h2 className="section-title">{ABOUT_DATA.sectionTitle}</h2>
          </div>
        </div>

        <div className="about-grid">
          {/* 1) About Me */}
          <div
            className="about-block about-me-block fade-in"
            ref={(el) => (itemsRef.current[1] = el)}
            aria-label="About Me"
          >
            <div className="about-bio-text">
              {ABOUT_DATA.bio.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {/* Education, Certification & Hackathon Highlights */}
            <div className="about-highlight" aria-label="Education Details">
              <span className="about-highlight-icon" aria-hidden="true">🎓</span>
              <div>
                <div className="about-highlight-title">{ABOUT_DATA.education.degree}</div>
                <div className="about-highlight-text">
                  {ABOUT_DATA.education.institution} · {ABOUT_DATA.education.period} · CGPA {ABOUT_DATA.education.cgpa}
                </div>
              </div>
            </div>

            {ABOUT_DATA.credentials?.map((cred) => (
              <div className="about-highlight" key={cred.title} style={{ marginTop: "12px" }}>
                <span className="about-highlight-icon" aria-hidden="true">{cred.icon}</span>
                <div>
                  <div className="about-highlight-title">{cred.title}</div>
                  <div className="about-highlight-text">{cred.text}</div>
                </div>
              </div>
            ))}
          </div>

          {/* 2) Tech Experience */}
          <div
            className="about-block about-tech-block fade-in"
            ref={(el) => (itemsRef.current[2] = el)}
            style={{ transitionDelay: "0.1s" }}
            aria-label="Tech Experience"
          >
            <p className="tech-intro-text">{ABOUT_DATA.techExperience.intro}</p>

            <div className="skills-grid-section">
              {ABOUT_DATA.techExperience.skillGroups.map(({ label, tags }) => (
                <div className="skill-group" key={label}>
                  <div className="skill-group-label">{label}</div>
                  <div className="skill-tags">
                    {tags.map((tag) => (
                      <span className="skill-tag" key={tag}>{tag}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 3) About ARCVEX */}
          <div
            className="about-block about-arcvex-block fade-in"
            ref={(el) => (itemsRef.current[3] = el)}
            style={{ transitionDelay: "0.2s" }}
            aria-label="About ARCVEX"
          >
            <div className="about-arcvex-card">
              <div className="about-arcvex-card-top">
                <h3 className="about-arcvex-title">
                  {ABOUT_DATA.aboutArcvex.title}
                  <span className="about-arcvex-dot">{ABOUT_DATA.aboutArcvex.titleDot}</span>
                </h3>
                <span className="about-arcvex-badge">{ABOUT_DATA.aboutArcvex.badge}</span>
              </div>
              <p className="about-arcvex-text">{ABOUT_DATA.aboutArcvex.text}</p>
              <div className="about-arcvex-cta-row">
                <a
                  href={`#${ABOUT_DATA.aboutArcvex.ctaTargetId || "arcvex"}`}
                  onClick={handleArcvexScroll}
                  className="about-arcvex-link"
                >
                  {ABOUT_DATA.aboutArcvex.ctaLabel}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

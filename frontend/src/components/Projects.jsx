import { useEffect, useRef } from "react";
import { FEATURED_PROJECTS } from "../data/portfolioData";

export default function Projects() {
  const rowsRef = useRef([]);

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
    rowsRef.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="projects" className="projects-section">
      <div
        className="fade-in"
        ref={(el) => (rowsRef.current[0] = el)}
      >
        <div className="section-header">
          <span className="section-counter">03 /</span>
          <h2 className="section-title">Selected Work</h2>
          <span className="section-meta">{String(FEATURED_PROJECTS.length).padStart(2, "0")} featured projects</span>
        </div>
      </div>

      <div className="project-list" role="feed" aria-label="Featured Projects">
        {FEATURED_PROJECTS.map((p, i) => (
          <article
            key={p.num}
            className="project-row fade-in"
            ref={(el) => (rowsRef.current[i + 1] = el)}
            style={{ transitionDelay: `${i * 0.08}s` }}
          >
            <div className="proj-meta">
              <div className="proj-num">{p.num}</div>
              {p.year && <div className="proj-year">{p.year}</div>}
            </div>

            <div className="proj-content">
              <div className="proj-heading-wrap">
                <h3 className="proj-title">{p.title}</h3>
                {(p.subtitle || p.fullTitle) && (
                  <span className="proj-subtitle">{p.subtitle || p.fullTitle}</span>
                )}
              </div>

              {(p.badge || p.hackathonChip) && (
                <div className="proj-badge-row">
                  {p.badge && <span className="proj-badge">{p.badge}</span>}
                  {p.hackathonChip && (
                    <span className="proj-hackathon-chip">
                      <span className="proj-hackathon-label">Hackathon:</span> {p.hackathonChip}
                    </span>
                  )}
                </div>
              )}

              {p.role && (
                <div className="proj-role-line">
                  <span className="proj-role-badge">My role: {p.role}</span>
                </div>
              )}

              <p className="proj-desc">{p.desc}</p>

              {p.highlights && p.highlights.length > 0 && (
                <ul className="proj-highlights">
                  {p.highlights.map((item, idx) => (
                    <li key={idx} className="proj-highlight-item">
                      <span className="proj-highlight-marker" aria-hidden="true">•</span>
                      <span className="proj-highlight-text">{item}</span>
                    </li>
                  ))}
                </ul>
              )}

              {p.privacyNote && (
                <p className="proj-privacy-note">
                  <span className="proj-privacy-tag" aria-hidden="true">🔒 Privacy Architecture:</span> {p.privacyNote}
                </p>
              )}
            </div>

            <div className="proj-right-col">
              <div className="proj-tags" aria-label="Technologies used">
                {p.tags.map((tag) => (
                  <span className="proj-tag" key={tag}>{tag}</span>
                ))}
              </div>

              <div className="proj-actions">
                {p.repoUrl && (
                  <a
                    className="proj-link"
                    href={p.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${p.title} repository on GitHub (opens in new tab)`}
                  >
                    Repo ↗
                  </a>
                )}
                {p.liveUrl && (
                  <a
                    className="proj-link proj-link-live"
                    href={p.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${p.title} live demonstration (opens in new tab)`}
                  >
                    Live ↗
                  </a>
                )}
                {p.blogUrl && (
                  <a
                    className="proj-link proj-link-post"
                    href={p.blogUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Read ${p.title} writeup on DEV.to (opens in new tab)`}
                  >
                    Read the post ↗
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

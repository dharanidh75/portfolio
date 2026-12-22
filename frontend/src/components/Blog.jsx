import { useEffect, useRef } from "react";
import { BLOG_POSTS } from "../data/portfolioData";

export default function Blog() {
  const rowsRef = useRef([]);

  useEffect(() => {
    const timer = setTimeout(() => {
      rowsRef.current.forEach((el) => el && el.classList.add("visible"));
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
    rowsRef.current.forEach((el) => el && observer.observe(el));
    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, []);

  return (
    <section id="blog" className="blog-section">
      <div
        className="fade-in"
        ref={(el) => (rowsRef.current[0] = el)}
      >
        <div className="section-header">
          <span className="section-counter">05 /</span>
          <h2 className="section-title">Writing</h2>
          <span className="section-meta">{BLOG_POSTS.length} post{BLOG_POSTS.length !== 1 ? "s" : ""}</span>
        </div>
      </div>

      <div className="blog-articles-container">
        {BLOG_POSTS.map((post, i) => (
          <article
            key={post.id}
            className="writing-featured-card fade-in"
            ref={(el) => (rowsRef.current[i + 1] = el)}
            style={{ transitionDelay: `${i * 0.1}s` }}
          >
            {/* LEFT COLUMN (sticky on desktop) */}
            <aside className="writing-left-col">
              <div className="writing-left-sticky">
                {post.platform && (
                  <div className="writing-platform-label">{post.platform}</div>
                )}

                {post.date && (
                  <div className="writing-date">{post.date}</div>
                )}

                {post.tags?.length > 0 && (
                  <div className="writing-tag-chips" aria-label="Tags">
                    {post.tags.map((tag) => (
                      <span key={tag} className="writing-tag-chip">
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}

                <div className="writing-actions">
                  {/* Read on DEV.to button - only shown if post.url is set */}
                  {post.url && (
                    <a
                      href={post.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="writing-cta-btn"
                      aria-label={`${post.ctaLabel || "Read on DEV.to"} (opens in new tab)`}
                    >
                      {post.ctaLabel || "Read on DEV.to"} ↗
                    </a>
                  )}

                  {/* View the repo button */}
                  {post.relatedRepoUrl && (
                    <a
                      href={post.relatedRepoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="writing-repo-btn"
                      aria-label={`${post.repoLabel || "View the repo"} on GitHub (opens in new tab)`}
                    >
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
                        <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
                      </svg>
                      <span>{post.repoLabel || "View the repo"} ↗</span>
                    </a>
                  )}
                </div>
              </div>
            </aside>

            {/* RIGHT COLUMN (content stream) */}
            <div className="writing-right-col">
              {/* 1. Title & 2-line summary */}
              <header className="writing-header">
                <h3 className="writing-title">{post.title}</h3>
                {post.summary && <p className="writing-summary">{post.summary}</p>}
              </header>

              {/* 2. The Idea */}
              {post.idea && (
                <section className="writing-block">
                  <h4 className="writing-subhead">The idea</h4>
                  <p className="writing-para">{post.idea}</p>
                </section>
              )}

              {/* 3. How it works: 5-step horizontal flow */}
              {post.howItWorks?.length > 0 && (
                <section className="writing-block">
                  <h4 className="writing-subhead">How it works</h4>
                  <div className="writing-flow-wrap">
                    <ol className="writing-flow-steps">
                      {post.howItWorks.map((step, idx) => (
                        <li key={step.step || idx} className="writing-flow-item">
                          <div className="writing-flow-node">
                            <span className="writing-flow-num">{step.step}</span>
                            <span className="writing-flow-text">{step.text}</span>
                          </div>
                          {idx < post.howItWorks.length - 1 && (
                            <span className="writing-flow-arrow" aria-hidden="true">→</span>
                          )}
                        </li>
                      ))}
                    </ol>
                  </div>
                </section>
              )}

              {/* 4. Key ideas: 4 cards */}
              {post.keyIdeas?.length > 0 && (
                <section className="writing-block">
                  <h4 className="writing-subhead">Key ideas</h4>
                  <div className="writing-key-grid">
                    {post.keyIdeas.map((idea) => (
                      <div key={idea.title} className="writing-key-card">
                        <h5 className="writing-key-title">{idea.title}</h5>
                        <p className="writing-key-desc">{idea.desc}</p>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* 5. Benchmark */}
              {post.benchmark && (
                <section className="writing-block">
                  <div className="writing-block-header">
                    <h4 className="writing-subhead">Benchmark</h4>
                    {post.benchmark.label && (
                      <span className="writing-benchmark-badge">{post.benchmark.label}</span>
                    )}
                  </div>

                  <div className="writing-table-scroll-wrap" tabIndex="0" role="region" aria-label="Benchmark comparison table">
                    <table className="writing-table">
                      <thead>
                        <tr>
                          <th>Metric</th>
                          <th>Dict</th>
                          <th>Redis</th>
                          <th>Vector DB</th>
                          <th className="col-filerag">FileRAG</th>
                        </tr>
                      </thead>
                      <tbody>
                        {post.benchmark.rows.map((row, rIdx) => (
                          <tr key={rIdx}>
                            <td className="row-metric">{row.metric}</td>
                            <td>{row.dict}</td>
                            <td>{row.redis}</td>
                            <td>{row.vectorDb}</td>
                            <td className="col-filerag">{row.fileRag}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {post.benchmark.caption && (
                    <p className="writing-caption">{post.benchmark.caption}</p>
                  )}
                </section>
              )}

              {/* 6. Honest limitations */}
              {post.limitations?.length > 0 && (
                <section className="writing-block">
                  <h4 className="writing-subhead">Honest limitations</h4>
                  <ul className="writing-limitations-list">
                    {post.limitations.map((limit, lIdx) => (
                      <li key={lIdx} className="writing-limitation-item">
                        <span className="limitation-bullet" aria-hidden="true">—</span>
                        <span>{limit}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {/* 7. Stack line */}
              {post.stack && (
                <div className="writing-stack-bar">
                  <span className="stack-label">Stack:</span>
                  <span className="stack-val">{post.stack}</span>
                </div>
              )}

              {/* 8. Final note */}
              {post.finalNote && (
                <div className="writing-final-note">
                  <span className="final-note-icon" aria-hidden="true">✦</span>
                  <p className="final-note-text">{post.finalNote}</p>
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

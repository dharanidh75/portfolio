import { useEffect, useState } from "react";
import dharaniPhoto from "./assets/dharani_profile.jpg";
import { HERO_DATA } from "../data/portfolioData";

const ROLE_CYCLE = HERO_DATA.roles;

export default function Hero({ scrollTo }) {
  const [typedText, setTypedText] = useState("");
  const [photoSrc, setPhotoSrc] = useState(dharaniPhoto);
  const [photoError, setPhotoError] = useState(false);

  // Typewriter cycling through HERO_DATA.roles
  useEffect(() => {
    let ri = 0, ci = 0, del = false, pause = 0;
    const interval = setInterval(() => {
      const t = ROLE_CYCLE[ri];
      if (!del) {
        if (ci < t.length) { setTypedText(t.slice(0, ++ci)); }
        else { pause++; if (pause > 22) { del = true; pause = 0; } }
      } else {
        if (ci > 0) { setTypedText(t.slice(0, --ci)); }
        else { del = false; ri = (ri + 1) % ROLE_CYCLE.length; }
      }
    }, 80);
    return () => clearInterval(interval);
  }, []);

  // Background removal: produces clean transparent cutout reliably across Firefox & Chromium
  useEffect(() => {
    let isMounted = true;

    const processCutout = (img) => {
      if (!isMounted) return;
      try {
        const origW = img.naturalWidth || 600;
        const origH = img.naturalHeight || 800;
        if (!origW || !origH) return;

        const maxDim = 600;
        const scale = Math.min(1, maxDim / Math.max(origW, origH));
        const w = Math.round(origW * scale);
        const h = Math.round(origH * scale);

        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d", { willReadFrequently: true });
        if (!ctx) return;

        ctx.drawImage(img, 0, 0, w, h);
        const imgData = ctx.getImageData(0, 0, w, h);
        const d = imgData.data;

        const visited = new Uint8Array(w * h);
        const queue = new Int32Array(w * h);
        let head = 0;
        let tail = 0;

        const isBgPixel = (idx) => {
          const r = d[idx], g = d[idx + 1], b = d[idx + 2];
          return Math.max(r, g, b) <= 28;
        };

        // Seed top, left, and right borders
        for (let x = 0; x < w; x++) {
          if (isBgPixel(x * 4)) {
            visited[x] = 1;
            queue[tail++] = x;
          }
        }
        for (let y = 0; y < h; y++) {
          const lIdx = y * w * 4;
          if (!visited[y * w] && isBgPixel(lIdx)) {
            visited[y * w] = 1;
            queue[tail++] = y * w;
          }
          const rIdx = (y * w + (w - 1)) * 4;
          if (!visited[y * w + (w - 1)] && isBgPixel(rIdx)) {
            visited[y * w + (w - 1)] = 1;
            queue[tail++] = y * w + (w - 1);
          }
        }

        // BFS traversal over connected studio background
        while (head < tail) {
          const p = queue[head++];
          const px = p % w;
          const py = (p / w) | 0;

          if (px > 0) {
            const n = p - 1;
            if (!visited[n] && isBgPixel(n * 4)) {
              visited[n] = 1;
              queue[tail++] = n;
            }
          }
          if (px < w - 1) {
            const n = p + 1;
            if (!visited[n] && isBgPixel(n * 4)) {
              visited[n] = 1;
              queue[tail++] = n;
            }
          }
          if (py > 0) {
            const n = p - w;
            if (!visited[n] && isBgPixel(n * 4)) {
              visited[n] = 1;
              queue[tail++] = n;
            }
          }
          if (py < h - 1) {
            const n = p + w;
            if (!visited[n] && isBgPixel(n * 4)) {
              visited[n] = 1;
              queue[tail++] = n;
            }
          }
        }

        // Remove background & feather hair outline
        for (let i = 0; i < visited.length; i++) {
          const pi = i * 4;
          if (visited[i] === 1) {
            d[pi + 3] = 0;
          } else {
            const maxVal = Math.max(d[pi], d[pi + 1], d[pi + 2]);
            if (maxVal < 45) {
              const px = i % w;
              const py = (i / w) | 0;
              const nearBg =
                (px > 0 && visited[i - 1]) ||
                (px < w - 1 && visited[i + 1]) ||
                (py > 0 && visited[i - w]) ||
                (py < h - 1 && visited[i + w]);
              if (nearBg) {
                d[pi + 3] = Math.max(0, Math.min(255, Math.round(((maxVal - 14) / 30) * 255)));
              }
            }
          }
        }

        ctx.putImageData(imgData, 0, 0);
        const dataUrl = canvas.toDataURL("image/png");
        if (dataUrl && dataUrl.length > 500 && isMounted) {
          setPhotoSrc(dataUrl);
        }
      } catch {
        // Safe graceful fallback keeps dharaniPhoto seamlessly
      }
    };

    const rawImg = new Image();
    rawImg.crossOrigin = "anonymous";
    rawImg.src = dharaniPhoto;

    if (rawImg.complete && rawImg.naturalWidth > 0) {
      processCutout(rawImg);
    } else if (rawImg.decode) {
      rawImg.decode().then(() => processCutout(rawImg)).catch(() => {
        rawImg.onload = () => processCutout(rawImg);
      });
    } else {
      rawImg.onload = () => processCutout(rawImg);
    }

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <section id="hero" className="hero">

      <div className="hero-inner">
        {/* ── Left column: Hero content, bio, CTAs & skills ── */}
        <div className="hero-content-col hero-left">
          <div className="hero-badge">
            <span className="hero-badge-dot" />
            {HERO_DATA.statusBadge}
          </div>

          <h1 className="hero-name">{HERO_DATA.name}</h1>

          <div className="hero-typed" aria-label={`Role: ${typedText}`}>
            <span aria-hidden="true">{typedText}</span>
            <span className="hero-typed-cursor" aria-hidden="true">_</span>
          </div>

          <p className="hero-bio">{HERO_DATA.bio}</p>

          {/* ── Tech Stack: floating pills, ordered (4 first, remaining down to that), no outer box ── */}
          <div className="hero-skills-floating">
            <div className="hero-skills-row">
              {HERO_DATA.skills.slice(0, 4).map(({ icon, label, symbol }) => (
                <div className="skill-pill" key={label}>
                  {icon ? (
                    <img src={icon} alt="" aria-hidden="true" />
                  ) : (
                    <span className="skill-pill-symbol" aria-hidden="true">
                      {symbol}
                    </span>
                  )}
                  <span className="skill-pill-label">{label}</span>
                </div>
              ))}
            </div>
            <div className="hero-skills-row">
              {HERO_DATA.skills.slice(4).map(({ icon, label, symbol }) => (
                <div className="skill-pill" key={label}>
                  {icon ? (
                    <img src={icon} alt="" aria-hidden="true" />
                  ) : (
                    <span className="skill-pill-symbol" aria-hidden="true">
                      {symbol}
                    </span>
                  )}
                  <span className="skill-pill-label">{label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* ── 4 CTAs ── */}
          <div className="hero-cta">
            <a
              id="hero-cta-resume"
              className="btn-primary"
              href={HERO_DATA.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Download resume PDF (opens in new tab)"
            >
              Resume ↗
            </a>

            <a
              id="hero-cta-github"
              className="btn-secondary"
              href={HERO_DATA.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile (opens in new tab)"
            >
              GitHub
            </a>

            <a
              id="hero-cta-linkedin"
              className="btn-secondary"
              href={HERO_DATA.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile (opens in new tab)"
            >
              LinkedIn
            </a>

            <button
              id="hero-cta-contact"
              className="btn-secondary"
              onClick={() => scrollTo("contact")}
            >
              Contact
            </button>
          </div>
        </div>

        {/* ── Right column: Photo (pushed to right corner, 10-20px gap from border) ── */}
        <div className="hero-photo-col hero-right">
          <div className="hero-photo-wrap">
            {!photoError ? (
              <img
                className="hero-portrait-img"
                src={photoSrc}
                alt="Dharanidharan J"
                onError={() => {
                  if (photoSrc !== dharaniPhoto) {
                    setPhotoSrc(dharaniPhoto);
                  } else {
                    setPhotoError(true);
                  }
                }}
              />
            ) : (
              <div className="hero-photo-placeholder" aria-label="Dharanidharan J initials">
                DJ
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="scroll-cue" aria-hidden="true">
        <span className="scroll-label">Scroll</span>
        <div className="scroll-line" />
      </div>
    </section>
  );
}

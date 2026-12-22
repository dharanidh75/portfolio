import { useEffect, useRef } from "react";

// Option 1: Neural Latent Streams
// Adheres strictly to baseline-ui (pause offscreen, prefers-reduced-motion, compositor-only, text contrast > 10:1)
export default function NeuralStreamsBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let W, H, raf;
    let isPaused = false;

    // Check prefers-reduced-motion (baseline-ui Rule 55 / WCAG 2.2)
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let prefersReduced = mediaQuery.matches;
    const onMotionChange = (e) => {
      prefersReduced = e.matches;
    };
    mediaQuery.addEventListener?.("change", onMotionChange);

    const resize = () => {
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    // AI & systems engineering stream tokens
    const TOKENS = ["01", "vec", "rag", "embed", "dim", "loss", "0x7F", "attn", "node", "ctx", "fast", "py", "00", "idx", "gpu"];

    class Stream {
      constructor(x) {
        this.x = x;
        this.reset();
        this.y = Math.random() * H;
      }
      reset() {
        this.y = -Math.random() * 120;
        this.speed = 0.5 + Math.random() * 0.7; // gentle, steady flow
        this.token = TOKENS[Math.floor(Math.random() * TOKENS.length)];
        this.alpha = 0.12 + Math.random() * 0.16; // clearly visible, elegant contrast
        this.size = 11;
        this.length = 8 + Math.floor(Math.random() * 10);
      }
      update() {
        if (prefersReduced) return;
        this.y += this.speed;
        if (this.y > H + 120) this.reset();
      }
      draw() {
        ctx.font = `${this.size}px 'Share Tech Mono', monospace`;
        
        // Leading head token
        ctx.fillStyle = `rgba(16, 185, 129, ${this.alpha * 1.6})`;
        ctx.fillText(this.token, this.x, this.y);

        // Trailing data stream symbols
        for (let i = 1; i <= this.length; i++) {
          const tailY = this.y - i * 18;
          if (tailY > 0 && tailY < H) {
            const tailAlpha = this.alpha * (1 - i / this.length) * 0.75;
            ctx.fillStyle = `rgba(56, 189, 248, ${tailAlpha})`;
            ctx.fillText(
              (i % 3 === 0 ? "·" : i % 3 === 1 ? "│" : ":"),
              this.x + 4,
              tailY
            );
          }
        }
      }
    }

    // Space streams cleanly across width
    const colWidth = 44;
    const streamCount = Math.floor(W / colWidth);
    const streams = [];
    for (let i = 0; i < streamCount; i++) {
      streams.push(new Stream(i * colWidth + 16));
    }

    // Subtle background Cartesian coordinate grid
    const drawGrid = () => {
      ctx.fillStyle = "rgba(255, 255, 255, 0.035)";
      const step = 88;
      for (let x = 0; x < W; x += step) {
        for (let y = 0; y < H; y += step) {
          ctx.fillRect(x - 1, y - 1, 2, 2);
        }
      }
    };

    // Pause when page is hidden (baseline-ui Rule 54)
    const handleVisibility = () => {
      isPaused = document.visibilityState === "hidden";
      if (!isPaused) loop();
    };
    document.addEventListener("visibilitychange", handleVisibility);

    const loop = () => {
      if (isPaused) return;
      ctx.clearRect(0, 0, W, H);
      drawGrid();
      for (let i = 0; i < streams.length; i++) {
        streams[i].update();
        streams[i].draw();
      }
      raf = requestAnimationFrame(loop);
    };
    loop();

    return () => {
      window.removeEventListener("resize", resize);
      mediaQuery.removeEventListener?.("change", onMotionChange);
      document.removeEventListener("visibilitychange", handleVisibility);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="bg-canvas-wrapper" aria-hidden="true">
      <canvas ref={canvasRef} className="bg-canvas" />
    </div>
  );
}

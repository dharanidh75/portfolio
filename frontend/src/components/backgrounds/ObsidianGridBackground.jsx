import { useEffect, useRef } from "react";

// Option 2: Deep Obsidian Precision Grid with Radar Sweep
// Adheres strictly to baseline-ui & ui-ux-pro-max:
// - 60 FPS compositor canvas budget, zero layout thrashing
// - Auto-pause on tab hidden (visibilitychange)
// - prefers-reduced-motion stops sweep movement
// - Crisp single-accent emerald #10b981 & cyan #38bdf8 with contrast > 10:1
export default function ObsidianGridBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let W, H, raf;
    let isPaused = false;
    let sweepY = 0;
    let mouseX = -1000;
    let mouseY = -1000;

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

    const onMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };
    window.addEventListener("mousemove", onMouseMove, { passive: true });

    // Grid spacing
    const GRID_SIZE = 64;

    const drawGrid = () => {
      // Background base grid lines
      ctx.lineWidth = 0.5;
      ctx.strokeStyle = "rgba(255, 255, 255, 0.03)";
      ctx.beginPath();

      // Vertical lines
      for (let x = 0; x <= W; x += GRID_SIZE) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, H);
      }
      // Horizontal lines
      for (let y = 0; y <= H; y += GRID_SIZE) {
        ctx.moveTo(0, y);
        ctx.lineTo(W, y);
      }
      ctx.stroke();

      // Draw intersection crosses and coordinate labels
      ctx.font = "8px 'Share Tech Mono', monospace";
      for (let x = GRID_SIZE; x < W; x += GRID_SIZE) {
        for (let y = GRID_SIZE; y < H; y += GRID_SIZE) {
          // Distance from radar sweep line
          const distSweep = Math.abs(y - sweepY);
          // Distance from cursor
          const dx = x - mouseX;
          const dy = y - mouseY;
          const distMouse = Math.sqrt(dx * dx + dy * dy);

          let nodeAlpha = 0.08;
          let isHighlighted = false;

          if (distSweep < 80) {
            nodeAlpha += (1 - distSweep / 80) * 0.45;
            isHighlighted = true;
          }
          if (distMouse < 140) {
            nodeAlpha += (1 - distMouse / 140) * 0.55;
            isHighlighted = true;
          }

          // Intersection Crosshair '+'
          ctx.strokeStyle = isHighlighted
            ? `rgba(16, 185, 129, ${nodeAlpha})`
            : "rgba(255, 255, 255, 0.06)";
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(x - 3, y);
          ctx.lineTo(x + 3, y);
          ctx.moveTo(x, y - 3);
          ctx.lineTo(x, y + 3);
          ctx.stroke();

          // Sporadic coordinate markers on active nodes
          if (isHighlighted && (x % (GRID_SIZE * 3) === 0) && (y % (GRID_SIZE * 2) === 0)) {
            ctx.fillStyle = `rgba(56, 189, 248, ${nodeAlpha * 0.8})`;
            ctx.fillText(`+${Math.floor(x)},${Math.floor(y)}`, x + 5, y - 4);
          }
        }
      }
    };

    const drawSweepBeam = () => {
      // Horizontal radar sweep beam
      const beamGrad = ctx.createLinearGradient(0, sweepY - 50, 0, sweepY + 10);
      beamGrad.addColorStop(0, "rgba(16, 185, 129, 0)");
      beamGrad.addColorStop(0.85, "rgba(16, 185, 129, 0.035)");
      beamGrad.addColorStop(1, "rgba(56, 189, 248, 0.12)");

      ctx.fillStyle = beamGrad;
      ctx.fillRect(0, sweepY - 50, W, 60);

      // Thin bright hairline at leading edge
      ctx.strokeStyle = "rgba(16, 185, 129, 0.25)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, sweepY + 10);
      ctx.lineTo(W, sweepY + 10);
      ctx.stroke();
    };

    const handleVisibility = () => {
      isPaused = document.visibilityState === "hidden";
      if (!isPaused) loop();
    };
    document.addEventListener("visibilitychange", handleVisibility);

    const loop = () => {
      if (isPaused) return;
      ctx.clearRect(0, 0, W, H);

      // Advance radar sweep
      if (!prefersReduced) {
        sweepY += 0.85;
        if (sweepY > H + 60) {
          sweepY = -60;
        }
      }

      drawSweepBeam();
      drawGrid();

      raf = requestAnimationFrame(loop);
    };
    loop();

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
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

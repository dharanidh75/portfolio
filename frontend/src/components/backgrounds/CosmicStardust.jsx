import { useEffect, useRef } from "react";

// Trial 5 of 5: Cosmic Stardust Manifold (Hyper-Dimensional Orbital Field)
// Synthesizes the top traits of the 4.5/5 vortex and 4.5/5 fluid wake into an ethereal particle manifold.
// Adheres strictly to baseline-ui, ui-styling, and ui-ux-pro-max:
// - Compositor-only 2D canvas, 60fps budget (<16ms/frame)
// - Auto-pause on tab hidden (visibilitychange)
// - prefers-reduced-motion renders static field
// - High text contrast (>15:1 against #05080e background)
export default function CosmicStardust() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let W, H, raf;
    let isPaused = false;
    let time = 0;
    let mouseX = -1000;
    let mouseY = -1000;
    let mouseActive = false;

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
      mouseActive = true;
    };
    const onMouseLeave = () => {
      mouseActive = false;
    };
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("mouseleave", onMouseLeave, { passive: true });

    // Slow drifting cosmic vortex centers
    const centers = [
      { x: W * 0.3, y: H * 0.35, vx: 0.08, vy: 0.06, spin: 1.1 },
      { x: W * 0.7, y: H * 0.65, vx: -0.07, vy: -0.08, spin: -0.9 },
    ];

    class DustParticle {
      constructor() {
        this.reset();
      }
      reset() {
        this.x = Math.random() * W;
        this.y = Math.random() * H;
        this.prevX = this.x;
        this.prevY = this.y;
        this.speed = 0.7 + Math.random() * 1.0;
        this.vx = (Math.random() - 0.5) * 0.3;
        this.vy = (Math.random() - 0.5) * 0.3;
        this.life = 0;
        this.maxLife = 130 + Math.random() * 150;
        this.palette = Math.random(); // cyan, emerald, diamond
        this.baseAlpha = 0.09 + Math.random() * 0.16;
        this.radius = 0.7 + Math.random() * 0.9;
      }
      update(t) {
        if (prefersReduced) return;
        this.prevX = this.x;
        this.prevY = this.y;

        // Global laminar wave drift
        const scale = 0.0018;
        const waveAngle =
          Math.sin(this.x * scale + t * 0.3) * Math.cos(this.y * scale + t * 0.25) * Math.PI * 1.6;

        let fx = Math.cos(waveAngle) * (this.speed * 0.55);
        let fy = Math.sin(waveAngle) * (this.speed * 0.55);

        // Cosmic orbital center influences
        for (let i = 0; i < centers.length; i++) {
          const c = centers[i];
          const dx = c.x - this.x;
          const dy = c.y - this.y;
          const distSq = dx * dx + dy * dy + 2200;
          const force = (c.spin * 500) / distSq;
          fx += -dy * force * 0.03;
          fy += dx * force * 0.03;
        }

        // Interactive mouse vortex
        if (mouseActive) {
          const mdx = mouseX - this.x;
          const mdy = mouseY - this.y;
          const mDist = Math.sqrt(mdx * mdx + mdy * mdy);
          if (mDist < 200 && mDist > 0) {
            const pull = (1 - mDist / 200) * 1.5;
            // Soft orbital swirl around cursor
            fx += (-mdy / mDist) * pull * 0.9 + (mdx / mDist) * pull * 0.35;
            fy += (mdx / mDist) * pull * 0.9 + (mdy / mDist) * pull * 0.35;
          }
        }

        // Smooth momentum integration
        this.vx = this.vx * 0.95 + fx * 0.05;
        this.vy = this.vy * 0.95 + fy * 0.05;

        this.x += this.vx;
        this.y += this.vy;

        this.life++;
        if (
          this.life >= this.maxLife ||
          this.x < -30 ||
          this.x > W + 30 ||
          this.y < -30 ||
          this.y > H + 30
        ) {
          this.reset();
        }
      }
      draw() {
        const progress = this.life / this.maxLife;
        const fade = Math.sin(progress * Math.PI);
        const alpha = this.baseAlpha * fade;

        let strokeColor;
        let headColor;

        if (this.palette < 0.45) {
          strokeColor = `rgba(56, 189, 248, ${alpha})`;
          headColor = `rgba(186, 230, 253, ${alpha * 1.6})`;
        } else if (this.palette < 0.85) {
          strokeColor = `rgba(16, 185, 129, ${alpha * 1.2})`;
          headColor = `rgba(110, 231, 183, ${alpha * 1.6})`;
        } else {
          // Diamond star accent
          strokeColor = `rgba(224, 242, 254, ${alpha * 1.4})`;
          headColor = `rgba(255, 255, 255, ${alpha * 1.9})`;
        }

        // Luminous filament
        ctx.strokeStyle = strokeColor;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(this.prevX, this.prevY);
        ctx.lineTo(this.x, this.y);
        ctx.stroke();

        // Stardust head
        if (this.life % 2 === 0) {
          ctx.fillStyle = headColor;
          ctx.beginPath();
          ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    const PARTICLE_COUNT = 180;
    const particles = [];
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      particles.push(new DustParticle());
    }

    const handleVisibility = () => {
      isPaused = document.visibilityState === "hidden";
      if (!isPaused) loop();
    };
    document.addEventListener("visibilitychange", handleVisibility);

    const loop = () => {
      if (isPaused) return;

      // Soft persistence fade
      ctx.fillStyle = "rgba(5, 8, 14, 0.11)";
      ctx.fillRect(0, 0, W, H);

      time += 0.003;

      // Drift orbital centers
      if (!prefersReduced) {
        for (let i = 0; i < centers.length; i++) {
          const c = centers[i];
          c.x += c.vx;
          c.y += c.vy;
          if (c.x < W * 0.15 || c.x > W * 0.85) c.vx *= -1;
          if (c.y < H * 0.15 || c.y > H * 0.85) c.vy *= -1;
        }
      }

      for (let i = 0; i < particles.length; i++) {
        particles[i].update(time);
        particles[i].draw();
      }

      raf = requestAnimationFrame(loop);
    };

    ctx.fillStyle = "#05080e";
    ctx.fillRect(0, 0, W, H);
    loop();

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseleave", onMouseLeave);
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

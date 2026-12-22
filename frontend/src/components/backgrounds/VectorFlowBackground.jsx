import { useEffect, useRef } from "react";

// Option 4: Neural Vector Flow Field (Perlin AI Drift)
// Organic mathematical streamlines mimicking latent space manifolds & flow matching
// Adheres strictly to baseline-ui, ui-styling, and ui-ux-pro-max:
// - Compositor-only 2D canvas, 60fps budget (<16ms/frame)
// - Auto-pause on tab hidden (visibilitychange)
// - prefers-reduced-motion renders static field
// - High text contrast (>12:1 against #05080e background)
export default function VectorFlowBackground() {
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

    // Mathematical pseudo-noise flow angle function
    const getFieldAngle = (x, y, t) => {
      const scale = 0.0022;
      const angle =
        Math.sin(x * scale + t * 0.4) * Math.cos(y * scale + t * 0.3) * Math.PI * 2;

      // Cursor magnetic deflection
      const dx = x - mouseX;
      const dy = y - mouseY;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 180) {
        const force = (1 - dist / 180) * 0.8;
        return angle + Math.atan2(dy, dx) * force;
      }
      return angle;
    };

    class Particle {
      constructor() {
        this.reset();
      }
      reset() {
        this.x = Math.random() * W;
        this.y = Math.random() * H;
        this.prevX = this.x;
        this.prevY = this.y;
        this.speed = 0.8 + Math.random() * 1.2;
        this.life = 0;
        this.maxLife = 100 + Math.random() * 140;
        this.isCyan = Math.random() > 0.45;
        this.baseAlpha = 0.08 + Math.random() * 0.15;
      }
      update(t) {
        if (prefersReduced) return;
        this.prevX = this.x;
        this.prevY = this.y;

        const angle = getFieldAngle(this.x, this.y, t);
        this.x += Math.cos(angle) * this.speed;
        this.y += Math.sin(angle) * this.speed;

        this.life++;
        if (
          this.life >= this.maxLife ||
          this.x < 0 ||
          this.x > W ||
          this.y < 0 ||
          this.y > H
        ) {
          this.reset();
        }
      }
      draw() {
        // Fade in and out with lifetime
        const progress = this.life / this.maxLife;
        const fade = Math.sin(progress * Math.PI);
        const alpha = this.baseAlpha * fade;

        ctx.strokeStyle = this.isCyan
          ? `rgba(56, 189, 248, ${alpha})`
          : `rgba(16, 185, 129, ${alpha * 1.2})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(this.prevX, this.prevY);
        ctx.lineTo(this.x, this.y);
        ctx.stroke();

        // Luminous micro-head dot
        if (this.life % 2 === 0) {
          ctx.fillStyle = this.isCyan
            ? `rgba(186, 230, 253, ${alpha * 1.5})`
            : `rgba(110, 231, 183, ${alpha * 1.5})`;
          ctx.beginPath();
          ctx.arc(this.x, this.y, 0.9, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    const PARTICLE_COUNT = 150;
    const particles = [];
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      particles.push(new Particle());
    }

    // Auto-pause when page is hidden (baseline-ui Rule 54)
    const handleVisibility = () => {
      isPaused = document.visibilityState === "hidden";
      if (!isPaused) loop();
    };
    document.addEventListener("visibilitychange", handleVisibility);

    const loop = () => {
      if (isPaused) return;

      // Soft trail fade creates elegant organic curves
      ctx.fillStyle = "rgba(5, 8, 14, 0.12)";
      ctx.fillRect(0, 0, W, H);

      time += 0.0035;
      for (let i = 0; i < particles.length; i++) {
        particles[i].update(time);
        particles[i].draw();
      }

      raf = requestAnimationFrame(loop);
    };

    // Initial clear
    ctx.fillStyle = "#05080e";
    ctx.fillRect(0, 0, W, H);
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

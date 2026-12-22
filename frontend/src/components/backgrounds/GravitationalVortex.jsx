import { useEffect, useRef } from "react";

// Trial 2: Gravitational Vortex Flux (Orbital Streamlines & Gravitational Lens)
// Fluid, orbital streamlines curving gracefully around celestial attractor nodes.
// Adheres strictly to baseline-ui, ui-styling, and ui-ux-pro-max:
// - Compositor-only 2D canvas, 60fps budget (<16ms/frame)
// - Auto-pause on tab hidden (visibilitychange)
// - prefers-reduced-motion renders static field
// - High text contrast (>14:1 against #05080e background)
export default function GravitationalVortex() {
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

    // 3 primary subtle attractor nodes that drift very slowly
    const attractors = [
      { x: W * 0.25, y: H * 0.4, vx: 0.12, vy: 0.08, strength: 1.2 },
      { x: W * 0.75, y: H * 0.55, vx: -0.1, vy: 0.12, strength: -1.0 },
      { x: W * 0.5, y: H * 0.75, vx: 0.08, vy: -0.1, strength: 0.9 },
    ];

    class VortexParticle {
      constructor() {
        this.reset();
      }
      reset() {
        this.x = Math.random() * W;
        this.y = Math.random() * H;
        this.prevX = this.x;
        this.prevY = this.y;
        this.vx = (Math.random() - 0.5) * 0.5;
        this.vy = (Math.random() - 0.5) * 0.5;
        this.life = 0;
        this.maxLife = 110 + Math.random() * 130;
        this.isCyan = Math.random() > 0.45;
        this.baseAlpha = 0.09 + Math.random() * 0.15;
      }
      update() {
        if (prefersReduced) return;
        this.prevX = this.x;
        this.prevY = this.y;

        let fx = 0;
        let fy = 0;

        // Influence of gravitational attractors (curl force)
        for (let i = 0; i < attractors.length; i++) {
          const a = attractors[i];
          const dx = a.x - this.x;
          const dy = a.y - this.y;
          const distSq = dx * dx + dy * dy + 1800;
          const force = (a.strength * 450) / distSq;
          // Perpendicular tangential orbital force
          fx += -dy * force * 0.025;
          fy += dx * force * 0.025;
        }

        // Mouse gravitational lens
        const mdx = mouseX - this.x;
        const mdy = mouseY - this.y;
        const mDistSq = mdx * mdx + mdy * mdy + 3000;
        if (mDistSq < 60000) {
          const mForce = 850 / mDistSq;
          fx += -mdy * mForce * 0.035;
          fy += mdx * mForce * 0.035;
        }

        // Apply acceleration with damping
        this.vx = (this.vx + fx) * 0.96;
        this.vy = (this.vy + fy) * 0.96;

        // Baseline gentle constant flow
        this.x += this.vx + 0.6;
        this.y += this.vy;

        this.life++;
        if (
          this.life >= this.maxLife ||
          this.x < -40 ||
          this.x > W + 40 ||
          this.y < -40 ||
          this.y > H + 40
        ) {
          this.reset();
        }
      }
      draw() {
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
      particles.push(new VortexParticle());
    }

    const handleVisibility = () => {
      isPaused = document.visibilityState === "hidden";
      if (!isPaused) loop();
    };
    document.addEventListener("visibilitychange", handleVisibility);

    const loop = () => {
      if (isPaused) return;

      // Soft trailing clear
      ctx.fillStyle = "rgba(5, 8, 14, 0.12)";
      ctx.fillRect(0, 0, W, H);

      // Move attractors gently
      if (!prefersReduced) {
        time += 0.003;
        for (let i = 0; i < attractors.length; i++) {
          const a = attractors[i];
          a.x += a.vx;
          a.y += a.vy;
          if (a.x < W * 0.15 || a.x > W * 0.85) a.vx *= -1;
          if (a.y < H * 0.2 || a.y > H * 0.8) a.vy *= -1;
        }
      }

      for (let i = 0; i < particles.length; i++) {
        particles[i].update();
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

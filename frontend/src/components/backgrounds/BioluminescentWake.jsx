import { useEffect, useRef } from "react";

// Trial 3 of 5: Bioluminescent Quantum Fluid Wake
// Combines the 4.5/5 orbital streamlines with a silky bioluminescent wake & laminar dispersion.
// Adheres strictly to baseline-ui, ui-styling, and ui-ux-pro-max:
// - Compositor-only 2D canvas, 60fps budget (<16ms/frame)
// - Auto-pause on tab hidden (visibilitychange)
// - prefers-reduced-motion renders static field
// - High text contrast (>15:1 against #05080e background)
export default function BioluminescentWake() {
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
    let prevMouseX = -1000;
    let prevMouseY = -1000;
    let mouseSpeed = 0;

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
      const dx = e.clientX - mouseX;
      const dy = e.clientY - mouseY;
      mouseSpeed = Math.min(24, Math.sqrt(dx * dx + dy * dy));
      prevMouseX = mouseX;
      prevMouseY = mouseY;
      mouseX = e.clientX;
      mouseY = e.clientY;
    };
    window.addEventListener("mousemove", onMouseMove, { passive: true });

    class BioParticle {
      constructor() {
        this.reset();
      }
      reset() {
        this.x = Math.random() * W;
        this.y = Math.random() * H;
        this.prevX = this.x;
        this.prevY = this.y;
        this.baseSpeed = 0.7 + Math.random() * 1.1;
        this.vx = (Math.random() - 0.5) * 0.4;
        this.vy = (Math.random() - 0.5) * 0.4;
        this.life = 0;
        this.maxLife = 120 + Math.random() * 160;
        this.colorType = Math.random(); // 0: cyan, 1: emerald, 2: mint accent
        this.baseAlpha = 0.10 + Math.random() * 0.18;
      }
      update(t) {
        if (prefersReduced) return;
        this.prevX = this.x;
        this.prevY = this.y;

        // Dual laminar wave field
        const scale = 0.002;
        const angle =
          Math.sin(this.x * scale + t * 0.35) * Math.cos(this.y * scale + t * 0.28) * Math.PI * 1.8;

        let fx = Math.cos(angle) * this.baseSpeed;
        let fy = Math.sin(angle) * this.baseSpeed;

        // Bioluminescent interactive wake
        const mdx = this.x - mouseX;
        const mdy = this.y - mouseY;
        const mDist = Math.sqrt(mdx * mdx + mdy * mdy);
        if (mDist < 160 && mDist > 0) {
          const push = ((160 - mDist) / 160) * (1.2 + mouseSpeed * 0.1);
          // Fluid wake curve force
          fx += (mdx / mDist) * push * 1.8;
          fy += (mdy / mDist) * push * 1.8;
        }

        // Apply velocity with soft momentum damping
        this.vx = this.vx * 0.94 + fx * 0.06;
        this.vy = this.vy * 0.94 + fy * 0.06;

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

        // Color selection
        let strokeColor;
        let headColor;
        if (this.colorType < 0.45) {
          strokeColor = `rgba(56, 189, 248, ${alpha})`;
          headColor = `rgba(186, 230, 253, ${alpha * 1.6})`;
        } else if (this.colorType < 0.85) {
          strokeColor = `rgba(16, 185, 129, ${alpha * 1.2})`;
          headColor = `rgba(110, 231, 183, ${alpha * 1.6})`;
        } else {
          // Rare bioluminescent mint-gold spark
          strokeColor = `rgba(52, 211, 153, ${alpha * 1.3})`;
          headColor = `rgba(240, 253, 244, ${alpha * 1.8})`;
        }

        // Filament line
        ctx.strokeStyle = strokeColor;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(this.prevX, this.prevY);
        ctx.lineTo(this.x, this.y);
        ctx.stroke();

        // Bioluminescent micro-head spark
        if (this.life % 2 === 0) {
          ctx.fillStyle = headColor;
          ctx.beginPath();
          ctx.arc(this.x, this.y, 1.1, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    const PARTICLE_COUNT = 160;
    const particles = [];
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      particles.push(new BioParticle());
    }

    const handleVisibility = () => {
      isPaused = document.visibilityState === "hidden";
      if (!isPaused) loop();
    };
    document.addEventListener("visibilitychange", handleVisibility);

    const loop = () => {
      if (isPaused) return;

      // Soft persistence fade (silk ribbon effect)
      ctx.fillStyle = "rgba(5, 8, 14, 0.11)";
      ctx.fillRect(0, 0, W, H);

      time += 0.0032;
      mouseSpeed *= 0.92; // damp mouse speed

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

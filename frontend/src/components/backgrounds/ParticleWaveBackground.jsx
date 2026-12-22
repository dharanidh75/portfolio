import { useEffect, useRef } from "react";

// Option 5: Deep Space Particle Wave Matrix (Minimalist 3D Wave Horizon)
// Organic 3D perspective data-wave undulating calmly in deep space.
// Adheres strictly to baseline-ui, ui-styling, and ui-ux-pro-max:
// - Compositor-only 2D canvas with 3D projection, 60fps budget (<16ms/frame)
// - Auto-pause on tab hidden (visibilitychange)
// - prefers-reduced-motion pauses wave ripple
// - Text contrast > 14:1 against #05080e background
export default function ParticleWaveBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let W, H, raf;
    let isPaused = false;
    let count = 0;
    let mouseX = 0;
    let mouseY = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;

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
      targetMouseX = (e.clientX - W / 2) * 0.08;
      targetMouseY = (e.clientY - H / 2) * 0.08;
    };
    window.addEventListener("mousemove", onMouseMove, { passive: true });

    // Grid matrix parameters
    const SEPARATION = 42;
    const AMOUNTX = 46;
    const AMOUNTY = 38;

    const handleVisibility = () => {
      isPaused = document.visibilityState === "hidden";
      if (!isPaused) loop();
    };
    document.addEventListener("visibilitychange", handleVisibility);

    const loop = () => {
      if (isPaused) return;

      ctx.clearRect(0, 0, W, H);

      // Smooth mouse damping
      mouseX += (targetMouseX - mouseX) * 0.05;
      mouseY += (targetMouseY - mouseY) * 0.05;

      const fov = 340;
      const cameraY = H * 0.62 + mouseY;
      const cameraX = W * 0.5 + mouseX;

      // Draw 3D particle wave
      for (let ix = 0; ix < AMOUNTX; ix++) {
        for (let iy = 0; iy < AMOUNTY; iy++) {
          // World 3D positions
          const x3d = (ix - AMOUNTX / 2) * SEPARATION;
          const z3d = (AMOUNTY - iy) * SEPARATION * 1.4; // depth distance

          // Wave height calculation using dual mathematical sine harmonics
          const wave =
            Math.sin((ix + count) * 0.28) * 28 +
            Math.sin((iy + count * 0.7) * 0.32) * 24;
          const y3d = wave + 60;

          // 3D perspective projection
          const scale = fov / (fov + z3d);
          const x2d = cameraX + x3d * scale;
          const y2d = cameraY + y3d * scale;

          if (x2d > -20 && x2d < W + 20 && y2d > -20 && y2d < H + 20) {
            // Depth fog attenuation (particles in front are crisp, background fades into abyss)
            const depthRatio = 1 - z3d / (AMOUNTY * SEPARATION * 1.5);
            const alpha = Math.max(0.03, Math.min(0.35, depthRatio * 0.38));
            const radius = Math.max(0.6, scale * 2.2);

            // Alternating cyan/emerald palette
            const isEmerald = (ix + iy) % 2 === 0;
            ctx.fillStyle = isEmerald
              ? `rgba(16, 185, 129, ${alpha})`
              : `rgba(56, 189, 248, ${alpha})`;

            ctx.beginPath();
            ctx.arc(x2d, y2d, radius, 0, Math.PI * 2);
            ctx.fill();

            // Connect nearby points in foreground with delicate hairlines
            if (depthRatio > 0.45 && ix < AMOUNTX - 1) {
              const nextX3d = (ix + 1 - AMOUNTX / 2) * SEPARATION;
              const nextWave =
                Math.sin((ix + 1 + count) * 0.28) * 28 +
                Math.sin((iy + count * 0.7) * 0.32) * 24;
              const nextScale = fov / (fov + z3d);
              const nextX2d = cameraX + nextX3d * nextScale;
              const nextY2d = cameraY + (nextWave + 60) * nextScale;

              ctx.strokeStyle = `rgba(56, 189, 248, ${alpha * 0.35})`;
              ctx.lineWidth = 0.5;
              ctx.beginPath();
              ctx.moveTo(x2d, y2d);
              ctx.lineTo(nextX2d, nextY2d);
              ctx.stroke();
            }
          }
        }
      }

      if (!prefersReduced) {
        count += 0.045; // calm, undulating speed
      }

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

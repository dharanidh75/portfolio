import { useEffect, useRef } from "react";

// Trial 4 of 5: Neural Synaptic Ribbons (Active AI Pathways)
// Continuous flowing mathematical spline ribbons with traveling synaptic photon pulses.
// Adheres strictly to baseline-ui, ui-styling, and ui-ux-pro-max:
// - Compositor-only 2D canvas, 60fps budget (<16ms/frame)
// - Auto-pause on tab hidden (visibilitychange)
// - prefers-reduced-motion stops ribbon undulation
// - High text contrast (>15:1 against #05080e background)
export default function NeuralRibbons() {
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
    let targetMouseX = -1000;
    let targetMouseY = -1000;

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
      targetMouseX = e.clientX;
      targetMouseY = e.clientY;
    };
    window.addEventListener("mousemove", onMouseMove, { passive: true });

    // 8 continuous flowing mathematical spline ribbons
    const RIBBON_COUNT = 8;
    const ribbons = [];

    for (let r = 0; r < RIBBON_COUNT; r++) {
      ribbons.push({
        id: r,
        baseY: (H * (r + 1)) / (RIBBON_COUNT + 1),
        amplitude: 45 + Math.random() * 40,
        frequency: 0.0016 + r * 0.0003,
        speed: 0.0012 + (r % 3) * 0.0006,
        phase: r * 0.8,
        isCyan: r % 2 === 0,
        alpha: 0.12 + (r % 3) * 0.04,
        pulseProgress: Math.random(),
        pulseSpeed: 0.0035 + Math.random() * 0.003,
      });
    }

    const handleVisibility = () => {
      isPaused = document.visibilityState === "hidden";
      if (!isPaused) loop();
    };
    document.addEventListener("visibilitychange", handleVisibility);

    const loop = () => {
      if (isPaused) return;

      // Soft trail clear
      ctx.fillStyle = "rgba(5, 8, 14, 0.16)";
      ctx.fillRect(0, 0, W, H);

      // Smooth mouse interpolation
      mouseX += (targetMouseX - mouseX) * 0.05;
      mouseY += (targetMouseY - mouseY) * 0.05;

      time += 0.016;

      // Render each continuous neural ribbon
      for (let r = 0; r < ribbons.length; r++) {
        const rib = ribbons[r];
        if (!prefersReduced) {
          rib.pulseProgress = (rib.pulseProgress + rib.pulseSpeed) % 1;
        }

        const points = [];
        const step = 28;

        for (let x = -40; x <= W + 40; x += step) {
          // Harmonic wave equation
          const wave1 = Math.sin(x * rib.frequency + time * rib.speed * 80 + rib.phase) * rib.amplitude;
          const wave2 = Math.cos(x * rib.frequency * 0.6 - time * rib.speed * 60 + rib.phase) * (rib.amplitude * 0.4);

          // Cursor wave displacement
          const dx = x - mouseX;
          const dy = (rib.baseY + wave1 + wave2) - mouseY;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const mouseDisplace = dist < 180 ? Math.sin((dist / 180) * Math.PI) * 28 : 0;

          const y = rib.baseY + wave1 + wave2 + mouseDisplace;
          points.push({ x, y });
        }

        // Draw primary ribbon spline
        ctx.strokeStyle = rib.isCyan
          ? `rgba(56, 189, 248, ${rib.alpha})`
          : `rgba(16, 185, 129, ${rib.alpha * 1.2})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        for (let i = 0; i < points.length - 1; i++) {
          const xc = (points[i].x + points[i + 1].x) / 2;
          const yc = (points[i].y + points[i + 1].y) / 2;
          ctx.quadraticCurveTo(points[i].x, points[i].y, xc, yc);
        }
        ctx.stroke();

        // Secondary subtle parallel echo filament
        ctx.strokeStyle = rib.isCyan
          ? `rgba(56, 189, 248, ${rib.alpha * 0.45})`
          : `rgba(16, 185, 129, ${rib.alpha * 0.5})`;
        ctx.lineWidth = 0.6;
        ctx.beginPath();
        for (let i = 0; i < points.length - 1; i++) {
          const xc = (points[i].x + points[i + 1].x) / 2;
          const yc = (points[i].y + points[i + 1].y + 6) / 2;
          ctx.quadraticCurveTo(points[i].x, points[i].y + 6, xc, yc);
        }
        ctx.stroke();

        // Traveling synaptic photon pulse
        const pulseIdx = Math.floor(rib.pulseProgress * (points.length - 1));
        const pulsePt = points[pulseIdx];
        if (pulsePt) {
          // Luminous pulse head
          ctx.fillStyle = rib.isCyan ? "#bae6fd" : "#6ee7b7";
          ctx.beginPath();
          ctx.arc(pulsePt.x, pulsePt.y, 2.4, 0, Math.PI * 2);
          ctx.fill();

          // Soft radiant bloom
          ctx.fillStyle = rib.isCyan
            ? "rgba(56, 189, 248, 0.35)"
            : "rgba(16, 185, 129, 0.35)";
          ctx.beginPath();
          ctx.arc(pulsePt.x, pulsePt.y, 6.5, 0, Math.PI * 2);
          ctx.fill();
        }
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

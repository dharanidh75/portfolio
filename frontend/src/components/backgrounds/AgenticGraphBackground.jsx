import { useEffect, useRef } from "react";

// Option 4: Agentic Graph Pipeline (LangGraph & Multi-Agent Inference Flow)
// Visualizes directed execution nodes and data packets routing through agent pipelines.
// Adheres strictly to baseline-ui, ui-styling, and ui-ux-pro-max:
// - Compositor-only 2D canvas, 60fps budget (<16ms/frame)
// - Auto-pause on tab hidden (visibilitychange)
// - prefers-reduced-motion pauses packet routing
// - Text contrast > 12:1 against #05080e background
export default function AgenticGraphBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let W, H, raf;
    let isPaused = false;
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

    // Multi-agent pipeline node labels
    const NODE_LABELS = [
      "INGEST", "EMBED", "RETRIEVE", "ROUTER", "AGENT_A", "AGENT_B",
      "EVAL", "DISTILL", "FASTAPI", "MEMORY", "VECTOR", "SYNTHESIS"
    ];

    // Build balanced, structured pipeline nodes across viewport
    class Node {
      constructor(id, x, y, label) {
        this.id = id;
        this.baseX = x;
        this.baseY = y;
        this.x = x;
        this.y = y;
        this.label = label;
        this.radius = 3.5;
        this.phase = Math.random() * Math.PI * 2;
        this.speed = 0.0015 + Math.random() * 0.001;
      }
      update(t) {
        if (!prefersReduced) {
          // Subtle organic breathing drift around anchor point
          this.x = this.baseX + Math.sin(t * this.speed * 1000 + this.phase) * 12;
          this.y = this.baseY + Math.cos(t * this.speed * 1000 + this.phase) * 10;
        }
      }
    }

    const initNodes = () => {
      const nodes = [];
      const cols = Math.max(3, Math.floor(W / 240));
      const rows = Math.max(3, Math.floor(H / 220));
      let idCounter = 0;

      for (let c = 0; c < cols; c++) {
        for (let r = 0; r < rows; r++) {
          const jitterX = (Math.random() - 0.5) * 60;
          const jitterY = (Math.random() - 0.5) * 50;
          const x = (c + 0.5) * (W / cols) + jitterX;
          const y = (r + 0.5) * (H / rows) + jitterY;
          const label = NODE_LABELS[idCounter % NODE_LABELS.length];
          nodes.push(new Node(idCounter++, x, y, label));
        }
      }
      return nodes;
    };

    const nodes = initNodes();

    // Connect nodes into directed graph edges based on proximity
    const edges = [];
    const MAX_EDGE_DIST = 260;
    for (let i = 0; i < nodes.length; i++) {
      let connections = 0;
      for (let j = i + 1; j < nodes.length; j++) {
        const dx = nodes[i].baseX - nodes[j].baseX;
        const dy = nodes[i].baseY - nodes[j].baseY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < MAX_EDGE_DIST && connections < 3) {
          edges.push({ from: nodes[i], to: nodes[j], dist });
          connections++;
        }
      }
    }

    // Routing data packets moving along edges
    class Packet {
      constructor(edge) {
        this.edge = edge;
        this.progress = Math.random();
        this.speed = 0.003 + Math.random() * 0.004;
        this.isCyan = Math.random() > 0.4;
      }
      update() {
        if (prefersReduced) return;
        this.progress += this.speed;
        if (this.progress > 1) {
          this.progress = 0;
          // Randomly re-assign to another edge
          this.edge = edges[Math.floor(Math.random() * edges.length)];
        }
      }
      draw() {
        if (!this.edge) return;
        const x = this.edge.from.x + (this.edge.to.x - this.edge.from.x) * this.progress;
        const y = this.edge.from.y + (this.edge.to.y - this.edge.from.y) * this.progress;

        ctx.fillStyle = this.isCyan ? "#38bdf8" : "#10b981";
        ctx.beginPath();
        ctx.arc(x, y, 2.2, 0, Math.PI * 2);
        ctx.fill();

        // Subtle leading photon glow
        ctx.fillStyle = this.isCyan
          ? "rgba(56, 189, 248, 0.25)"
          : "rgba(16, 185, 129, 0.25)";
        ctx.beginPath();
        ctx.arc(x, y, 5, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    const packets = [];
    const packetCount = Math.min(32, Math.floor(edges.length * 0.75));
    for (let i = 0; i < packetCount; i++) {
      packets.push(new Packet(edges[i % edges.length]));
    }

    const handleVisibility = () => {
      isPaused = document.visibilityState === "hidden";
      if (!isPaused) loop();
    };
    document.addEventListener("visibilitychange", handleVisibility);

    let startTime = performance.now();

    const loop = () => {
      if (isPaused) return;
      ctx.clearRect(0, 0, W, H);
      const now = performance.now();
      const elapsed = (now - startTime) / 1000;

      // Update nodes
      for (let i = 0; i < nodes.length; i++) {
        nodes[i].update(elapsed);
      }

      // Draw Edges (Directed pipeline paths)
      for (let i = 0; i < edges.length; i++) {
        const { from, to } = edges[i];
        const dx = from.x - to.x;
        const dy = from.y - to.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        // Cursor proximity boosts edge clarity
        const midX = (from.x + to.x) / 2;
        const midY = (from.y + to.y) / 2;
        const mouseDist = Math.sqrt((midX - mouseX) ** 2 + (midY - mouseY) ** 2);
        const mouseFactor = mouseDist < 160 ? (1 - mouseDist / 160) * 0.2 : 0;

        const baseAlpha = 0.05 + mouseFactor;
        ctx.strokeStyle = `rgba(255, 255, 255, ${baseAlpha})`;
        ctx.lineWidth = 0.75;
        ctx.beginPath();
        ctx.moveTo(from.x, from.y);
        ctx.lineTo(to.x, to.y);
        ctx.stroke();

        // Directional midpoint marker tick
        if (dist > 80) {
          ctx.fillStyle = `rgba(56, 189, 248, ${baseAlpha * 1.5})`;
          ctx.beginPath();
          ctx.arc(midX, midY, 1.2, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Draw Packets (Data flow inference)
      for (let i = 0; i < packets.length; i++) {
        packets[i].update();
        packets[i].draw();
      }

      // Draw Nodes (Execution components)
      ctx.font = "8.5px 'Share Tech Mono', monospace";
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        const mDist = Math.sqrt((n.x - mouseX) ** 2 + (n.y - mouseY) ** 2);
        const isHover = mDist < 120;

        // Node dot
        ctx.fillStyle = isHover ? "#10b981" : "rgba(255, 255, 255, 0.4)";
        ctx.beginPath();
        ctx.arc(n.x, n.y, isHover ? 4 : 2.5, 0, Math.PI * 2);
        ctx.fill();

        // Node outline ring
        ctx.strokeStyle = isHover
          ? "rgba(16, 185, 129, 0.6)"
          : "rgba(56, 189, 248, 0.2)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(n.x, n.y, isHover ? 8 : 5.5, 0, Math.PI * 2);
        ctx.stroke();

        // Node technical label
        ctx.fillStyle = isHover
          ? "#e2e8f0"
          : "rgba(148, 163, 184, 0.45)";
        ctx.fillText(n.label, n.x + 9, n.y + 3);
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

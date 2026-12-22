// HeroCanvas.jsx — Three.js node-and-edge network for the hero background.
// Design: slowly drifting nodes connected by edges, using site color tokens.
// Performance rules (from threejs-fundamentals + fixing-motion-performance skills):
//   - Dynamic import() so Three.js only loads when this component mounts
//   - IntersectionObserver pauses render loop when hero is offscreen
//   - devicePixelRatio capped at 2
//   - Fixed-size canvas (position:absolute, inset:0) → zero layout shift
//   - Dispose geometry / material / renderer on unmount
//   - WebGL support detection before creating renderer
//   - Never run both 2D canvas and Three.js simultaneously; caller decides which to show

import { useEffect, useRef } from "react";

// Colour tokens for dark/black theme
const NODE_COLOR = 0x38bdf8;  // Tech cyan
const EDGE_COLOR = 0x3b82f6;  // Electric blue
const EDGE_A     = 0.18;      // Clear luminous edge alpha on black

const NODE_COUNT  = 52;
const EDGE_DIST   = 2.2;   // max world-space distance for an edge
const DRIFT_SPEED = 0.055;  // units per second

export default function HeroCanvas() {
  const mountRef = useRef(null);

  useEffect(() => {
    const el = mountRef.current;
    if (!el) return;

    // --- 1. Check prefers-reduced-motion (caller hides component, but be safe) ---
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // --- 2. Check WebGL support ---
    const testCanvas = document.createElement("canvas");
    const webgl = testCanvas.getContext("webgl") || testCanvas.getContext("experimental-webgl");
    if (!webgl) return;

    let renderer, animId, observer;
    let disposed = false;
    let cleanupFn = null;

    // --- 3. Dynamic import of Three.js ---
    import("three").then((THREE) => {
      if (disposed) return;
      const W = el.clientWidth;
      const H = el.clientHeight;

      // Scene + Camera
      const scene  = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(60, W / H, 0.1, 100);
      camera.position.z = 5;

      // Renderer — transparent, composited over hero background
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false });
      renderer.setSize(W, H);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setClearColor(0x000000, 0);
      el.appendChild(renderer.domElement);

      // --- 4. Build nodes (Points) ---
      const positions = new Float32Array(NODE_COUNT * 3);
      const velocities = [];
      for (let i = 0; i < NODE_COUNT; i++) {
        const x = (Math.random() - 0.5) * 9;
        const y = (Math.random() - 0.5) * 5;
        const z = (Math.random() - 0.5) * 2;
        positions[i * 3]     = x;
        positions[i * 3 + 1] = y;
        positions[i * 3 + 2] = z;
        velocities.push(
          (Math.random() - 0.5) * DRIFT_SPEED,
          (Math.random() - 0.5) * DRIFT_SPEED,
          (Math.random() - 0.5) * DRIFT_SPEED * 0.3
        );
      }
      const nodeGeo = new THREE.BufferGeometry();
      nodeGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      const nodeMat = new THREE.PointsMaterial({
        color: NODE_COLOR,
        size: 0.08,
        sizeAttenuation: true,
        transparent: true,
        opacity: 0.85,
      });
      const points = new THREE.Points(nodeGeo, nodeMat);
      scene.add(points);

      // --- 5. Build edges (LineSegments, rebuilt each frame) ---
      const edgeGeo = new THREE.BufferGeometry();
      const edgeMat = new THREE.LineBasicMaterial({
        color: EDGE_COLOR,
        transparent: true,
        opacity: EDGE_A,
      });
      const edges = new THREE.LineSegments(edgeGeo, edgeMat);
      scene.add(edges);

      // --- 6. Animation helpers ---
      const clock = new THREE.Clock();
      const pos   = nodeGeo.attributes.position;

      function buildEdges() {
        const verts = [];
        for (let i = 0; i < NODE_COUNT; i++) {
          for (let j = i + 1; j < NODE_COUNT; j++) {
            const dx = pos.getX(i) - pos.getX(j);
            const dy = pos.getY(i) - pos.getY(j);
            const dz = pos.getZ(i) - pos.getZ(j);
            const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
            if (dist < EDGE_DIST) {
              verts.push(
                pos.getX(i), pos.getY(i), pos.getZ(i),
                pos.getX(j), pos.getY(j), pos.getZ(j),
              );
            }
          }
        }
        edgeGeo.setAttribute(
          "position",
          new THREE.Float32BufferAttribute(verts, 3)
        );
      }

      let paused = false;

      function loop() {
        animId = requestAnimationFrame(loop);
        if (paused) return;

        const delta = clock.getDelta();

        // Drift nodes, bounce at bounds
        for (let i = 0; i < NODE_COUNT; i++) {
          let x = pos.getX(i) + velocities[i * 3]     * delta * 60;
          let y = pos.getY(i) + velocities[i * 3 + 1] * delta * 60;
          let z = pos.getZ(i) + velocities[i * 3 + 2] * delta * 60;
          if (x >  4.5 || x < -4.5) { velocities[i * 3]     *= -1; x = Math.max(-4.5, Math.min(4.5, x)); }
          if (y >  2.5 || y < -2.5) { velocities[i * 3 + 1] *= -1; y = Math.max(-2.5, Math.min(2.5, y)); }
          if (z >  1.0 || z < -1.0) { velocities[i * 3 + 2] *= -1; z = Math.max(-1.0, Math.min(1.0, z)); }
          pos.setXYZ(i, x, y, z);
        }
        pos.needsUpdate = true;
        buildEdges();
        renderer.render(scene, camera);
      }

      // --- 7. IntersectionObserver: pause when hero is offscreen ---
      const section = el.closest("section") || el.parentElement;
      observer = new IntersectionObserver(
        ([entry]) => { paused = !entry.isIntersecting; },
        { threshold: 0.01 }
      );
      observer.observe(section);

      // --- 8. Resize handler ---
      function onResize() {
        const nW = el.clientWidth;
        const nH = el.clientHeight;
        camera.aspect = nW / nH;
        camera.updateProjectionMatrix();
        renderer.setSize(nW, nH);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      }
      window.addEventListener("resize", onResize);

      loop();

      cleanupFn = () => {
        cancelAnimationFrame(animId);
        observer?.disconnect();
        window.removeEventListener("resize", onResize);
        // Dispose per threejs-fundamentals skill
        nodeGeo.dispose();
        nodeMat.dispose();
        edgeGeo.dispose();
        edgeMat.dispose();
        renderer.dispose();
        if (renderer.domElement.parentNode === el) {
          el.removeChild(renderer.domElement);
        }
      };
    });

    return () => {
      disposed = true;
      cleanupFn?.();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="hero-threejs-canvas"
      aria-hidden="true"
    />
  );
}

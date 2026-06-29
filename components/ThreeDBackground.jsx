'use client';

import { useEffect, useRef } from 'react';

/**
 * Transparent pseudo-3D background layer (pure canvas, no 3D library).
 * Scene = three depth layers that all react to time + page scroll:
 *   1. A receding perspective grid "floor" that scrolls toward the viewer.
 *   2. A rotating point-cloud sphere + counter-rotating orbiting ring.
 *   3. Parallax floating particles drifting in 3D space.
 * Continuous motion + scroll drives orientation/zoom so the geometry
 * "transforms" as you move down the page.
 */
export default function ThreeDBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;
    let raf;
    let scrollY = window.scrollY;
    let targetScroll = scrollY;
    let t = 0;
    let nodes = [];
    let ring = [];
    let dust = [];

    // Fibonacci sphere — evenly distributed points on a unit sphere.
    const buildSphere = (count, radius) => {
      const pts = [];
      const golden = Math.PI * (3 - Math.sqrt(5));
      for (let i = 0; i < count; i++) {
        const y = 1 - (i / (count - 1)) * 2;
        const r = Math.sqrt(1 - y * y);
        const theta = golden * i;
        pts.push({
          x: Math.cos(theta) * r * radius,
          y: y * radius,
          z: Math.sin(theta) * r * radius
        });
      }
      return pts;
    };

    // Flat orbiting ring of points.
    const buildRing = (count, radius) => {
      const pts = [];
      for (let i = 0; i < count; i++) {
        const a = (i / count) * Math.PI * 2;
        pts.push({ x: Math.cos(a) * radius, y: 0, z: Math.sin(a) * radius });
      }
      return pts;
    };

    // Parallax dust — random points in a 3D box, recycled by depth.
    const buildDust = (count) => {
      const pts = [];
      for (let i = 0; i < count; i++) {
        pts.push({
          x: (Math.random() - 0.5) * 2,
          y: (Math.random() - 0.5) * 2,
          z: Math.random(), // 0 near .. 1 far
          s: Math.random() * 0.6 + 0.4
        });
      }
      return pts;
    };

    const resize = () => {
      width = canvas.width = window.innerWidth * dpr;
      height = canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      const base = Math.min(width, height);
      const mobile = window.innerWidth < 768;
      nodes = buildSphere(mobile ? 260 : 520, base * 0.28);
      ring = buildRing(mobile ? 90 : 160, base * 0.42);
      dust = buildDust(mobile ? 70 : 140);
    };

    const rotate = (p, ax, ay) => {
      // rotate around Y then X
      let x = p.x * Math.cos(ay) - p.z * Math.sin(ay);
      let z = p.x * Math.sin(ay) + p.z * Math.cos(ay);
      let y = p.y * Math.cos(ax) - z * Math.sin(ax);
      z = p.y * Math.sin(ax) + z * Math.cos(ax);
      return { x, y, z };
    };

    const project = (p, focal) => {
      const scale = focal / (focal + p.z);
      return { sx: width / 2 + p.x * scale, sy: height / 2 + p.y * scale, scale, z: p.z };
    };

    // --- moving perspective grid floor ---
    const drawGrid = (gridColor, scrollNorm) => {
      const horizon = height * 0.62;
      const vanishX = width / 2;
      const rows = 16;
      const cols = 14;
      const span = width * 1.4;
      // travel offset gives the "moving toward you" feel (time + scroll)
      const travel = ((t * 0.25 + scrollNorm * 4) % 1);

      ctx.lineWidth = 1 * dpr;

      // horizontal lines receding to the horizon
      for (let i = 0; i < rows; i++) {
        const f = (i + travel) / rows;          // 0 near horizon .. 1 at bottom
        const persp = Math.pow(f, 2.2);          // ease toward viewer
        const y = horizon + (height - horizon) * persp;
        const alpha = (0.04 + persp * 0.28);
        ctx.strokeStyle = `rgba(${gridColor}, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(vanishX - span * persp, y);
        ctx.lineTo(vanishX + span * persp, y);
        ctx.stroke();
      }

      // vertical lines converging to the vanishing point
      for (let i = -cols; i <= cols; i++) {
        const x = vanishX + (i / cols) * span;
        ctx.strokeStyle = `rgba(${gridColor}, 0.12)`;
        ctx.beginPath();
        ctx.moveTo(vanishX, horizon);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
    };

    // --- parallax drifting dust ---
    const drawDust = (dotColor, scrollNorm) => {
      const focal = Math.min(width, height);
      for (const d of dust) {
        // depth scroll: pull particles toward the camera over time
        let z = d.z - (t * 0.05 + scrollNorm * 0.5);
        z = ((z % 1) + 1) % 1; // wrap 0..1
        const depth = 0.15 + z * 1.6;
        const sx = width / 2 + (d.x * focal) / depth;
        const sy = height / 2 + (d.y * focal) / depth;
        const size = (1 - z) * 2.4 * d.s * dpr;
        const alpha = (1 - z) * 0.5;
        if (alpha <= 0.02) continue;
        ctx.beginPath();
        ctx.fillStyle = `rgba(${dotColor}, ${alpha.toFixed(3)})`;
        ctx.arc(sx, sy, Math.max(0.3, size), 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const draw = () => {
      t += reduceMotion ? 0.0004 : 0.0016;
      scrollY += (targetScroll - scrollY) * 0.08;
      ctx.clearRect(0, 0, width, height);

      const isLight = document.documentElement.classList.contains('light');
      const dotColor = isLight ? '37, 99, 235' : '34, 211, 238';
      const ringColor = isLight ? '13, 148, 136' : '45, 212, 191';
      const gridColor = isLight ? '59, 130, 246' : '56, 189, 248';

      const scrollNorm = scrollY / Math.max(1, document.body.scrollHeight - window.innerHeight);
      const ax = t * 0.6 + scrollNorm * Math.PI * 2.2;
      const ay = t + scrollNorm * Math.PI * 3;
      const focal = Math.min(width, height) * (0.9 + scrollNorm * 0.6);

      // back-to-front compositing
      drawGrid(gridColor, scrollNorm);
      drawDust(dotColor, scrollNorm);

      // --- sphere point cloud ---
      const projected = nodes.map((p) => project(rotate(p, ax, ay), focal));
      projected.sort((a, b) => b.z - a.z); // far first
      const maxR = Math.min(width, height) * 0.28;
      for (const p of projected) {
        const depth = (p.z + maxR) / (maxR * 2); // 0 far .. 1 near
        const alpha = (0.12 + depth * 0.6) * (isLight ? 0.7 : 1);
        const size = (0.6 + depth * 2.2) * dpr;
        ctx.beginPath();
        ctx.fillStyle = `rgba(${dotColor}, ${alpha.toFixed(3)})`;
        ctx.arc(p.sx, p.sy, size, 0, Math.PI * 2);
        ctx.fill();
      }

      // --- orbiting ring (counter-rotating) ---
      const rProj = ring.map((p) => project(rotate(p, -ax * 0.7, ay * 1.3), focal));
      ctx.lineWidth = 1.1 * dpr;
      for (let i = 0; i < rProj.length; i++) {
        const a = rProj[i];
        const b = rProj[(i + 1) % rProj.length];
        const depth = (a.z + maxR) / (maxR * 2);
        ctx.strokeStyle = `rgba(${ringColor}, ${(0.05 + depth * 0.35).toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(a.sx, a.sy);
        ctx.lineTo(b.sx, b.sy);
        ctx.stroke();
      }

      raf = requestAnimationFrame(draw);
    };

    const onScroll = () => {
      targetScroll = window.scrollY;
    };

    resize();
    draw();
    window.addEventListener('resize', resize);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 -z-[25] opacity-60"
      aria-hidden="true"
    />
  );
}

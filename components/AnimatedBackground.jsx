'use client';

import { useEffect, useRef } from 'react';

export default function AnimatedBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let width = 0;
    let height = 0;
    let points = [];
    let raf;

    const resize = () => {
      width = canvas.width = window.innerWidth * window.devicePixelRatio;
      height = canvas.height = window.innerHeight * window.devicePixelRatio;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      const count = Math.min(95, Math.floor(window.innerWidth / 16));
      points = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.45 * window.devicePixelRatio,
        vy: (Math.random() - 0.5) * 0.45 * window.devicePixelRatio,
        r: (Math.random() * 1.8 + 0.8) * window.devicePixelRatio
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const isLight = document.documentElement.classList.contains('light');
      const line = isLight ? 'rgba(14, 165, 233, 0.16)' : 'rgba(45, 212, 191, 0.16)';
      const dot = isLight ? 'rgba(37, 99, 235, 0.55)' : 'rgba(34, 211, 238, 0.65)';

      points.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;
      });

      for (let i = 0; i < points.length; i++) {
        for (let j = i + 1; j < points.length; j++) {
          const a = points[i];
          const b = points[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const max = 155 * window.devicePixelRatio;
          if (dist < max) {
            ctx.strokeStyle = line;
            ctx.globalAlpha = 1 - dist / max;
            ctx.lineWidth = 1 * window.devicePixelRatio;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      ctx.globalAlpha = 1;
      points.forEach((p) => {
        ctx.fillStyle = dot;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      });

      raf = requestAnimationFrame(draw);
    };

    resize();
    draw();
    window.addEventListener('resize', resize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="fixed inset-0 -z-20 opacity-70" aria-hidden="true" />;
}

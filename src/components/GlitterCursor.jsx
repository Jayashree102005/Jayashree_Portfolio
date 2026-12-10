import { useEffect, useRef } from 'react';

const COLORS = ['#7A2CF0', '#A855F7', '#C084FC', '#D8B4FE', '#E9D5FF'];
const PER_MOVE = 2;
const MAX = 250;

export default function GlitterCursor() {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = canvas.clientWidth * dpr;
      canvas.height = canvas.clientHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const sparks = [];
    let running = false;
    let rafId = 0;

    // Four-point star
    const star = (x, y, r) => {
      ctx.beginPath();
      ctx.moveTo(x, y - r);
      ctx.quadraticCurveTo(x, y, x + r, y);
      ctx.quadraticCurveTo(x, y, x, y + r);
      ctx.quadraticCurveTo(x, y, x - r, y);
      ctx.quadraticCurveTo(x, y, x, y - r);
      ctx.fill();
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.x += s.vx;
        s.y += s.vy;
        s.vy += 0.02;
        s.life -= 0.02;
        if (s.life <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = s.life * (0.6 + Math.random() * 0.4); // twinkle
        ctx.fillStyle = s.color;
        star(s.x, s.y, s.size * s.life);
      }
      ctx.globalAlpha = 1;
      running = sparks.length > 0;
      if (running) rafId = requestAnimationFrame(draw);
    };

    const onPointerMove = (e) => {
      for (let i = 0; i < PER_MOVE && sparks.length < MAX; i++) {
        sparks.push({
          x: e.clientX,
          y: e.clientY,
          vx: (Math.random() - 0.5) * 1.5,
          vy: Math.random() * 1.2 - 0.4,
          size: Math.random() * 5 + 2,
          life: 1,
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
        });
      }
      if (!running) {
        running = true;
        rafId = requestAnimationFrame(draw);
      }
    };

    window.addEventListener('pointermove', onPointerMove);

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[99999] h-full w-full"
    />
  );
}

"use client";

import { useEffect, useRef } from "react";

// Fundo animado do topo: linhas de luz laranja ondulando devagar,
// no estilo das ondas da identidade visual da Cyan.
// Pausa fora da tela e fica parado para quem prefere menos movimento.
export default function Waves() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    const ctx = cv?.getContext("2d");
    if (!cv || !ctx) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let W = 0, H = 0, t = 0, run = false, last = 0, raf = 0, visible = false;

    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      ctx.globalCompositeOperation = "lighter";
      const N = 30, mob = W < 860;
      for (let i = 0; i < N; i++) {
        const k = i / (N - 1);
        const amp = H * (mob ? 0.07 : 0.14) * (1 + 0.4 * Math.sin(k * 3 + t * 0.3));
        const base = mob ? H * (0.8 + (k - 0.5) * 0.28) : H * (0.52 + (k - 0.5) * 0.5);
        const a = (mob ? 0.06 : 0.1) + (mob ? 0.28 : 0.45) * Math.sin(k * Math.PI) ** 2;
        const g = ctx.createLinearGradient(0, 0, W, 0);
        g.addColorStop(0, `rgba(255,133,0,${mob ? a * 0.5 : 0})`);
        g.addColorStop(mob ? 0.5 : 0.45, `rgba(255,140,20,${a * 0.6})`);
        g.addColorStop(1, `rgba(255,170,50,${a})`);
        ctx.strokeStyle = g;
        ctx.lineWidth = i % 5 === 0 ? 1.8 : 1;
        ctx.beginPath();
        for (let x = 0; x <= W + 10; x += 10) {
          const y = base + Math.sin(x * 0.0042 + t + k * 2.2) * amp * 0.6 + Math.sin(x * 0.0011 - t * 0.6 + k * 4) * amp;
          if (x) ctx.lineTo(x, y);
          else ctx.moveTo(x, y);
        }
        ctx.stroke();
      }
    };

    const size = () => {
      const d = Math.min(window.devicePixelRatio || 1, 2);
      W = cv.clientWidth;
      H = cv.clientHeight;
      cv.width = W * d;
      cv.height = H * d;
      ctx.setTransform(d, 0, 0, d, 0, 0);
      draw();
    };

    const loop = (ts: number) => {
      if (!run) return;
      t += Math.min(ts - (last || ts), 50) * 0.00018;
      last = ts;
      draw();
      raf = requestAnimationFrame(loop);
    };
    const start = () => {
      if (still || run || !visible || document.hidden) return;
      run = true;
      last = 0;
      raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      run = false;
      cancelAnimationFrame(raf);
    };

    const resizeObserver = new ResizeObserver(size);
    resizeObserver.observe(cv);
    const viewObserver = new IntersectionObserver(([en]) => {
      visible = en.isIntersecting;
      if (visible) start();
      else stop();
    });
    viewObserver.observe(cv);
    const onVis = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVis);

    // Brilho que acompanha o mouse no topo (só em computador)
    const hero = cv.parentElement;
    const onMove = (e: PointerEvent) => {
      if (!hero) return;
      const r = hero.getBoundingClientRect();
      hero.style.setProperty("--px", `${e.clientX - r.left}px`);
      hero.style.setProperty("--py", `${e.clientY - r.top}px`);
    };
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (fine) hero?.addEventListener("pointermove", onMove);

    return () => {
      stop();
      resizeObserver.disconnect();
      viewObserver.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      if (fine) hero?.removeEventListener("pointermove", onMove);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" />;
}

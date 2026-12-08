"use client";

import { useEffect } from "react";

// Efeitos de mouse: brilho nos cards (.glow), botões magnéticos e inclinação dos cards de modelo.
// Botão magnético e inclinação só valem em computador com mouse e sem "reduzir movimento".
export default function Effects() {
  useEffect(() => {
    const offs: Array<() => void> = [];
    const on = <K extends keyof HTMLElementEventMap>(el: HTMLElement, type: K, fn: (e: HTMLElementEventMap[K]) => void) => {
      el.addEventListener(type, fn);
      offs.push(() => el.removeEventListener(type, fn));
    };

    document.querySelectorAll<HTMLElement>(".glow").forEach((el) => {
      on(el, "pointermove", (e) => {
        const r = el.getBoundingClientRect();
        el.style.setProperty("--mx", `${e.clientX - r.left}px`);
        el.style.setProperty("--my", `${e.clientY - r.top}px`);
      });
    });

    if (matchMedia("(pointer:fine) and (prefers-reduced-motion:no-preference)").matches) {
      const clamp = (v: number, m: number) => Math.max(-m, Math.min(m, v));

      document.querySelectorAll<HTMLElement>(".btn-primary:not(.btn-sm)").forEach((b) => {
        b.classList.add("magnetic");
        on(b, "pointermove", (e) => {
          const r = b.getBoundingClientRect();
          const x = clamp((e.clientX - r.left - r.width / 2) * 0.18, 8);
          const y = clamp((e.clientY - r.top - r.height / 2) * 0.3, 6);
          b.style.translate = `${x}px ${y}px`;
        });
        on(b, "pointerleave", () => { b.style.translate = "0 0"; });
      });

      document.querySelectorAll<HTMLElement>(".model").forEach((c) => {
        on(c, "pointermove", (e) => {
          const r = c.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width - 0.5;
          const py = (e.clientY - r.top) / r.height - 0.5;
          c.style.transform = `rotateX(${(-py * 7).toFixed(2)}deg) rotateY(${(px * 7).toFixed(2)}deg) translateY(-3px)`;
        });
        on(c, "pointerleave", () => { c.style.transform = ""; });
      });
    }

    return () => offs.forEach((off) => off());
  }, []);
  return null;
}

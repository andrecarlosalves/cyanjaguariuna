"use client";

import { useEffect } from "react";

// Brilho laranja que acompanha o cursor nos elementos com a classe .glow
export default function Effects() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>(".glow"));
    const handlers = els.map((el) => {
      const onMove = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        el.style.setProperty("--mx", `${e.clientX - r.left}px`);
        el.style.setProperty("--my", `${e.clientY - r.top}px`);
      };
      el.addEventListener("pointermove", onMove);
      return () => el.removeEventListener("pointermove", onMove);
    });
    return () => handlers.forEach((off) => off());
  }, []);
  return null;
}

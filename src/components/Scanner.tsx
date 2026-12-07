"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "./Icons";
import { waLink } from "@/lib/site";

const H = 340;
const SPANS: [number, number][] = [
  [200, 340], [160, 385], [150, 400], [140, 410], [135, 415], [150, 405],
  [130, 420], [140, 410], [125, 425], [135, 412], [145, 402], [160, 388],
];

// Desenha as linhas da impressão digital uma única vez.
const RIDGES = SPANS.map(([a0, a1], i) => {
  const rx = 9 + i * 11.5;
  const ry = rx * 1.22;
  let d = "";
  for (let t = a0; t <= a1; t += 4) {
    const r = (t * Math.PI) / 180;
    d += `${d ? " L" : "M"}${(160 + rx * Math.cos(r)).toFixed(1)} ${(150 + ry * Math.sin(r) + i * 1.2).toFixed(1)}`;
  }
  return { d, dash: i % 3 === 2 ? `${60 + i * 12} 14` : undefined };
});

function Ridges() {
  return (
    <>
      {RIDGES.map((r, i) => (
        <path key={i} d={r.d} strokeDasharray={r.dash} />
      ))}
      <path d="M156 180 C154 156,166 144,164 172" />
    </>
  );
}

// Cartão único do topo: a impressão digital é lida ao abrir (verificação + agilidade)
// e o botão leva ao agendamento pelo WhatsApp.
export default function Scanner() {
  const [y, setY] = useState(0);
  const [done, setDone] = useState(false);
  const raf = useRef(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setY(H);
      setDone(true);
      return;
    }
    let start: number | null = null;
    const step = (ts: number) => {
      start ??= ts;
      const p = Math.min(1, (ts - start) / 2200);
      setY((1 - (1 - p) ** 3) * H);
      if (p < 1) raf.current = requestAnimationFrame(step);
      else setDone(true);
    };
    const timer = setTimeout(() => (raf.current = requestAnimationFrame(step)), 900);
    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(raf.current);
    };
  }, []);

  return (
    <div className={`live${done ? " ok" : ""}`}>
      <div className="live-head">
        <svg className="fp" viewBox="0 20 320 300" aria-hidden="true">
          <defs>
            <clipPath id="clip">
              <rect width="320" height={y} />
            </clipPath>
          </defs>
          <g fill="none" stroke="rgba(255,255,255,.15)" strokeWidth="3.2" strokeLinecap="round">
            <Ridges />
          </g>
          <g fill="none" stroke="#FF8500" strokeWidth="3.2" strokeLinecap="round" clipPath="url(#clip)">
            <Ridges />
          </g>
          <rect x="20" y={Math.min(y, H - 2)} width="280" height="2" rx="1" fill="#FFAA32" opacity={y > 0 && !done ? 0.9 : 0} />
        </svg>
        <p className="live-id" aria-live="polite">
          <i aria-hidden="true" />
          <span>
            <span>{done ? "Identidade verificada" : "Validando identidade…"}</span>
            <small>Padrão ICP-Brasil</small>
          </span>
        </p>
      </div>
      <hr />
      <div className="live-title">
        <svg className="watch" viewBox="0 0 100 104" aria-hidden="true">
          <rect x="43" y="2" width="14" height="8" rx="3" fill="#FF8500" />
          <rect x="47" y="9" width="6" height="8" fill="#FF8500" />
          <path d="M80 26 l7 -7" stroke="#FF8500" strokeWidth="5" strokeLinecap="round" />
          <circle className="track" cx="50" cy="60" r="36" />
          <circle className="arc" cx="50" cy="60" r="36" />
          <g className="hand">
            <line x1="50" y1="60" x2="50" y2="36" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
          </g>
          <circle cx="50" cy="60" r="4.5" fill="#fff" />
        </svg>
        <h2>Seu certificado pronto em poucos minutos</h2>
      </div>
      <p className="live-txt">No horário que você agendar, sem fila. Até no mesmo dia, conforme a agenda.</p>
      <a className="btn btn-primary" id="speedCta" href={waLink("Olá! Gostaria de agendar um horário para fazer meu certificado digital.")} target="_blank" rel="noopener">
        <Icon name="wa" />
        Agendar meu horário
      </a>
    </div>
  );
}

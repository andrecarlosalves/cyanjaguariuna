"use client";

import { useEffect, useState } from "react";
import { Icon } from "./Icons";
import { waLink } from "@/lib/site";

const LINKS = [
  { id: "certificados", label: "Certificados" },
  { id: "atendimento", label: "Atendimento" },
  { id: "como-funciona", label: "Como funciona" },
  { id: "suporte", label: "Suporte" },
  { id: "contato", label: "Contato" },
];

// Alterna entre claro e escuro e guarda a escolha neste navegador.
function toggleTheme() {
  const root = document.documentElement;
  const current = root.dataset.theme || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  const next = current === "dark" ? "light" : "dark";
  const apply = () => {
    root.dataset.theme = next;
    try { localStorage.setItem("tema", next); } catch {}
  };
  const doc = document as Document & { startViewTransition?: (cb: () => void) => unknown };
  if (doc.startViewTransition && !matchMedia("(prefers-reduced-motion: reduce)").matches) doc.startViewTransition(apply);
  else apply();
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    const navObserver = new IntersectionObserver(
      (entries) => entries.forEach((en) => en.isIntersecting && setActive(en.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    LINKS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) navObserver.observe(el);
    });
    return () => {
      document.removeEventListener("keydown", onKey);
      navObserver.disconnect();
    };
  }, []);

  const cta = waLink("Olá! Gostaria de agendar um atendimento para certificado digital.");

  return (
    <header className="header">
      <div className="wrap">
        <a className="brand" href="#inicio" aria-label="Cyan Certificadora Digital — início">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="logo-escuro" src="/logo-escuro.webp" alt="Cyan — Tecnologia e Certificados Digitais" width={560} height={144} />
          <img className="logo-claro" src="/logo-claro.webp" alt="" aria-hidden="true" width={560} height={144} />
        </a>
        <nav className="nav" aria-label="Principal">
          {LINKS.map((l) => (
            <a key={l.id} href={`#${l.id}`} aria-current={active === l.id ? "true" : undefined}>
              {l.label}
            </a>
          ))}
        </nav>
        <a className="btn btn-primary btn-sm head-cta" href={cta} target="_blank" rel="noopener">
          Agendar atendimento
        </a>
        <button className="theme-btn" type="button" onClick={toggleTheme}
          aria-label="Alternar entre modo claro e escuro" title="Modo claro / escuro">
          <svg className="i-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11z" /></svg>
          <svg className="i-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.5" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
        </button>
        <button
          className="menu-btn"
          aria-expanded={open}
          aria-controls="mmenu"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          onClick={() => setOpen((o) => !o)}
        >
          <span />
        </button>
        <div className={`mobile-menu${open ? " open" : ""}`} id="mmenu">
          {LINKS.map((l) => (
            <a key={l.id} className="mm" href={`#${l.id}`} onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
          <a className="btn btn-primary" href={cta} target="_blank" rel="noopener" onClick={() => setOpen(false)}>
            <Icon name="wa" />
            Agendar atendimento
          </a>
        </div>
      </div>
      <i className="progress-bar" aria-hidden="true" />
    </header>
  );
}

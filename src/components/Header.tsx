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
          <img src="/logo.webp" alt="Cyan — Tecnologia e Certificados Digitais" width={560} height={144} />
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

"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "./Icons";
import { SITE, waLink } from "@/lib/site";

export default function Footer() {
  const dlg = useRef<HTMLDialogElement>(null);
  const year = new Date().getFullYear();
  const [floatOn, setFloatOn] = useState(false);

  // O WhatsApp flutuante se esconde enquanto o botão do cartão de agilidade está visível
  useEffect(() => {
    const cta = document.getElementById("speedCta");
    if (!cta) return setFloatOn(true);
    const ctaObserver = new IntersectionObserver(([en]) => setFloatOn(!en.isIntersecting));
    ctaObserver.observe(cta);
    return () => ctaObserver.disconnect();
  }, []);

  return (
    <>
      <footer className="footer dark">
        <div className="wrap">
          <div className="fgrid">
            <div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="logo-escuro" src="/logo-escuro.webp" alt="Cyan — Tecnologia e Certificados Digitais" width={560} height={144} loading="lazy" />
              <img className="logo-claro" src="/logo-claro.webp" alt="" aria-hidden="true" width={560} height={144} loading="lazy" />
              <p>Certificados digitais e-CPF e e-CNPJ para Jaguariúna, Holambra, Santo Antônio de Posse, Pedreira, Campinas e região.</p>
            </div>
            <div className="social">
              <a href={SITE.instagram} target="_blank" rel="noopener" aria-label="Instagram da Cyan Jaguariúna">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <defs>
                    <radialGradient id="igG" cx="30%" cy="107%" r="150%">
                      <stop offset="0" stopColor="#FDF497" />
                      <stop offset=".05" stopColor="#FDF497" />
                      <stop offset=".45" stopColor="#FD5949" />
                      <stop offset=".6" stopColor="#D6249F" />
                      <stop offset=".9" stopColor="#285AEB" />
                    </radialGradient>
                  </defs>
                  <rect width="24" height="24" rx="6" fill="url(#igG)" />
                  <rect x="5.5" y="5.5" width="13" height="13" rx="4" fill="none" stroke="#fff" strokeWidth="1.8" />
                  <circle cx="12" cy="12" r="3.2" fill="none" stroke="#fff" strokeWidth="1.8" />
                  <circle cx="16.3" cy="7.7" r="1" fill="#fff" />
                </svg>
              </a>
              <a href={SITE.facebook} target="_blank" rel="noopener" aria-label="Facebook da Cyan Jaguariúna">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="12" cy="12" r="12" fill="#1877F2" />
                  <path fill="#fff" d="M13.4 24v-8.4h2.8l.4-3.3h-3.2v-2.1c0-.9.3-1.6 1.6-1.6h1.7V5.7c-.3 0-1.3-.1-2.5-.1-2.5 0-4.1 1.5-4.1 4.3v2.4H7.3v3.3h2.8V24z" />
                </svg>
              </a>
            </div>
          </div>
          <div className="fbottom">
            <em>{SITE.slogan}</em>
            <span suppressHydrationWarning>
              © {year} Cyan Certificadora Digital — Jaguariúna ·{" "}
              <button type="button" onClick={() => dlg.current?.showModal()}>Política de Privacidade</button>
            </span>
          </div>
          <p className="credit">
            Desenvolvido por{" "}
            <a href="https://www.iasofttech.com.br" target="_blank" rel="noopener noreferrer">
              <b>SoftTech • Soluções em IA</b>
            </a>
          </p>
        </div>
      </footer>

      <a className={`float-wa${floatOn ? "" : " off"}`} href={waLink("Olá! Vim pelo site e gostaria de informações sobre certificado digital.")}
        target="_blank" rel="noopener" aria-label="Conversar no WhatsApp">
        <Icon name="wa" /><span>WhatsApp</span>
      </a>

      <dialog ref={dlg} aria-labelledby="priv-t" onClick={(e) => e.target === dlg.current && dlg.current?.close()}>
        <div className="dlg">
          <button className="close" type="button" aria-label="Fechar" onClick={() => dlg.current?.close()}>×</button>
          <h2 id="priv-t">Política de Privacidade</h2>
          <p>A Cyan Certificadora Digital — Unidade Jaguariúna trata os dados dos visitantes conforme a LGPD (Lei nº 13.709/2018).</p>
          <h3>O que coletamos</h3>
          <p>Este site não tem formulários e não coleta dados pessoais. Não pedimos CPF, CNPJ, senhas ou documentos pelo site.</p>
          <h3>Como usamos</h3>
          <p>Os botões do site abrem uma conversa no WhatsApp com uma mensagem pronta, que você decide enviar. As informações trocadas ali são usadas apenas para o seu atendimento.</p>
          <h3>Cookies</h3>
          <p>Este site não usa cookies de rastreamento nem ferramentas de análise. O mapa do Google Maps, quando carregado, segue a política de privacidade do Google.</p>
          <h3>Seus direitos</h3>
          <p>Peça acesso, correção ou exclusão dos seus dados pelo WhatsApp {SITE.phoneDisplay}.</p>
          <h3>Encarregada de dados</h3>
          <p>{SITE.privacyOfficer} — WhatsApp {SITE.phoneDisplay}.</p>
        </div>
      </dialog>
    </>
  );
}

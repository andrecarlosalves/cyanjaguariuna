"use client";

import { useState } from "react";
import { flushSync } from "react-dom";
import { Icon } from "./Icons";
import { waLink } from "@/lib/site";

type Pessoa = "e-CPF" | "e-CNPJ";
type Acao = "emissão" | "renovação";

const MODELS: Record<Pessoa, [string, string][]> = {
  "e-CPF": [["A1", "Arquivo"], ["A3", "Dispositivo"], ["Nuvem", "Bird ID"], ["Não sei", "Quero ajuda"]],
  "e-CNPJ": [["A1", "Arquivo"], ["A3", "Dispositivo"], ["Não sei", "Quero ajuda"]],
};

function Option({ name, value, title, sub, checked, onPick }: {
  name: string; value: string; title: string; sub: string; checked: boolean; onPick: () => void;
}) {
  const id = `w-${name}-${value}`.replace(/\s/g, "");
  return (
    <div className="opt">
      <input type="radio" name={name} id={id} value={value} checked={checked} onChange={onPick} />
      <label htmlFor={id}>{title}<span>{sub}</span></label>
    </div>
  );
}

export default function Wizard() {
  const [step, setStep] = useState(1);
  const [pessoa, setPessoa] = useState<Pessoa | null>(null);
  const [acao, setAcao] = useState<Acao | null>(null);
  const [modelo, setModelo] = useState<string | null>(null);

  // Troca de pergunta com View Transitions API, quando o navegador suporta
  const go = (n: number) => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (document.startViewTransition && !reduce) {
      document.startViewTransition(() => flushSync(() => setStep(n)));
    } else setStep(n);
  };
  const next = (n: number) => setTimeout(() => go(n), 160);

  const naoSei = modelo === "Não sei";
  const msg = pessoa && acao && modelo
    ? `Olá! Gostaria de agendar a ${acao} do meu certificado ${pessoa}${naoSei ? "" : " " + modelo}.${naoSei ? " Preciso de ajuda para escolher o modelo." : ""}`
    : "";

  return (
    <section className="wiz-sec" id="qual" aria-labelledby="wiz-t">
      <div className="wrap">
        <div className="wiz reveal">
          <div>
            <h2 id="wiz-t" style={{ fontSize: "clamp(1.5rem,2.8vw,2.1rem)" }}>Qual certificado eu preciso?</h2>
            <p className="lead">Três cliques e sua mensagem fica pronta no WhatsApp.</p>
          </div>
          <div>
            <div className="bars" aria-hidden="true">
              {[1, 2, 3].map((i) => <i key={i} className={i <= Math.min(step, 3) ? "on" : undefined} />)}
            </div>
            <form onSubmit={(e) => e.preventDefault()} noValidate>
              <div id="wizBody">
                {step === 1 && (
                  <fieldset>
                    <legend className="q">Para quem é?</legend>
                    <div className="opts">
                      <Option name="pessoa" value="e-CPF" title="Para mim" sub="Pessoa física" checked={pessoa === "e-CPF"} onPick={() => { setPessoa("e-CPF"); setModelo(null); next(2); }} />
                      <Option name="pessoa" value="e-CNPJ" title="Para minha empresa" sub="Pessoa jurídica" checked={pessoa === "e-CNPJ"} onPick={() => { setPessoa("e-CNPJ"); setModelo(null); next(2); }} />
                    </div>
                  </fieldset>
                )}
                {step === 2 && (
                  <fieldset>
                    <legend className="q">É a primeira vez?</legend>
                    <div className="opts">
                      <Option name="acao" value="emissão" title="Primeira emissão" sub="Ainda não tenho" checked={acao === "emissão"} onPick={() => { setAcao("emissão"); next(3); }} />
                      <Option name="acao" value="renovação" title="Renovação" sub="Vai vencer ou venceu" checked={acao === "renovação"} onPick={() => { setAcao("renovação"); next(3); }} />
                    </div>
                  </fieldset>
                )}
                {step === 3 && pessoa && (
                  <fieldset>
                    <legend className="q">Qual modelo?</legend>
                    <div className="opts">
                      {MODELS[pessoa].map(([m, d]) => (
                        <Option key={m} name="modelo" value={m} title={m} sub={d} checked={modelo === m} onPick={() => { setModelo(m); next(4); }} />
                      ))}
                    </div>
                  </fieldset>
                )}
                {step === 4 && msg && (
                  <div>
                    <p className="q">Tudo certo!</p>
                    <p className="summary">
                      {pessoa} · {acao === "emissão" ? "Primeira emissão" : "Renovação"} · {naoSei ? "Modelo a definir" : modelo}
                    </p>
                    <a className="btn btn-primary" href={waLink(msg)} target="_blank" rel="noopener">
                      <Icon name="wa" />Enviar no WhatsApp
                    </a>
                  </div>
                )}
              </div>
              <div className="wnav">
                <button type="button" className="back" hidden={step === 1} onClick={() => go(step - 1)}>Voltar</button>
                <span className="muted" style={{ fontSize: ".88rem" }}>{step < 4 ? `${step} de 3` : "Pronto"}</span>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

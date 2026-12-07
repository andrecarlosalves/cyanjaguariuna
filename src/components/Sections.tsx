import { Icon } from "./Icons";
import Scanner from "./Scanner";
import Waves from "./Waves";
import { SITE, CITIES, waLink } from "@/lib/site";

const ext = { target: "_blank", rel: "noopener" } as const;

export function Hero() {
  return (
    <section className="hero dark" id="inicio">
      <Waves />
      <div className="dots" aria-hidden="true" />
      <div className="spot" aria-hidden="true" />
      <div className="wrap hero-grid">
        <div>
          <h1>
            <span className="ln">Certificado digital</span>
            <span className="ln hl">em Jaguariúna</span>
            <span className="ln hl">e região</span>
          </h1>
          <p className="lead">Emissão e renovação de <strong>e-CPF</strong> e <strong>e-CNPJ</strong> do jeito que for melhor para você: por videoconferência, na nossa unidade ou no seu endereço.</p>
        </div>
        <Scanner />
      </div>
    </section>
  );
}

const CERTS = [
  {
    name: "e-CPF", icon: "user" as const, who: "Pessoa física e profissionais autônomos", inverse: false,
    uses: ["Assinar documentos e contratos digitalmente", "Acessar portais do governo com segurança"],
  },
  {
    name: "e-CNPJ", icon: "building" as const, who: "Empresas de todos os portes", inverse: false,
    uses: ["Emitir notas fiscais e enviar obrigações fiscais", "Assinar digitalmente em nome da empresa"],
  },
];

const MODELS = [
  { name: "A1", text: "Arquivo no computador. Validade de 1 ano." },
  { name: "A3", text: "Em dispositivo, para usar em vários lugares. Até 3 anos." },
  { name: "Nuvem", text: "Bird ID: acesse pelo celular. Ideal para a área da saúde." },
];

export function Certificates() {
  return (
    <section id="certificados" aria-labelledby="cert-t">
      <div className="wrap">
        <div className="sec-head reveal">
          <h2 id="cert-t">Para você e para a sua empresa</h2>
          <p>Escolha o certificado. A gente orienta o resto.</p>
        </div>
        <div className="duo">
          {CERTS.map((c) => (
            <article key={c.name} className={`panel glow reveal${c.inverse ? " inv" : ""}`}>
              <div className="ico"><Icon name={c.icon} /></div>
              <h3>{c.name}</h3>
              <p className="for">{c.who}</p>
              <ul className="uses">
                {c.uses.map((u) => (
                  <li key={u}><Icon name="check" /><span>{u}</span></li>
                ))}
              </ul>
              <div className="actions">
                <a className="btn btn-primary btn-sm" href={waLink(`Olá! Gostaria de agendar a emissão de um certificado ${c.name}.`)} {...ext}>
                  <Icon name="wa" />Emitir {c.name}
                </a>
                <a className="btn btn-ghost btn-sm" href={waLink(`Olá! Gostaria de agendar a renovação do meu certificado ${c.name}.`)} {...ext}>
                  Renovar
                </a>
              </div>
            </article>
          ))}
        </div>
        <div className="models">
          {MODELS.map((m) => (
            <div key={m.name} className="model glow reveal"><b>{m.name}</b><p>{m.text}</p></div>
          ))}
        </div>
        <p className="models-foot reveal">
          Em dúvida? <a className="link" href="#qual">Descubra o seu em 3 cliques</a>.
        </p>
      </div>
    </section>
  );
}

function RegionMap() {
  const C = { x: 220, y: 205 };
  return (
    <svg viewBox="0 0 460 420">
      <circle className="ring" cx={C.x} cy={C.y} r={90} />
      <circle className="ring" cx={C.x} cy={C.y} r={170} />
      {CITIES.map((c) => (
        <line key={`l-${c.name}`} className="route" x1={C.x} y1={C.y} x2={c.x} y2={c.y} />
      ))}
      {CITIES.map((c) => {
        const ty = c.anchor === "middle" ? c.y - 14 : c.y + 5;
        const tx = c.anchor === "end" ? c.x - 12 : c.anchor === "start" ? c.x + 12 : c.x;
        return (
          <g key={c.name}>
            <circle cx={c.x} cy={c.y} r={6} fill="#FF8500" fillOpacity={0.25} />
            <circle cx={c.x} cy={c.y} r={3.5} fill="#FFAA32" />
            <text x={tx} y={ty} textAnchor={c.anchor}>{c.name}</text>
          </g>
        );
      })}
      <g className="c-main">
        <circle className="pulse" cx={C.x} cy={C.y} r={16} strokeWidth={2} />
        <circle cx={C.x} cy={C.y} r={11} fill="#FF8500" />
        <circle cx={C.x} cy={C.y} r={4} fill="#080808" />
        <text x={C.x} y={C.y + 42} textAnchor="middle">Jaguariúna</text>
      </g>
    </svg>
  );
}

export function ServiceArea() {
  return (
    <section className="area-sec" id="atendimento" aria-labelledby="area-t">
      <div className="wrap">
        <div className="sec-head reveal">
          <h2 id="area-t">Você escolhe onde ser atendido</h2>
          <p>Sem sair de casa, no seu trabalho ou na nossa unidade.</p>
        </div>
        <div className="choose">
          <article className="pick glow reveal">
            <div className="pi"><Icon name="video" /></div>
            <h3>Por videoconferência</h3>
            <p>Faça seu certificado de casa ou da empresa, sem deslocamento. Basta um celular ou computador com câmera.</p>
            <small>Conforme as regras de validação aplicáveis.</small>
            <a className="btn btn-primary btn-sm" href={waLink("Olá! Gostaria de agendar meu certificado digital por videoconferência.")} {...ext}>
              <Icon name="wa" />Agendar por videoconferência
            </a>
          </article>
          <article className="pick glow reveal">
            <div className="pi"><Icon name="car" /></div>
            <h3>Vamos até você</h3>
            <p>Nossa equipe vai ao seu endereço, em casa ou na empresa, em Jaguariúna e região.</p>
            <a className="btn btn-primary btn-sm" href={waLink("Olá! Gostaria de agendar meu certificado digital com atendimento no meu endereço.")} {...ext}>
              <Icon name="wa" />Agendar no meu endereço
            </a>
          </article>
        </div>
        <p className="unit-line reveal">
          <Icon name="pin" />
          <span>Prefere vir até nós? Atendemos também na unidade, no Centro de Jaguariúna.</span>
          <a className="link" href="#contato">Ver endereço e horário</a>
        </p>
        <div className="area">
          <div className="reveal">
            <h3>Atendemos Jaguariúna e as cidades vizinhas</h3>
            <p style={{ marginTop: 20 }}>
              <a className="link" href={waLink("Olá! Vocês atendem na minha cidade? Moro em ")} {...ext}>
                Não encontrou sua cidade? Pergunte para a gente
              </a>
            </p>
          </div>
          <div
            className="map reveal"
            role="img"
            aria-label={`Mapa ilustrativo: Jaguariúna no centro, com ${CITIES.map((c) => c.name).join(", ")} ao redor`}
          >
            <RegionMap />
            <span className="map-note">Mapa ilustrativo</span>
          </div>
        </div>
      </div>
    </section>
  );
}

const STEPS = [
  { t: "Chame no WhatsApp", d: "Entendemos o que você precisa e explicamos os documentos." },
  { t: "Agende dia e horário", d: "Você escolhe o melhor dia e horário, sem fila e sem espera." },
  { t: "Emita e comece a usar", d: "No horário combinado, emitimos seu certificado e configuramos tudo com você." },
];

const SUPPORT = [
  { t: "Configuração inicial", d: "Instalamos e testamos o certificado no seu computador ou celular." },
  { t: "Ajuda no dia a dia", d: "Orientamos o uso em portais, sistemas e emissores de nota fiscal." },
  { t: "Algum problema?", d: "Se algo parar de funcionar, a gente resolve com você." },
];

export function HowItWorks() {
  return (
    <section id="como-funciona" aria-labelledby="how-t">
      <div className="wrap">
        <div className="sec-head reveal">
          <h2 id="how-t">Como funciona</h2>
          <p>Do primeiro contato ao certificado instalado.</p>
        </div>
        <ol className="steps">
          {STEPS.map((s) => (
            <li key={s.t} className="reveal"><h3>{s.t}</h3><p>{s.d}</p></li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Support() {
  return (
    <section className="sup-sec" id="suporte" aria-labelledby="sup-t">
      <div className="wrap">
        <div className="support">
          <div className="reveal">
            <div className="si"><Icon name="headset" /></div>
            <h2 id="sup-t">Suporte que continua depois da emissão</h2>
            <p className="lead">Seu atendimento não termina quando o certificado fica pronto. Conte com a nossa equipe sempre que precisar.</p>
            <a className="btn btn-primary btn-sm" href={waLink("Olá! Já sou cliente e preciso de suporte com meu certificado digital.")} {...ext}>
              <Icon name="wa" />Falar com o suporte
            </a>
          </div>
          <ul className="sup-list reveal">
            {SUPPORT.map((s) => (
              <li key={s.t}><Icon name="check" /><div><b>{s.t}</b><span>{s.d}</span></div></li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section className="dark proof" id="sobre" aria-labelledby="why-t">
      <div className="wrap">
        <h2 id="why-t">Por que a Cyan</h2>
        <ul className="proof-list">
          <li className="reveal"><span>No mercado desde</span><b>{SITE.founded}</b></li>
          <li className="reveal">
            <span>Nota no Google</span><b>{SITE.rating.score} ★</b>
            <a href={SITE.googleProfile} {...ext}>Ver avaliações</a>
          </li>
          <li className="reveal"><span>Certificados no padrão</span><b>ICP-Brasil</b></li>
        </ul>
      </div>
    </section>
  );
}

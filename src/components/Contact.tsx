import { Icon } from "./Icons";
import Hours from "./Hours";
import { SITE, waLink } from "@/lib/site";
import type { WeekHours } from "@/lib/hours";

export default function Contact({ week }: { week: WeekHours }) {
  return (
    <section id="contato" aria-labelledby="c-t">
      <div className="wrap">
        <div className="sec-head reveal">
          <h2 id="c-t">Fale com a gente</h2>
          <p>Chame no WhatsApp e combinamos o melhor dia e horário para você.</p>
        </div>
        <div className="contact-grid">
          <div className="c-card reveal">
            <div className="info">
              <div>
                <Icon name="pin" />
                <span>{SITE.address.street}<small>{SITE.address.city}/{SITE.address.state}, {SITE.address.zip}</small></span>
              </div>
              <div>
                <Icon name="phone" />
                <span><a href={`tel:${SITE.phoneE164}`}>{SITE.phoneDisplay}</a><small>Telefone e WhatsApp</small></span>
              </div>
            </div>
            <div className="c-actions">
              <a className="btn btn-primary" href={waLink("Olá! Vim pelo site da Cyan Jaguariúna e gostaria de agendar um atendimento.")} target="_blank" rel="noopener">
                <Icon name="wa" />Chamar no WhatsApp
              </a>
              <a className="btn btn-ghost btn-sm" href={SITE.directions} target="_blank" rel="noopener"><Icon name="pin" />Como chegar</a>
              <a className="btn btn-ghost btn-sm" href={`tel:${SITE.phoneE164}`}><Icon name="phone" />Ligar</a>
            </div>
          </div>
          <Hours week={week} googleUrl={SITE.googleProfile} />
        </div>
        <div className="gmap reveal">
          <iframe src={SITE.mapEmbed} title="Mapa da unidade Cyan em Jaguariúna" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        </div>
      </div>
    </section>
  );
}

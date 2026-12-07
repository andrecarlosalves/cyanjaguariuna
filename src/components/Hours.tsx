"use client";

import { useEffect, useState } from "react";
import type { WeekHours, Interval } from "@/lib/hours";

const DAYS = ["domingo", "segunda", "terça", "quarta", "quinta", "sexta", "sábado"];
const ORDER = [1, 2, 3, 4, 5, 6, 0]; // começa na segunda

const fmt = (m: number) => {
  if (m >= 24 * 60) return "24h";
  const hh = Math.floor(m / 60), mm = m % 60;
  return mm ? `${hh}h${String(mm).padStart(2, "0")}` : `${hh}h`;
};
const fmtDay = (day: Interval[]) =>
  day.length ? day.map((i) => `${fmt(i.open)} às ${fmt(i.close)}`).join(" e ") : "Fechado";
const cap = (s: string) => s[0].toUpperCase() + s.slice(1);

// Junta dias seguidos com o mesmo horário: "Segunda a sexta", "Sábado e domingo"
function groupDays(week: WeekHours) {
  const groups: { days: number[]; text: string }[] = [];
  for (const d of ORDER) {
    const text = fmtDay(week[d]);
    const last = groups[groups.length - 1];
    if (last && last.text === text) last.days.push(d);
    else groups.push({ days: [d], text });
  }
  return groups.map((g) => {
    const first = DAYS[g.days[0]], end = DAYS[g.days[g.days.length - 1]];
    const label = g.days.length === 1 ? cap(first) : g.days.length === 2 ? `${cap(first)} e ${end}` : `${cap(first)} a ${end}`;
    return { label, text: g.text };
  });
}

// Hora atual em Jaguariúna, independente do fuso de quem acessa
function nowInBrazil() {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Sao_Paulo", weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23",
  }).formatToParts(new Date());
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "0";
  const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
  return { day, min: Number(get("hour")) * 60 + Number(get("minute")) };
}

export function status(week: WeekHours): { open: boolean; text: string } {
  const { day, min } = nowInBrazil();
  const current = week[day].find((i) => min >= i.open && min < i.close);
  if (current) return { open: true, text: `Aberto agora · fecha às ${fmt(current.close)}` };
  for (let k = 0; k < 7; k++) {
    const d = (day + k) % 7;
    const next = week[d].find((i) => k > 0 || i.open > min);
    if (next) {
      const when = k === 0 ? "hoje" : k === 1 ? "amanhã" : DAYS[d];
      return { open: false, text: `Fechado agora · abre ${when} às ${fmt(next.open)}` };
    }
  }
  return { open: false, text: "Fechado no momento" };
}

export default function Hours({ week, googleUrl }: { week: WeekHours; googleUrl: string }) {
  const [now, setNow] = useState<{ open: boolean; text: string } | null>(null);

  useEffect(() => {
    const tick = () => setNow(status(week));
    tick();
    const timer = setInterval(tick, 60_000);
    return () => clearInterval(timer);
  }, [week]);

  return (
    <div className="hours reveal">
      <p className={`hours-status${now?.open ? " is-open" : ""}`} aria-live="polite">
        <i aria-hidden="true" />
        {now ? now.text : "Horário de atendimento"}
      </p>
      <dl>
        {groupDays(week).map((g) => (
          <div key={g.label}><dt>{g.label}</dt><dd>{g.text}</dd></div>
        ))}
      </dl>
      <p className="hours-note">Atendimento com hora marcada, inclusive na unidade.</p>
      <a className="hours-src" href={googleUrl} target="_blank" rel="noopener">Atualizado pelo Google</a>
    </div>
  );
}

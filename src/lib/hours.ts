// Horário de atendimento sincronizado com o Perfil da Empresa no Google.
//
// Como funciona:
// - O site consulta a Places API (New) do Google e guarda a resposta por 6 horas.
//   Depois disso, a próxima visita busca o horário de novo. Ou seja: mudou no Google,
//   o site se atualiza sozinho em até 6 horas (ou na hora, pela rota /api/revalidar).
// - Se a chave da API não estiver configurada ou o Google não responder,
//   o site usa o horário de reserva abaixo, para nunca ficar sem informação.

export type Interval = { open: number; close: number }; // minutos desde 00:00
export type WeekHours = Interval[][]; // índice 0 = domingo … 6 = sábado

export const REVALIDATE_SECONDS = 6 * 60 * 60;

// Horário de reserva (igual ao do Google em dez/2026)
const h = (hh: number, mm = 0) => hh * 60 + mm;
const WEEKDAY: Interval[] = [
  { open: h(9), close: h(12) },
  { open: h(13, 30), close: h(17) },
];
export const FALLBACK_HOURS: WeekHours = [[], WEEKDAY, WEEKDAY, WEEKDAY, WEEKDAY, WEEKDAY, []];

type GooglePoint = { day: number; hour: number; minute?: number };
type GooglePeriod = { open: GooglePoint; close?: GooglePoint };

export async function getHours(): Promise<{ week: WeekHours; source: "google" | "fallback" }> {
  const key = process.env.GOOGLE_PLACES_API_KEY;
  const placeId = process.env.GOOGLE_PLACE_ID;
  if (!key || !placeId) return { week: FALLBACK_HOURS, source: "fallback" };

  try {
    const res = await fetch(`https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}`, {
      headers: { "X-Goog-Api-Key": key, "X-Goog-FieldMask": "regularOpeningHours" },
      next: { revalidate: REVALIDATE_SECONDS, tags: ["horario"] },
    });
    if (!res.ok) throw new Error(`Places API ${res.status}`);
    const data = (await res.json()) as { regularOpeningHours?: { periods?: GooglePeriod[] } };
    const periods = data.regularOpeningHours?.periods;
    if (!periods?.length) throw new Error("Sem horário no Google");

    const week: WeekHours = [[], [], [], [], [], [], []];
    for (const p of periods) {
      // Aberto 24 horas: o Google envia só "open" no domingo 00:00
      if (!p.close) {
        for (let d = 0; d < 7; d++) week[d] = [{ open: 0, close: 24 * 60 }];
        break;
      }
      const open = p.open.hour * 60 + (p.open.minute ?? 0);
      const close = p.close.day === p.open.day ? p.close.hour * 60 + (p.close.minute ?? 0) : 24 * 60;
      week[p.open.day].push({ open, close });
    }
    week.forEach((day) => day.sort((a, b) => a.open - b.open));
    return { week, source: "google" };
  } catch (err) {
    console.error("[horário] usando horário de reserva:", err);
    return { week: FALLBACK_HOURS, source: "fallback" };
  }
}

// Formato schema.org para o Google entender o horário no site
const SCHEMA_DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const hhmm = (m: number) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;

export const toSchema = (week: WeekHours) =>
  week.flatMap((day, d) =>
    day.map((i) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: SCHEMA_DAYS[d],
      opens: hhmm(i.open),
      closes: i.close >= 24 * 60 ? "23:59" : hhmm(i.close),
    }))
  );

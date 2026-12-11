// Sem zod aqui: este módulo é importado por componentes client. O schema de
// validação fica em opening-schedule-schema.ts (só servidor/admin).

export type OpeningDate =
  | { date: string; label: string; closed: true }
  | { date: string; label: string; closed: false; opens: string; closes: string };

export type OpeningSchedule = { entries: OpeningDate[] };

export function shoppingDate(now = new Date()) {
  const parts = new Intl.DateTimeFormat("en-US", { timeZone: "America/Sao_Paulo", year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(now);
  return `${parts.find((part) => part.type === "year")!.value}-${parts.find((part) => part.type === "month")!.value}-${parts.find((part) => part.type === "day")!.value}`;
}

export function shoppingMonth(now = new Date()) {
  return shoppingDate(now).slice(0, 7);
}

export function scheduleMonths(entries: OpeningDate[], currentMonth: string) {
  return [...new Set([currentMonth, ...entries.map((entry) => entry.date.slice(0, 7)).filter((month) => month >= currentMonth)])].sort();
}

export function monthLabel(month: string) {
  return new Intl.DateTimeFormat("pt-BR", { month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${month}-01T12:00:00Z`));
}

export function dateLabel(date: string) {
  return new Intl.DateTimeFormat("pt-BR", { weekday: "long", day: "2-digit", month: "2-digit", timeZone: "UTC" }).format(new Date(`${date}T12:00:00Z`));
}

/** Sunday-first weeks, with blank cells outside the selected month. */
export function calendarWeeks(month: string) {
  const first = new Date(`${month}-01T12:00:00Z`);
  const days = new Date(Date.UTC(first.getUTCFullYear(), first.getUTCMonth() + 1, 0)).getUTCDate();
  const cells: (string | null)[] = Array.from({ length: Math.ceil((first.getUTCDay() + days) / 7) * 7 }, (_, index) => {
    const day = index - first.getUTCDay() + 1;
    return day >= 1 && day <= days ? `${month}-${String(day).padStart(2, "0")}` : null;
  });
  return Array.from({ length: cells.length / 7 }, (_, index) => cells.slice(index * 7, index * 7 + 7));
}

export function adjacentMonth(month: string, offset: number) {
  const date = new Date(`${month}-01T12:00:00Z`);
  date.setUTCMonth(date.getUTCMonth() + offset);
  return date.toISOString().slice(0, 7);
}

import type { ElapsedTime } from "./elapsed-time";

function formatUnit(value: number, singular: string, plural: string): string {
  const label = value === 1 ? singular : plural;
  return `${value} ${label}`;
}

export function formatElapsedTime(elapsed: ElapsedTime): string {
  const parts = [
    formatUnit(elapsed.days, "día", "días"),
    formatUnit(elapsed.hours, "hora", "horas"),
    formatUnit(elapsed.minutes, "minuto", "minutos"),
    formatUnit(elapsed.seconds, "segundo", "segundos"),
  ];

  return parts.join(" · ");
}

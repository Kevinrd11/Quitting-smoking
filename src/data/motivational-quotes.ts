import type { MotivationalQuote } from "@/types/milestone";

export const motivationalQuotes: MotivationalQuote[] = [
  {
    id: "quote-001",
    text: "No estás empezando desde cero. Estás empezando con experiencia.",
    context: ["general", "relapse"],
  },
  {
    id: "quote-002",
    text: "No necesitas ganar para siempre. Solo necesitas ganar este momento.",
    context: ["general", "craving"],
  },
  {
    id: "quote-003",
    text: "Tu contador mide tiempo, pero tu decisión está construyendo identidad.",
    context: ["general", "new-record"],
  },
  {
    id: "quote-004",
    text: "Hoy no tienes que resolver toda tu vida. Solo proteger la siguiente decisión.",
    context: ["general", "craving"],
  },
  {
    id: "quote-005",
    text: "Cada minuto sin fumar es una prueba de que puedes elegir diferente.",
    context: ["general"],
  },
];

export function getDailyMotivationalQuote(now = new Date()): MotivationalQuote {
  const generalQuotes = motivationalQuotes.filter((quote) =>
    quote.context.includes("general"),
  );
  const dayIndex = Math.floor(now.getTime() / 86_400_000);
  const index = dayIndex % generalQuotes.length;

  return generalQuotes[index] ?? motivationalQuotes[0];
}

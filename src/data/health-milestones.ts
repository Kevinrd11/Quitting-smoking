import type { Milestone } from "@/types/milestone";

export const initialMilestones: Milestone[] = [
  {
    id: "first-20-minutes",
    unlockAfterSeconds: 20 * 60,
    category: "medical",
    title: "Primer cambio",
    description:
      "El ritmo cardíaco y la presión arterial pueden comenzar a descender.",
    sourceName: "World Health Organization",
    sourceUrl: "SOURCE_PENDING_REVIEW",
    disclaimer: "Los tiempos y cambios pueden variar entre personas.",
  },
  {
    id: "first-hour",
    unlockAfterSeconds: 60 * 60,
    category: "achievement",
    title: "Primera hora",
    description: "Completaste tu primera hora sin fumar.",
  },
  {
    id: "twelve-hours",
    unlockAfterSeconds: 12 * 60 * 60,
    category: "medical",
    title: "Doce horas",
    description:
      "El nivel de monóxido de carbono en la sangre puede descender a valores normales.",
    sourceName: "World Health Organization",
    sourceUrl: "SOURCE_PENDING_REVIEW",
    disclaimer: "Los tiempos y cambios pueden variar entre personas.",
  },
  {
    id: "first-day",
    unlockAfterSeconds: 24 * 60 * 60,
    category: "achievement",
    title: "Primer día",
    description: "Completaste un día entero sin fumar.",
  },
  {
    id: "three-days",
    unlockAfterSeconds: 3 * 24 * 60 * 60,
    category: "behavioral",
    title: "Tres días",
    description:
      "Muchas personas empiezan a notar que los impulsos aparecen con menos frecuencia.",
  },
  {
    id: "one-week",
    unlockAfterSeconds: 7 * 24 * 60 * 60,
    category: "achievement",
    title: "Una semana",
    description: "Llevas una semana entera construyendo un nuevo hábito.",
  },
];

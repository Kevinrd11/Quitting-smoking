"use client";

import { initialMilestones } from "@/data/health-milestones";
import {
  formatRemainingTime,
  getMilestoneCategoryLabel,
  getNextMilestone,
} from "@/lib/calculations";
import { useQuitCounter } from "@/hooks/use-quit-counter";

type NextMilestoneCardProps = {
  startedAt: string;
};

export function NextMilestoneCard({ startedAt }: NextMilestoneCardProps) {
  const counter = useQuitCounter(startedAt);

  if (counter.status !== "running") {
    return null;
  }

  const nextMilestone = getNextMilestone(
    initialMilestones,
    counter.elapsed.totalSeconds,
  );

  if (!nextMilestone) {
    return (
      <section className="rounded-2xl border border-[#dde5df] bg-white p-5">
        <p className="text-sm font-medium uppercase tracking-[0.14em] text-[var(--accent)]">
          Próximo hito
        </p>
        <p className="mt-3 text-lg font-medium">
          Has desbloqueado todos los hitos iniciales.
        </p>
        <p className="mt-2 text-sm text-[var(--muted-foreground)]">
          Muy pronto añadiremos más beneficios y logros.
        </p>
      </section>
    );
  }

  const { milestone, progressRatio, remainingSeconds } = nextMilestone;
  const progressPercent = Math.round(progressRatio * 100);

  return (
    <section className="rounded-2xl border border-[#dde5df] bg-white p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.14em] text-[var(--accent)]">
            Próximo hito
          </p>
          <p className="mt-2 text-xs font-medium uppercase tracking-[0.12em] text-[var(--muted-foreground)]">
            {getMilestoneCategoryLabel(milestone.category)}
          </p>
        </div>
        <p className="text-sm text-[var(--muted-foreground)]">
          Faltan {formatRemainingTime(remainingSeconds)}
        </p>
      </div>

      <h2 className="mt-3 text-xl font-semibold">{milestone.title}</h2>
      <p className="mt-2 text-sm leading-6 text-[var(--muted-foreground)]">
        {milestone.description}
      </p>

      {milestone.category === "medical" && milestone.disclaimer ? (
        <p className="mt-3 text-xs leading-5 text-[var(--muted-foreground)]">
          {milestone.disclaimer}
          {milestone.sourceName ? ` Fuente: ${milestone.sourceName}.` : ""}
        </p>
      ) : null}

      <div className="mt-4">
        <div className="flex items-center justify-between text-xs text-[var(--muted-foreground)]">
          <span>Progreso</span>
          <span>{progressPercent}%</span>
        </div>
        <div
          className="mt-2 h-2 overflow-hidden rounded-full bg-[#e6ece8]"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={progressPercent}
          aria-label={`Progreso hacia ${milestone.title}`}
        >
          <div
            className="h-full rounded-full bg-[var(--accent)] transition-[width] duration-500"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>
    </section>
  );
}

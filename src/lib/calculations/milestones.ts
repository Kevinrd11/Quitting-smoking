import type { Milestone } from "@/types/milestone";

export type MilestoneProgress = {
  milestone: Milestone;
  previousUnlockSeconds: number;
  remainingSeconds: number;
  progressRatio: number;
};

export function getNextMilestone(
  milestones: Milestone[],
  elapsedSeconds: number,
): MilestoneProgress | null {
  const sorted = [...milestones].sort(
    (left, right) => left.unlockAfterSeconds - right.unlockAfterSeconds,
  );

  const nextIndex = sorted.findIndex(
    (milestone) => milestone.unlockAfterSeconds > elapsedSeconds,
  );

  if (nextIndex === -1) {
    return null;
  }

  const milestone = sorted[nextIndex];
  const previousUnlockSeconds =
    nextIndex === 0 ? 0 : sorted[nextIndex - 1].unlockAfterSeconds;
  const windowSeconds = milestone.unlockAfterSeconds - previousUnlockSeconds;
  const elapsedInWindow = elapsedSeconds - previousUnlockSeconds;
  const progressRatio =
    windowSeconds > 0
      ? Math.min(1, Math.max(0, elapsedInWindow / windowSeconds))
      : 1;

  return {
    milestone,
    previousUnlockSeconds,
    remainingSeconds: milestone.unlockAfterSeconds - elapsedSeconds,
    progressRatio,
  };
}

export function formatRemainingTime(totalSeconds: number): string {
  if (totalSeconds <= 0) {
    return "Disponible ahora";
  }

  const days = Math.floor(totalSeconds / 86_400);
  const hours = Math.floor((totalSeconds % 86_400) / 3_600);
  const minutes = Math.floor((totalSeconds % 3_600) / 60);

  if (days > 0) {
    return `${days} ${days === 1 ? "día" : "días"} · ${hours} ${hours === 1 ? "hora" : "horas"}`;
  }

  if (hours > 0) {
    return `${hours} ${hours === 1 ? "hora" : "horas"} · ${minutes} ${minutes === 1 ? "minuto" : "minutos"}`;
  }

  return `${minutes} ${minutes === 1 ? "minuto" : "minutos"}`;
}

export function getMilestoneCategoryLabel(
  category: Milestone["category"],
): string {
  switch (category) {
    case "medical":
      return "Beneficio de salud";
    case "behavioral":
      return "Conductual";
    case "motivational":
      return "Motivacional";
    case "achievement":
      return "Logro personal";
  }
}

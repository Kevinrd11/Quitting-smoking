export type ElapsedTime = {
  totalSeconds: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

export type ElapsedTimeError = "invalid_start" | "future_start";

export type ElapsedTimeResult =
  | { ok: true; elapsed: ElapsedTime }
  | { ok: false; error: ElapsedTimeError };

export function getElapsedTime(startedAt: string, now: Date): ElapsedTimeResult {
  const parsed = new Date(startedAt);

  if (Number.isNaN(parsed.getTime())) {
    return { ok: false, error: "invalid_start" };
  }

  if (parsed.getTime() > now.getTime()) {
    return { ok: false, error: "future_start" };
  }

  const totalMilliseconds = now.getTime() - parsed.getTime();
  const totalSeconds = Math.floor(totalMilliseconds / 1000);

  const days = Math.floor(totalSeconds / 86_400);
  const hours = Math.floor((totalSeconds % 86_400) / 3_600);
  const minutes = Math.floor((totalSeconds % 3_600) / 60);
  const seconds = totalSeconds % 60;

  return {
    ok: true,
    elapsed: {
      totalSeconds,
      days,
      hours,
      minutes,
      seconds,
    },
  };
}

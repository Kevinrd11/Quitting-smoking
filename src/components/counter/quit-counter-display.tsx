"use client";

import { useQuitCounter } from "@/hooks/use-quit-counter";

type QuitCounterDisplayProps = {
  startedAt: string;
};

export function QuitCounterDisplay({ startedAt }: QuitCounterDisplayProps) {
  const counter = useQuitCounter(startedAt);

  if (counter.status === "error") {
    return (
      <p className="text-base text-[#b42318]" role="alert">
        No pudimos calcular tu tiempo sin fumar. Revisa tu configuración.
      </p>
    );
  }

  if (counter.status !== "running") {
    return (
      <p className="text-base text-[var(--muted-foreground)]">
        Preparando contador...
      </p>
    );
  }

  return (
    <div aria-live="polite" aria-atomic="true">
      <p className="text-sm font-medium uppercase tracking-[0.14em] text-[var(--accent)]">
        Tiempo sin fumar
      </p>
      <p className="mt-3 text-3xl font-semibold leading-tight text-balance sm:text-4xl">
        {counter.formatted}
      </p>
    </div>
  );
}

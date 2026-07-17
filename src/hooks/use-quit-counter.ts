"use client";

import { useEffect, useMemo, useState } from "react";

import {
  formatElapsedTime,
  getElapsedTime,
  type ElapsedTime,
  type ElapsedTimeError,
} from "@/lib/calculations";

const TICK_INTERVAL_MS = 1_000;

export type QuitCounterState =
  | { status: "idle" }
  | { status: "running"; elapsed: ElapsedTime; formatted: string }
  | { status: "error"; error: ElapsedTimeError };

export function useQuitCounter(
  startedAt: string | null | undefined,
): QuitCounterState {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    if (!startedAt) {
      return;
    }

    const intervalId = window.setInterval(() => {
      setNow(new Date());
    }, TICK_INTERVAL_MS);

    return () => {
      window.clearInterval(intervalId);
    };
  }, [startedAt]);

  return useMemo(() => {
    if (!startedAt) {
      return { status: "idle" };
    }

    const result = getElapsedTime(startedAt, now);

    if (!result.ok) {
      return { status: "error", error: result.error };
    }

    return {
      status: "running",
      elapsed: result.elapsed,
      formatted: formatElapsedTime(result.elapsed),
    };
  }, [now, startedAt]);
}

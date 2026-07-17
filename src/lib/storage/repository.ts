import type { AppStorage } from "@/types/storage";

import { APP_STORAGE_KEY, APP_STORAGE_VERSION } from "./keys";

export function createEmptyStorage(): AppStorage {
  return {
    version: APP_STORAGE_VERSION,
    attempts: [],
    relapses: [],
    cravings: [],
  };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

function isFiniteNumber(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value);
}

function normalizeStorage(value: unknown): AppStorage | null {
  if (!isRecord(value) || value.version !== APP_STORAGE_VERSION) {
    return null;
  }

  const attempts = Array.isArray(value.attempts) ? value.attempts : [];
  const relapses = Array.isArray(value.relapses) ? value.relapses : [];
  const cravings = Array.isArray(value.cravings) ? value.cravings : [];

  const profile = isRecord(value.profile)
    ? {
        cigarettesPerDay: value.profile.cigarettesPerDay,
        cigarettesPerPack: value.profile.cigarettesPerPack,
        packPrice: value.profile.packPrice,
        currency: value.profile.currency,
        primaryReason: isNonEmptyString(value.profile.primaryReason)
          ? value.profile.primaryReason
          : undefined,
        createdAt: value.profile.createdAt,
        updatedAt: value.profile.updatedAt,
      }
    : undefined;

  if (
    profile &&
    (!isFiniteNumber(profile.cigarettesPerDay) ||
      !isFiniteNumber(profile.cigarettesPerPack) ||
      !isFiniteNumber(profile.packPrice) ||
      !isNonEmptyString(profile.currency) ||
      !isNonEmptyString(profile.createdAt) ||
      !isNonEmptyString(profile.updatedAt))
  ) {
    return null;
  }

  return {
    version: APP_STORAGE_VERSION,
    profile: profile as AppStorage["profile"],
    attempts: attempts as AppStorage["attempts"],
    relapses: relapses as AppStorage["relapses"],
    cravings: cravings as AppStorage["cravings"],
  };
}

export function loadAppStorage(): AppStorage | null {
  if (typeof window === "undefined") {
    return null;
  }

  try {
    const raw = localStorage.getItem(APP_STORAGE_KEY);

    if (!raw) {
      return null;
    }

    return normalizeStorage(JSON.parse(raw));
  } catch {
    return null;
  }
}

export function saveAppStorage(storage: AppStorage): void {
  if (typeof window === "undefined") {
    return;
  }

  localStorage.setItem(APP_STORAGE_KEY, JSON.stringify(storage));
}

export function clearAppStorage(): void {
  if (typeof window === "undefined") {
    return;
  }

  localStorage.removeItem(APP_STORAGE_KEY);
}

export function isStorageAvailable(): boolean {
  if (typeof window === "undefined") {
    return false;
  }

  try {
    const testKey = `${APP_STORAGE_KEY}:test`;
    window.localStorage.setItem(testKey, "1");
    window.localStorage.removeItem(testKey);
    return true;
  } catch {
    return false;
  }
}

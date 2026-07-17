import type { QuitAttempt } from "@/types/attempt";
import type { SmokingProfile } from "@/types/profile";
import type { AppStorage } from "@/types/storage";

import { APP_STORAGE_VERSION } from "@/lib/storage/keys";
import type { ValidatedOnboardingInput } from "@/lib/validation/onboarding";

export function getActiveAttempt(
  attempts: QuitAttempt[],
): QuitAttempt | undefined {
  return attempts.find((attempt) => attempt.status === "active");
}

export function isAppConfigured(storage: AppStorage | null | undefined): boolean {
  if (!storage?.profile) {
    return false;
  }

  return Boolean(getActiveAttempt(storage.attempts));
}

function createId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }

  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

export function buildStorageFromOnboarding(
  input: ValidatedOnboardingInput,
  now = new Date(),
): AppStorage {
  const timestamp = now.toISOString();

  const profile: SmokingProfile = {
    cigarettesPerDay: input.cigarettesPerDay,
    cigarettesPerPack: input.cigarettesPerPack,
    packPrice: input.packPrice,
    currency: input.currency,
    primaryReason: input.primaryReason,
    createdAt: timestamp,
    updatedAt: timestamp,
  };

  const attempt: QuitAttempt = {
    id: createId(),
    startedAt: input.startedAt,
    status: "active",
    createdAt: timestamp,
    updatedAt: timestamp,
  };

  return {
    version: APP_STORAGE_VERSION,
    profile,
    attempts: [attempt],
    relapses: [],
    cravings: [],
  };
}

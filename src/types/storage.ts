import type { QuitAttempt, RelapseEntry } from "./attempt";
import type { CravingEntry } from "./craving";
import type { SmokingProfile } from "./profile";

export type AppStorageVersion = 1;

export type AppStorage = {
  version: AppStorageVersion;
  profile?: SmokingProfile;
  attempts: QuitAttempt[];
  relapses: RelapseEntry[];
  cravings: CravingEntry[];
};

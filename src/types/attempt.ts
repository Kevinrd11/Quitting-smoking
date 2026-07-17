export type QuitAttemptStatus = "active" | "relapsed" | "completed";

export type QuitAttempt = {
  id: string;
  startedAt: string;
  endedAt?: string;
  status: QuitAttemptStatus;
  createdAt: string;
  updatedAt: string;
};

export type RelapseEntry = {
  id: string;
  attemptId: string;
  occurredAt: string;
  cigarettesSmoked?: number;
  trigger?: string;
  emotion?: string;
  notes?: string;
  createdAt: string;
};

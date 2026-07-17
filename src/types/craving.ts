export type CravingIntensity = 1 | 2 | 3 | 4 | 5;

export type CravingEntry = {
  id: string;
  attemptId: string;
  occurredAt: string;
  intensityBefore: CravingIntensity;
  intensityAfter?: CravingIntensity;
  trigger?: string;
  emotion?: string;
  strategyUsed?: string;
  notes?: string;
  createdAt: string;
};

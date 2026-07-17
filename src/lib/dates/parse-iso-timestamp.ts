export type TimestampValidationError = "invalid" | "future";

export function parseIsoTimestamp(value: string): Date | null {
  if (!value.trim()) {
    return null;
  }

  const parsed = new Date(value);

  if (Number.isNaN(parsed.getTime())) {
    return null;
  }

  return parsed;
}

export function isValidIsoTimestamp(value: string): boolean {
  return parseIsoTimestamp(value) !== null;
}

export function isFutureTimestamp(value: Date, now: Date): boolean {
  return value.getTime() > now.getTime();
}

export function validateStartTimestamp(
  value: string,
  now: Date,
): { ok: true; date: Date } | { ok: false; error: TimestampValidationError } {
  const parsed = parseIsoTimestamp(value);

  if (!parsed) {
    return { ok: false, error: "invalid" };
  }

  if (isFutureTimestamp(parsed, now)) {
    return { ok: false, error: "future" };
  }

  return { ok: true, date: parsed };
}

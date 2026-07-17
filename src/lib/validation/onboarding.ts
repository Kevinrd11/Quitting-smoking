import { combineDateAndTime } from "@/lib/dates/combine-date-time";

export const SUPPORTED_CURRENCIES = [
  { code: "MXN", label: "MXN — Peso mexicano" },
  { code: "USD", label: "USD — Dólar estadounidense" },
  { code: "EUR", label: "EUR — Euro" },
  { code: "COP", label: "COP — Peso colombiano" },
  { code: "ARS", label: "ARS — Peso argentino" },
  { code: "CLP", label: "CLP — Peso chileno" },
  { code: "PEN", label: "PEN — Sol peruano" },
  { code: "GTQ", label: "GTQ — Quetzal guatemalteco" },
] as const;

export type SupportedCurrencyCode =
  (typeof SUPPORTED_CURRENCIES)[number]["code"];

export type OnboardingFormValues = {
  lastCigaretteDate: string;
  lastCigaretteTime: string;
  cigarettesPerDay: string;
  cigarettesPerPack: string;
  packPrice: string;
  currency: SupportedCurrencyCode;
  primaryReason: string;
};

export type OnboardingFieldErrors = Partial<
  Record<keyof OnboardingFormValues, string>
>;

export type ValidatedOnboardingInput = {
  startedAt: string;
  cigarettesPerDay: number;
  cigarettesPerPack: number;
  packPrice: number;
  currency: SupportedCurrencyCode;
  primaryReason?: string;
};

function parsePositiveNumber(value: string): number | null {
  const normalized = value.trim().replace(",", ".");

  if (!normalized) {
    return null;
  }

  const parsed = Number(normalized);

  if (!Number.isFinite(parsed) || parsed <= 0) {
    return null;
  }

  return parsed;
}

function parseNonNegativeNumber(value: string): number | null {
  const normalized = value.trim().replace(",", ".");

  if (!normalized) {
    return null;
  }

  const parsed = Number(normalized);

  if (!Number.isFinite(parsed) || parsed < 0) {
    return null;
  }

  return parsed;
}

export function validateOnboardingForm(
  values: OnboardingFormValues,
  now = new Date(),
): { ok: true; data: ValidatedOnboardingInput } | { ok: false; errors: OnboardingFieldErrors } {
  const errors: OnboardingFieldErrors = {};

  const startedAt = combineAndValidateTimestamp(
    values.lastCigaretteDate,
    values.lastCigaretteTime,
    now,
  );

  if (!startedAt.ok) {
    if (startedAt.field === "date") {
      errors.lastCigaretteDate = startedAt.message;
    } else if (startedAt.field === "time") {
      errors.lastCigaretteTime = startedAt.message;
    } else {
      errors.lastCigaretteDate = startedAt.message;
      errors.lastCigaretteTime = startedAt.message;
    }
  }

  const cigarettesPerDay = parsePositiveNumber(values.cigarettesPerDay);

  if (cigarettesPerDay === null) {
    errors.cigarettesPerDay = "Indica cuántos cigarrillos fumas al día.";
  }

  const cigarettesPerPack = parsePositiveNumber(values.cigarettesPerPack);

  if (cigarettesPerPack === null) {
    errors.cigarettesPerPack = "Indica cuántos cigarrillos trae la cajetilla.";
  }

  const packPrice = parseNonNegativeNumber(values.packPrice);

  if (packPrice === null) {
    errors.packPrice = "Indica un precio válido para la cajetilla.";
  }

  const currencyIsSupported = SUPPORTED_CURRENCIES.some(
    (item) => item.code === values.currency,
  );

  if (!currencyIsSupported) {
    errors.currency = "Selecciona una moneda válida.";
  }

  if (Object.keys(errors).length > 0 || !startedAt.ok) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    data: {
      startedAt: startedAt.value,
      cigarettesPerDay: cigarettesPerDay as number,
      cigarettesPerPack: cigarettesPerPack as number,
      packPrice: packPrice as number,
      currency: values.currency,
      primaryReason: values.primaryReason.trim() || undefined,
    },
  };
}

function combineAndValidateTimestamp(
  date: string,
  time: string,
  now: Date,
):
  | { ok: true; value: string }
  | { ok: false; field: "date" | "time" | "both"; message: string } {
  if (!date.trim()) {
    return {
      ok: false,
      field: "date",
      message: "Indica la fecha de tu último cigarrillo.",
    };
  }

  if (!time.trim()) {
    return {
      ok: false,
      field: "time",
      message: "Indica la hora de tu último cigarrillo.",
    };
  }

  const isoTimestamp = combineDateAndTime(date, time);

  if (!isoTimestamp) {
    return {
      ok: false,
      field: "both",
      message: "La fecha u hora no es válida.",
    };
  }

  const parsed = new Date(isoTimestamp);

  if (parsed.getTime() > now.getTime()) {
    return {
      ok: false,
      field: "both",
      message: "La fecha no puede estar en el futuro.",
    };
  }

  return { ok: true, value: isoTimestamp };
}

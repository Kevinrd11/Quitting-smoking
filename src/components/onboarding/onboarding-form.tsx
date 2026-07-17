"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { buildStorageFromOnboarding } from "@/features/quit-attempt/onboarding";
import {
  getCurrentTimeInputValue,
  getTodayDateInputValue,
} from "@/lib/dates";
import {
  SUPPORTED_CURRENCIES,
  validateOnboardingForm,
  type OnboardingFieldErrors,
  type OnboardingFormValues,
} from "@/lib/validation/onboarding";
import { useAppStorage } from "@/hooks/use-app-storage";
import {
  Card,
  FormField,
  PrimaryButton,
  SelectInput,
  TextAreaInput,
  TextInput,
} from "@/components/ui/form-controls";

const defaultValues: OnboardingFormValues = {
  lastCigaretteDate: getTodayDateInputValue(),
  lastCigaretteTime: getCurrentTimeInputValue(),
  cigarettesPerDay: "10",
  cigarettesPerPack: "20",
  packPrice: "80",
  currency: "MXN",
  primaryReason: "",
};

export function OnboardingForm() {
  const router = useRouter();
  const { persist } = useAppStorage();
  const [values, setValues] = useState<OnboardingFormValues>(defaultValues);
  const [errors, setErrors] = useState<OnboardingFieldErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  function updateField<K extends keyof OnboardingFormValues>(
    field: K,
    value: OnboardingFormValues[K],
  ) {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    setSubmitError(null);
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setSubmitError(null);

    const validation = validateOnboardingForm(values);

    if (!validation.ok) {
      setErrors(validation.errors);
      setIsSubmitting(false);
      return;
    }

    try {
      const storage = buildStorageFromOnboarding(validation.data);
      persist(storage);
      router.replace("/");
    } catch {
      setSubmitError(
        "No pudimos guardar tu configuración. Intenta de nuevo en unos segundos.",
      );
      setIsSubmitting(false);
    }
  }

  return (
    <form className="space-y-6" onSubmit={handleSubmit} noValidate>
      <Card>
        <h2 className="text-lg font-semibold">Tu último cigarrillo</h2>
        <p className="mt-2 text-sm leading-6 text-[var(--muted-foreground)]">
          Esta fecha será la base de tu contador. Puedes ajustarla si te
          equivocaste.
        </p>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <FormField
            id="lastCigaretteDate"
            label="Fecha"
            error={errors.lastCigaretteDate}
          >
            <TextInput
              id="lastCigaretteDate"
              name="lastCigaretteDate"
              type="date"
              value={values.lastCigaretteDate}
              max={getTodayDateInputValue()}
              aria-invalid={Boolean(errors.lastCigaretteDate)}
              aria-describedby={
                errors.lastCigaretteDate ? "lastCigaretteDate-error" : undefined
              }
              onChange={(event) =>
                updateField("lastCigaretteDate", event.target.value)
              }
              required
            />
          </FormField>

          <FormField
            id="lastCigaretteTime"
            label="Hora"
            error={errors.lastCigaretteTime}
          >
            <TextInput
              id="lastCigaretteTime"
              name="lastCigaretteTime"
              type="time"
              value={values.lastCigaretteTime}
              aria-invalid={Boolean(errors.lastCigaretteTime)}
              aria-describedby={
                errors.lastCigaretteTime ? "lastCigaretteTime-error" : undefined
              }
              onChange={(event) =>
                updateField("lastCigaretteTime", event.target.value)
              }
              required
            />
          </FormField>
        </div>
      </Card>

      <Card>
        <h2 className="text-lg font-semibold">Tu consumo habitual</h2>
        <p className="mt-2 text-sm leading-6 text-[var(--muted-foreground)]">
          Estos datos se usarán más adelante para estimar cigarrillos evitados y
          dinero ahorrado.
        </p>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <FormField
            id="cigarettesPerDay"
            label="Cigarrillos por día"
            error={errors.cigarettesPerDay}
          >
            <TextInput
              id="cigarettesPerDay"
              name="cigarettesPerDay"
              type="number"
              min="1"
              step="1"
              inputMode="numeric"
              value={values.cigarettesPerDay}
              onChange={(event) =>
                updateField("cigarettesPerDay", event.target.value)
              }
              required
            />
          </FormField>

          <FormField
            id="cigarettesPerPack"
            label="Cigarrillos por cajetilla"
            error={errors.cigarettesPerPack}
          >
            <TextInput
              id="cigarettesPerPack"
              name="cigarettesPerPack"
              type="number"
              min="1"
              step="1"
              inputMode="numeric"
              value={values.cigarettesPerPack}
              onChange={(event) =>
                updateField("cigarettesPerPack", event.target.value)
              }
              required
            />
          </FormField>

          <FormField
            id="packPrice"
            label="Precio de la cajetilla"
            error={errors.packPrice}
          >
            <TextInput
              id="packPrice"
              name="packPrice"
              type="number"
              min="0"
              step="0.01"
              inputMode="decimal"
              value={values.packPrice}
              onChange={(event) => updateField("packPrice", event.target.value)}
              required
            />
          </FormField>

          <FormField id="currency" label="Moneda" error={errors.currency}>
            <SelectInput
              id="currency"
              name="currency"
              value={values.currency}
              onChange={(event) =>
                updateField(
                  "currency",
                  event.target.value as OnboardingFormValues["currency"],
                )
              }
              required
            >
              {SUPPORTED_CURRENCIES.map((currency) => (
                <option key={currency.code} value={currency.code}>
                  {currency.label}
                </option>
              ))}
            </SelectInput>
          </FormField>
        </div>
      </Card>

      <Card>
        <FormField
          id="primaryReason"
          label="Motivo principal (opcional)"
          error={errors.primaryReason}
        >
          <TextAreaInput
            id="primaryReason"
            name="primaryReason"
            value={values.primaryReason}
            placeholder="Por ejemplo: cuidar mi salud, estar presente para mi familia..."
            onChange={(event) =>
              updateField("primaryReason", event.target.value)
            }
          />
        </FormField>
      </Card>

      {submitError ? (
        <p className="text-sm text-[#b42318]" role="alert">
          {submitError}
        </p>
      ) : null}

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <PrimaryButton type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Guardando..." : "Comenzar mi contador"}
        </PrimaryButton>
        <Link
          href="/"
          className="text-sm text-[var(--muted-foreground)] underline-offset-4 hover:underline"
        >
          Volver al inicio
        </Link>
      </div>
    </form>
  );
}

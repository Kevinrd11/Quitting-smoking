"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

import { isAppConfigured } from "@/features/quit-attempt/onboarding";
import { useAppStorage } from "@/hooks/use-app-storage";
import { OnboardingForm } from "@/components/onboarding/onboarding-form";
import { Card } from "@/components/ui/form-controls";

export function OnboardingPageContent() {
  const router = useRouter();
  const { state } = useAppStorage();

  useEffect(() => {
    if (state.status === "ready" && isAppConfigured(state.storage)) {
      router.replace("/");
    }
  }, [router, state]);

  if (state.status === "loading") {
    return (
      <div className="space-y-4">
        <div className="h-10 w-48 animate-pulse rounded-lg bg-[#e6ece8]" />
        <div className="h-96 animate-pulse rounded-2xl bg-[#e6ece8]" />
      </div>
    );
  }

  if (state.status === "unavailable") {
    return (
      <Card>
        <h1 className="text-2xl font-semibold">No pudimos usar almacenamiento local</h1>
        <p className="mt-3 text-sm leading-6 text-[var(--muted-foreground)]">
          Tu navegador bloqueó el guardado local. Prueba en una ventana normal o
          revisa la configuración de privacidad.
        </p>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <header>
        <p className="text-sm font-medium uppercase tracking-[0.14em] text-[var(--accent)]">
          Configuración inicial
        </p>
        <h1 className="mt-3 text-3xl font-semibold text-balance sm:text-4xl">
          Empecemos con lo esencial
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-7 text-[var(--muted-foreground)]">
          Solo necesitamos unos datos para calcular tu tiempo sin fumar y preparar
          tu progreso.
        </p>
      </header>

      <OnboardingForm />
    </div>
  );
}

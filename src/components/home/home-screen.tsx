"use client";

import Link from "next/link";

import { getDailyMotivationalQuote } from "@/data/motivational-quotes";
import { getActiveAttempt } from "@/features/quit-attempt/onboarding";
import { formatLocalDateTime } from "@/lib/dates";
import { useAppStorage } from "@/hooks/use-app-storage";
import { QuitCounterDisplay } from "@/components/counter/quit-counter-display";
import { NextMilestoneCard } from "@/components/milestones/next-milestone-card";
import { Card } from "@/components/ui/form-controls";

export function HomeScreen() {
  const { state } = useAppStorage();

  if (state.status === "loading") {
    return (
      <div className="space-y-4">
        <div className="h-28 animate-pulse rounded-2xl bg-[#e6ece8]" />
        <div className="h-40 animate-pulse rounded-2xl bg-[#e6ece8]" />
        <div className="h-48 animate-pulse rounded-2xl bg-[#e6ece8]" />
      </div>
    );
  }

  if (state.status === "unavailable") {
    return (
      <Card>
        <h1 className="text-2xl font-semibold">Almacenamiento no disponible</h1>
        <p className="mt-3 text-sm leading-6 text-[var(--muted-foreground)]">
          Tu navegador bloqueó el almacenamiento local. Sin eso no podemos
          guardar tu progreso de forma privada en este dispositivo.
        </p>
      </Card>
    );
  }

  const activeAttempt = getActiveAttempt(state.storage.attempts);

  if (!state.storage.profile || !activeAttempt) {
    return (
      <Card>
        <p className="text-sm font-medium uppercase tracking-[0.14em] text-[var(--accent)]">
          Stop Smoke
        </p>
        <h1 className="mt-4 text-3xl font-semibold text-balance">
          Tu progreso empieza con el primer registro.
        </h1>
        <p className="mt-4 text-base leading-7 text-[var(--muted-foreground)]">
          Configura la fecha de tu último cigarrillo y tus datos básicos para
          ver el contador en tiempo real.
        </p>
        <Link
          href="/onboarding"
          className="mt-6 inline-flex rounded-xl bg-[var(--accent)] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#25695d]"
        >
          Comenzar configuración
        </Link>
      </Card>
    );
  }

  const quote = getDailyMotivationalQuote();

  return (
    <div className="space-y-5">
      <Card className="space-y-4">
        <QuitCounterDisplay startedAt={activeAttempt.startedAt} />
        <p className="text-sm text-[var(--muted-foreground)]">
          Desde{" "}
          <time dateTime={activeAttempt.startedAt}>
            {formatLocalDateTime(activeAttempt.startedAt)}
          </time>
        </p>
      </Card>

      <Card>
        <p className="text-sm font-medium uppercase tracking-[0.14em] text-[var(--accent)]">
          Frase del día
        </p>
        <blockquote className="mt-3 text-lg leading-8 text-balance">
          “{quote.text}”
        </blockquote>
      </Card>

      <NextMilestoneCard startedAt={activeAttempt.startedAt} />

      <p className="text-xs leading-5 text-[var(--muted-foreground)]">
        Esta aplicación ofrece acompañamiento y no sustituye consejo, diagnóstico
        ni tratamiento médico profesional.
      </p>
    </div>
  );
}

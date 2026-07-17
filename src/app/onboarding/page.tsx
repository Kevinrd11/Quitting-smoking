import { OnboardingPageContent } from "@/components/onboarding/onboarding-page-content";

export default function OnboardingPage() {
  return (
    <main className="min-h-dvh bg-[var(--background)] px-5 py-8 text-[var(--foreground)]">
      <div className="mx-auto w-full max-w-2xl">
        <OnboardingPageContent />
      </div>
    </main>
  );
}

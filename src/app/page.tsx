import { HomeScreen } from "@/components/home/home-screen";

export default function Home() {
  return (
    <main className="min-h-dvh bg-[var(--background)] px-5 py-8 text-[var(--foreground)]">
      <div className="mx-auto w-full max-w-2xl">
        <header className="mb-6">
          <p className="text-sm font-medium uppercase tracking-[0.14em] text-[var(--accent)]">
            Stop Smoke
          </p>
        </header>
        <HomeScreen />
      </div>
    </main>
  );
}

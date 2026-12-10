import { createFileRoute } from '@tanstack/react-router';
import { TimesTable } from '@/components/TimesTable';

export const Route = createFileRoute('/')({
  component: HomePage,
});

function HomePage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-amber-100 to-orange-50 px-4 py-10 sm:py-16">
      <header className="mb-8 text-center">
        <h1 className="text-4xl font-extrabold tracking-tight text-orange-600 sm:text-5xl">
          The 2 Times Table
        </h1>
        <p className="mt-2 text-lg text-amber-800">Learn and practise your twos</p>
      </header>
      <TimesTable base={2} rows={12} />
    </main>
  );
}

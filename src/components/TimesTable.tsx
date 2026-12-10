import { useState } from 'react';

type TimesTableProps = {
  base: number;
  rows?: number;
};

export function TimesTable({ base, rows = 12 }: TimesTableProps) {
  const [hideAnswers, setHideAnswers] = useState(false);
  const [revealed, setRevealed] = useState<Set<number>>(new Set());

  const multipliers = Array.from({ length: Math.min(Math.max(rows, 1), 12) }, (_, i) => i + 1);

  function toggleHide() {
    setHideAnswers((h) => !h);
    setRevealed(new Set());
  }

  function reveal(n: number) {
    setRevealed((prev) => {
      const next = new Set(prev);
      if (next.has(n)) next.delete(n);
      else next.add(n);
      return next;
    });
  }

  return (
    <div className="mx-auto w-full max-w-md">
      <div className="mb-4 flex justify-center">
        <button
          type="button"
          onClick={toggleHide}
          className="rounded-full bg-orange-500 px-6 py-2.5 text-base font-semibold text-white shadow-md transition hover:bg-orange-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500 active:scale-95"
        >
          {hideAnswers ? 'Show answers' : 'Hide answers'}
        </button>
      </div>

      {hideAnswers && (
        <p className="mb-3 text-center text-sm text-amber-800">Tap a "?" to check your answer.</p>
      )}

      <ul className="overflow-hidden rounded-3xl border-4 border-amber-200 bg-white shadow-xl">
        {multipliers.map((n) => {
          const answer = base * n;
          const isHidden = hideAnswers && !revealed.has(n);
          return (
            <li
              key={n}
              className={`flex items-center justify-center gap-3 px-6 py-3 text-2xl font-semibold tabular-nums text-slate-700 sm:text-3xl ${
                n % 2 === 0 ? 'bg-amber-50' : 'bg-white'
              }`}
            >
              <span className="w-10 text-right">{base}</span>
              <span className="text-amber-500">×</span>
              <span className="w-10 text-left">{n}</span>
              <span className="text-amber-500">=</span>
              {hideAnswers ? (
                <button
                  type="button"
                  onClick={() => reveal(n)}
                  aria-label={isHidden ? `Reveal ${base} times ${n}` : `Hide ${base} times ${n}`}
                  className={`w-16 rounded-xl py-1 text-center font-extrabold transition active:scale-95 ${
                    isHidden
                      ? 'bg-orange-100 text-orange-400 hover:bg-orange-200'
                      : 'text-orange-600 hover:bg-orange-50'
                  }`}
                >
                  {isHidden ? '?' : answer}
                </button>
              ) : (
                <span className="w-16 text-center font-extrabold text-orange-600">{answer}</span>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

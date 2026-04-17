"use client";

import { useMemo, useState } from "react";
import { EXERCISES } from "@/lib/exercises";

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export default function ExercisesPage() {
  const [round, setRound] = useState(0);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [correct, setCorrect] = useState(0);
  const [answered, setAnswered] = useState(0);
  const [done, setDone] = useState(false);

  const deck = useMemo(() => {
    void round;
    return shuffle(EXERCISES);
  }, [round]);

  const ex = deck[index];
  const isLast = index + 1 === deck.length;

  function choose(i: number) {
    if (selected !== null) return;
    setSelected(i);
    setAnswered((a) => a + 1);
    if (i === ex.answer) setCorrect((c) => c + 1);
  }

  function next() {
    if (isLast) {
      setDone(true);
      return;
    }
    setSelected(null);
    setIndex((i) => i + 1);
  }

  function restart() {
    setRound((n) => n + 1);
    setIndex(0);
    setSelected(null);
    setCorrect(0);
    setAnswered(0);
    setDone(false);
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <h1 className="text-2xl font-bold">Esercizi di grammatica</h1>
        <div className="text-sm text-slate-500">
          Punteggio: {correct} / {answered}
        </div>
      </div>

      {done ? (
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 text-center space-y-4">
          <h2 className="text-xl font-semibold">Completato! 🎉</h2>
          <p className="text-slate-600 dark:text-slate-400">
            Hai risposto correttamente a {correct} su {deck.length}.
          </p>
          <button
            onClick={restart}
            className="rounded-md bg-brand-600 text-white px-4 py-2 hover:bg-brand-700"
          >
            Ricomincia
          </button>
        </div>
      ) : (
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
          <div className="text-sm text-slate-500">
            Domanda {index + 1} di {deck.length}
          </div>
          <div className="text-xl font-medium">{ex.prompt}</div>

          <div className="grid gap-2 sm:grid-cols-2">
            {ex.options.map((opt, i) => {
              const isSelected = selected === i;
              const isRight = i === ex.answer;
              const showState = selected !== null;
              const base =
                "text-left rounded-md border px-4 py-2 transition";
              let cls = "border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800";
              if (showState && isRight)
                cls = "border-green-500 bg-green-50 dark:bg-green-900/30";
              else if (showState && isSelected && !isRight)
                cls = "border-red-500 bg-red-50 dark:bg-red-900/30";
              return (
                <button
                  key={i}
                  disabled={selected !== null}
                  onClick={() => choose(i)}
                  className={`${base} ${cls}`}
                >
                  {opt}
                </button>
              );
            })}
          </div>

          {selected !== null && (
            <div className="rounded-md bg-slate-100 dark:bg-slate-800 p-3 text-sm">
              <strong>
                {selected === ex.answer ? "Corretto! " : "Non proprio. "}
              </strong>
              {ex.explanation}
            </div>
          )}

          <div className="flex justify-end">
            <button
              onClick={next}
              disabled={selected === null}
              className="rounded-md bg-brand-600 text-white px-4 py-2 disabled:opacity-50 hover:bg-brand-700"
            >
              {isLast ? "Vedi risultato" : "Prossima →"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

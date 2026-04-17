"use client";

import { useMemo, useState } from "react";
import { FLASHCARDS, type Flashcard } from "@/lib/flashcards";

type Level = keyof typeof FLASHCARDS;

const LEVELS: { value: Level; label: string }[] = [
  { value: "beginner", label: "Principiante" },
  { value: "intermediate", label: "Intermedio" },
  { value: "advanced", label: "Avanzato" },
];

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export default function FlashcardsPage() {
  const [level, setLevel] = useState<Level>("beginner");
  const [order, setOrder] = useState(0);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const deck: Flashcard[] = useMemo(() => {
    void order;
    return shuffle(FLASHCARDS[level]);
  }, [level, order]);

  const card = deck[index];

  function next() {
    setFlipped(false);
    setIndex((i) => (i + 1) % deck.length);
  }

  function prev() {
    setFlipped(false);
    setIndex((i) => (i - 1 + deck.length) % deck.length);
  }

  function reshuffle() {
    setOrder((n) => n + 1);
    setIndex(0);
    setFlipped(false);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-3 justify-between">
        <h1 className="text-2xl font-bold">Flashcards</h1>
        <label className="text-sm flex items-center gap-2">
          Livello:
          <select
            value={level}
            onChange={(e) => {
              setLevel(e.target.value as Level);
              setIndex(0);
              setFlipped(false);
            }}
            className="rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2 py-1"
          >
            {LEVELS.map((l) => (
              <option key={l.value} value={l.value}>
                {l.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="text-sm text-slate-500">
        Carta {index + 1} di {deck.length}
      </div>

      <button
        onClick={() => setFlipped((f) => !f)}
        className="w-full aspect-[16/9] rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:shadow-lg transition flex items-center justify-center text-center px-6"
      >
        {!flipped ? (
          <div className="space-y-2">
            <div className="text-4xl font-bold">{card.en}</div>
            <div className="text-sm text-slate-500">tocca per rivelare</div>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="text-3xl font-semibold text-brand-600">{card.it}</div>
            <div className="text-base italic text-slate-600 dark:text-slate-300">
              &ldquo;{card.example}&rdquo;
            </div>
          </div>
        )}
      </button>

      <div className="flex items-center gap-2 justify-between">
        <button
          onClick={prev}
          className="rounded-md border border-slate-300 dark:border-slate-700 px-4 py-2 hover:bg-slate-100 dark:hover:bg-slate-800"
        >
          ← Precedente
        </button>
        <button
          onClick={reshuffle}
          className="rounded-md border border-slate-300 dark:border-slate-700 px-4 py-2 hover:bg-slate-100 dark:hover:bg-slate-800"
        >
          Rimescola
        </button>
        <button
          onClick={next}
          className="rounded-md bg-brand-600 text-white px-4 py-2 hover:bg-brand-700"
        >
          Successiva →
        </button>
      </div>
    </div>
  );
}

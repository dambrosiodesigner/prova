import Link from "next/link";

const cards = [
  {
    href: "/chat",
    title: "Conversazione",
    desc: "Parla con un tutor AI che ti corregge e ti sfida in inglese.",
    badge: "Richiede API key",
  },
  {
    href: "/flashcards",
    title: "Flashcards",
    desc: "Impara nuovi vocaboli con flashcard per livello.",
    badge: "Offline",
  },
  {
    href: "/exercises",
    title: "Esercizi di grammatica",
    desc: "Quiz a scelta multipla con spiegazioni immediate.",
    badge: "Offline",
  },
];

export default function HomePage() {
  return (
    <div className="space-y-8">
      <section className="text-center space-y-3 py-6">
        <h1 className="text-4xl font-bold tracking-tight">Il tuo insegnante di inglese</h1>
        <p className="text-slate-600 dark:text-slate-400">
          Conversa, allena il vocabolario e la grammatica. Parte offline, diventa conversazionale con la tua API key.
        </p>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((c) => (
          <Link
            key={c.href}
            href={c.href}
            className="group rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 hover:border-brand-500 hover:shadow-md transition"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-semibold text-lg group-hover:text-brand-600">{c.title}</h2>
              <span className="text-xs rounded-full bg-slate-100 dark:bg-slate-800 px-2 py-0.5 text-slate-600 dark:text-slate-400">
                {c.badge}
              </span>
            </div>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{c.desc}</p>
          </Link>
        ))}
      </section>
    </div>
  );
}

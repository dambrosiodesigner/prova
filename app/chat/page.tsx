"use client";

import { useEffect, useRef, useState } from "react";

type Message = { role: "user" | "assistant"; content: string };

const LEVELS = [
  { value: "beginner", label: "Principiante (A1–A2)" },
  { value: "intermediate", label: "Intermedio (B1–B2)" },
  { value: "advanced", label: "Avanzato (C1–C2)" },
];

const STARTERS: Record<string, string> = {
  beginner:
    "**Reply**\nHi! I'm your English teacher. Let's start simple — what's your name and where are you from? 😊",
  intermediate:
    "**Reply**\nHey there! Ready for a quick chat? Tell me about something interesting that happened to you this week.",
  advanced:
    "**Reply**\nHello! Let's dive right in — if you had to describe your ideal weekend in three sentences, what would you say?",
};

export default function ChatPage() {
  const [level, setLevel] = useState("intermediate");
  const [apiEnabled, setApiEnabled] = useState<boolean | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetch("/api/chat")
      .then((r) => r.json())
      .then((d) => setApiEnabled(Boolean(d.enabled)))
      .catch(() => setApiEnabled(false));
  }, []);

  useEffect(() => {
    setMessages([{ role: "assistant", content: STARTERS[level] }]);
  }, [level]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, loading]);

  async function send() {
    const text = input.trim();
    if (!text || loading) return;
    const next: Message[] = [...messages, { role: "user", content: text }];
    setMessages(next);
    setInput("");

    if (!apiEnabled) {
      setMessages([
        ...next,
        {
          role: "assistant",
          content:
            "**Demo mode**\nLa chat conversazionale richiede una API key di Anthropic. Aggiungi `ANTHROPIC_API_KEY` in `.env.local` e riavvia. Nel frattempo puoi allenarti con **Flashcards** ed **Esercizi**.",
        },
      ]);
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          level,
          messages: next.filter((m) => !m.content.startsWith("**Demo")),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setMessages([
          ...next,
          {
            role: "assistant",
            content: `**Errore**\n${data.error ?? "unknown"}${data.detail ? `: ${data.detail}` : ""}`,
          },
        ]);
      } else {
        setMessages([...next, { role: "assistant", content: data.reply }]);
      }
    } catch (err) {
      setMessages([
        ...next,
        { role: "assistant", content: `**Errore di rete**\n${(err as Error).message}` },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3 justify-between">
        <h1 className="text-2xl font-bold">Conversazione</h1>
        <label className="text-sm flex items-center gap-2">
          Livello:
          <select
            value={level}
            onChange={(e) => setLevel(e.target.value)}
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

      {apiEnabled === false && (
        <div className="rounded-md border border-amber-300 bg-amber-50 dark:bg-amber-900/20 dark:border-amber-700 text-amber-900 dark:text-amber-200 text-sm p-3">
          Modalità demo: la chat AI non è attiva. Aggiungi <code>ANTHROPIC_API_KEY</code> in <code>.env.local</code> per abilitarla.
        </div>
      )}

      <div
        ref={scrollRef}
        className="h-[60vh] overflow-y-auto rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-3"
      >
        {messages.map((m, i) => (
          <div
            key={i}
            className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[80%] rounded-2xl px-4 py-2 whitespace-pre-wrap text-sm ${
                m.role === "user"
                  ? "bg-brand-600 text-white"
                  : "bg-slate-100 dark:bg-slate-800"
              }`}
            >
              {m.content}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="rounded-2xl bg-slate-100 dark:bg-slate-800 px-4 py-2 text-sm text-slate-500">
              …thinking
            </div>
          </div>
        )}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          send();
        }}
        className="flex gap-2"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type in English…"
          className="flex-1 rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2"
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          className="rounded-md bg-brand-600 text-white px-4 py-2 font-medium disabled:opacity-50 hover:bg-brand-700"
        >
          Send
        </button>
      </form>
    </div>
  );
}

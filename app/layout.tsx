import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "English Teacher",
  description: "Il tuo insegnante di inglese personale",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="it">
      <body>
        <header className="border-b border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-slate-900/70 backdrop-blur sticky top-0 z-10">
          <nav className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
            <Link href="/" className="font-semibold text-lg">
              English Teacher
            </Link>
            <div className="flex gap-4 text-sm">
              <Link href="/chat" className="hover:text-brand-600">Chat</Link>
              <Link href="/flashcards" className="hover:text-brand-600">Flashcards</Link>
              <Link href="/exercises" className="hover:text-brand-600">Esercizi</Link>
            </div>
          </nav>
        </header>
        <main className="max-w-5xl mx-auto px-4 py-8">{children}</main>
      </body>
    </html>
  );
}

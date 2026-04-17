export type Flashcard = {
  en: string;
  it: string;
  example: string;
};

export const FLASHCARDS: Record<"beginner" | "intermediate" | "advanced", Flashcard[]> = {
  beginner: [
    { en: "house", it: "casa", example: "My house is small but cozy." },
    { en: "friend", it: "amico/a", example: "She is my best friend." },
    { en: "water", it: "acqua", example: "Can I have a glass of water?" },
    { en: "apple", it: "mela", example: "I eat an apple every day." },
    { en: "school", it: "scuola", example: "The school starts at 8 a.m." },
    { en: "book", it: "libro", example: "This book is very interesting." },
    { en: "morning", it: "mattina", example: "I drink coffee in the morning." },
    { en: "happy", it: "felice", example: "I'm happy to see you." },
    { en: "tired", it: "stanco", example: "I'm tired after work." },
    { en: "buy", it: "comprare", example: "I want to buy a new phone." },
  ],
  intermediate: [
    { en: "commute", it: "pendolare / tragitto casa-lavoro", example: "My commute takes 45 minutes." },
    { en: "deadline", it: "scadenza", example: "We need to meet the deadline by Friday." },
    { en: "struggle", it: "faticare / difficoltà", example: "I struggle to wake up early." },
    { en: "gather", it: "radunare / riunirsi", example: "Let's gather in the meeting room." },
    { en: "improve", it: "migliorare", example: "I want to improve my English." },
    { en: "neighborhood", it: "quartiere", example: "I live in a quiet neighborhood." },
    { en: "afford", it: "permettersi", example: "I can't afford a new car right now." },
    { en: "borrow", it: "prendere in prestito", example: "Can I borrow your pen?" },
    { en: "rely on", it: "fare affidamento su", example: "You can rely on her." },
    { en: "point out", it: "far notare", example: "She pointed out a mistake in my essay." },
  ],
  advanced: [
    { en: "leverage", it: "sfruttare (strategicamente)", example: "We can leverage our experience to win the deal." },
    { en: "cumbersome", it: "ingombrante / macchinoso", example: "The process is cumbersome and slow." },
    { en: "nuance", it: "sfumatura", example: "There's a nuance you might be missing." },
    { en: "undermine", it: "minare / indebolire", example: "Constant criticism can undermine confidence." },
    { en: "serendipity", it: "fortunata coincidenza", example: "Our meeting was pure serendipity." },
    { en: "scrutinize", it: "esaminare attentamente", example: "Auditors scrutinize every transaction." },
    { en: "mitigate", it: "attenuare / mitigare", example: "We took steps to mitigate the risk." },
    { en: "trade-off", it: "compromesso", example: "There's always a trade-off between speed and quality." },
    { en: "compelling", it: "convincente / avvincente", example: "She made a compelling argument." },
    { en: "overhaul", it: "revisione / rinnovo", example: "The system needs a complete overhaul." },
  ],
};

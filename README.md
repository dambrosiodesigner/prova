# English Teacher

Il tuo insegnante di inglese personale: chat conversazionale con AI, flashcards di vocabolario ed esercizi di grammatica.

## Avvio rapido in locale

Requisiti: **Node.js 18.17+** o superiore.

```bash
# 1. Installa le dipendenze
npm install

# 2. Avvia in sviluppo
npm run dev
```

Apri [http://localhost:3000](http://localhost:3000).

L'app funziona **subito** in modalità demo: flashcards ed esercizi sono completamente offline.

## Abilitare la chat conversazionale (opzionale)

La sezione **Chat** richiede una API key di Anthropic. Questa è **diversa** dall'abbonamento a claude.ai: è una chiave che ottieni separatamente per far chiamare l'API al tuo applicativo.

1. Crea un account su [console.anthropic.com](https://console.anthropic.com) e genera una API key.
2. Copia il file di esempio:
   ```bash
   cp .env.local.example .env.local
   ```
3. Apri `.env.local` e incolla la tua chiave:
   ```
   ANTHROPIC_API_KEY=sk-ant-...
   ```
4. Riavvia `npm run dev`.

La chiave resta locale, non viene committata (è già in `.gitignore`).

## Struttura

```
app/
  page.tsx              # Home
  chat/page.tsx         # Chat AI (richiede API key)
  flashcards/page.tsx   # Flashcards vocabolario
  exercises/page.tsx    # Quiz di grammatica
  api/chat/route.ts     # Endpoint che chiama Claude
lib/
  flashcards.ts         # Dati vocabolario per livello
  exercises.ts          # Domande grammaticali
```

## Script disponibili

- `npm run dev` — avvia in sviluppo con hot reload
- `npm run build` — build di produzione
- `npm run start` — avvia la build di produzione

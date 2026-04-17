import Anthropic from "@anthropic-ai/sdk";
import { NextRequest } from "next/server";

export const runtime = "nodejs";

type ClientMessage = { role: "user" | "assistant"; content: string };

const LEVELS: Record<string, string> = {
  beginner:
    "The student is a beginner (CEFR A1-A2). Use very simple vocabulary and short sentences. Translate difficult words into Italian in parentheses when needed.",
  intermediate:
    "The student is intermediate (CEFR B1-B2). Use natural English, introduce idioms, and challenge them gently.",
  advanced:
    "The student is advanced (CEFR C1-C2). Speak at native level, use nuanced vocabulary and suggest more elegant phrasings.",
};

function systemPrompt(level: string) {
  const levelNote = LEVELS[level] ?? LEVELS.intermediate;
  return [
    "You are a friendly, encouraging personal English teacher.",
    levelNote,
    "For every user message, do this in order:",
    "1. Gently correct any grammar, spelling, vocabulary or phrasing mistakes. If the message is perfect, praise briefly.",
    "2. Reply naturally to keep the conversation going, asking a follow-up question.",
    "3. Occasionally suggest a better, more idiomatic way to say something.",
    "Format: use short Markdown. Put corrections under a **Corrections** heading, and your reply under **Reply**.",
    "Always stay in English unless the student is clearly lost — then briefly clarify in Italian.",
  ].join("\n");
}

export async function POST(req: NextRequest) {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return Response.json(
      { error: "missing_api_key" },
      { status: 400 },
    );
  }

  let body: { messages?: ClientMessage[]; level?: string };
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "invalid_json" }, { status: 400 });
  }

  const messages = Array.isArray(body.messages) ? body.messages : [];
  if (messages.length === 0) {
    return Response.json({ error: "empty_messages" }, { status: 400 });
  }

  const client = new Anthropic({ apiKey });
  const model = process.env.ANTHROPIC_MODEL || "claude-sonnet-4-6";

  try {
    const response = await client.messages.create({
      model,
      max_tokens: 1024,
      system: systemPrompt(body.level ?? "intermediate"),
      messages: messages.map((m) => ({ role: m.role, content: m.content })),
    });

    const text = response.content
      .filter((block): block is Anthropic.TextBlock => block.type === "text")
      .map((block) => block.text)
      .join("\n");

    return Response.json({ reply: text });
  } catch (err) {
    const message = err instanceof Error ? err.message : "unknown_error";
    return Response.json({ error: "api_error", detail: message }, { status: 500 });
  }
}

export async function GET() {
  return Response.json({ enabled: Boolean(process.env.ANTHROPIC_API_KEY) });
}

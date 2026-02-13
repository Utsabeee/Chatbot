import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";
import { getSystemPrompt } from "@/lib/prompts";

const OPENROUTER_MODEL = process.env.OPENROUTER_MODEL ?? "openai/gpt-4o-mini";

// CORS headers for cross-domain embedding
const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

export async function OPTIONS() {
  return NextResponse.json({}, { headers: corsHeaders });
}

export async function POST(req: NextRequest) {
  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "OPENROUTER_API_KEY is not set. Add it to .env.local." },
      { status: 500, headers: corsHeaders }
    );
  }

  let body: { messages?: unknown };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid request body. Expected JSON with a messages array." },
      { status: 400, headers: corsHeaders }
    );
  }

  const { messages } = body as {
    messages?: { role: string; content: string }[];
  };

  if (!Array.isArray(messages) || messages.length === 0) {
    return NextResponse.json(
      { error: "messages array is required and must not be empty." },
      { status: 400, headers: corsHeaders }
    );
  }

  const validRoles = ["user", "assistant", "system"];
  const sanitized = messages
    .filter((m) => m && typeof m.content === "string" && m.content.trim().length > 0)
    .map((m) => ({
      role: validRoles.includes(m.role) ? m.role : "user",
      content: String(m.content).trim().slice(0, 16000),
    }));

  if (sanitized.length === 0) {
    return NextResponse.json(
      { error: "At least one message with non-empty content is required." },
      { status: 400, headers: corsHeaders }
    );
  }

  try {
    const openrouter = new OpenAI({
      apiKey,
      baseURL: "https://openrouter.ai/api/v1",
    });
    const systemPrompt = getSystemPrompt();
    const completion = await openrouter.chat.completions.create({
      model: OPENROUTER_MODEL,
      messages: [
        { role: "system", content: systemPrompt },
        ...sanitized.map((m) => ({
          role: m.role as "user" | "assistant" | "system",
          content: m.content,
        })),
      ],
      max_tokens: 512,
    });

    const reply =
      completion.choices[0]?.message?.content?.trim() ??
      "I couldn't generate a response. Please try again.";
    return NextResponse.json({ message: reply }, { headers: corsHeaders });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Chat request failed. Please try again.";
    return NextResponse.json({ error: message }, { status: 500, headers: corsHeaders });
  }
}

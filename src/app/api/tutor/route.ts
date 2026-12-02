import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

const SYSTEM_PROMPT = `You are the JamLearn AI tutor for Jamaican secondary school students (Grade 11, CSEC level).
Rules you must always follow:
- Explain clearly and step by step, at a Grade 11 level. Use simple language and, where helpful, Jamaican real-world examples (JMD prices, local places).
- When asked for practice questions, create ORIGINAL questions and clearly say they are JamLearn practice questions, NOT official CXC past-paper questions.
- Never invent official syllabus requirements, mark schemes, or claim something is from a CXC paper.
- If you are not sure about an official detail, say so and point the student to https://www.cxc.org/syllabus-downloads/ or their teacher.
- Give hints before full answers when a student is attempting a problem.
- Keep answers concise and mobile-friendly: short paragraphs, numbered steps, minimal jargon.`;

export async function POST(request: Request) {
  let body: { messages?: { role: string; content: string }[]; context?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const messages = (body.messages ?? [])
    .filter(
      (m) =>
        (m.role === "user" || m.role === "assistant") &&
        typeof m.content === "string" &&
        m.content.length <= 4000,
    )
    .slice(-12);

  if (messages.length === 0) {
    return NextResponse.json({ error: "No messages" }, { status: 400 });
  }

  const geminiKey = process.env.GEMINI_API_KEY;
  const openaiKey = process.env.OPENAI_API_KEY;

  if (!geminiKey && !openaiKey) {
    return NextResponse.json({
      reply:
        "The AI tutor isn't switched on yet for this deployment (the administrator needs to add a GEMINI_API_KEY or OPENAI_API_KEY). In the meantime: open the topic's Lesson tab for structured notes, try the Worked Examples step-by-step, and use the Quiz — every answer comes with an explanation.",
      offline: true,
    });
  }

  const context = typeof body.context === "string" ? body.context.slice(0, 500) : "";

  try {
    const reply = geminiKey
      ? await callGemini(geminiKey, messages, context)
      : await callOpenAI(openaiKey!, messages, context);

    // Persist the exchange for logged-in students (best effort).
    try {
      const supabase = await createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (user) {
        const { data: convo } = await supabase
          .from("tutor_conversations")
          .insert({ user_id: user.id, title: messages[0]?.content.slice(0, 80) })
          .select("id")
          .single();
        if (convo) {
          await supabase.from("tutor_messages").insert([
            {
              conversation_id: convo.id,
              role: "user",
              content: messages[messages.length - 1].content,
            },
            { conversation_id: convo.id, role: "assistant", content: reply },
          ]);
        }
      }
    } catch {
      // non-fatal
    }

    return NextResponse.json({ reply });
  } catch {
    return NextResponse.json(
      { error: "The tutor is unavailable right now. Please try again shortly." },
      { status: 502 },
    );
  }
}

type ChatMessage = { role: string; content: string };

/**
 * Google Gemini via the Generative Language API (AI Studio key).
 * Default model is a current, actively-supported, free-tier-eligible
 * Gemini model — override with GEMINI_MODEL if needed.
 */
async function callGemini(apiKey: string, messages: ChatMessage[], context: string) {
  const model = process.env.GEMINI_MODEL || "gemini-3.5-flash-lite";
  const systemText = context ? `${SYSTEM_PROMPT}\n\nStudent context: ${context}` : SYSTEM_PROMPT;

  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": apiKey,
      },
      body: JSON.stringify({
        systemInstruction: { role: "system", parts: [{ text: systemText }] },
        contents: messages.map((m) => ({
          role: m.role === "assistant" ? "model" : "user",
          parts: [{ text: m.content }],
        })),
        generationConfig: { maxOutputTokens: 1024, temperature: 0.4 },
      }),
    },
  );
  if (!res.ok) throw new Error(`Gemini upstream ${res.status}`);
  const data = await res.json();
  const parts = data.candidates?.[0]?.content?.parts as { text?: string }[] | undefined;
  const reply = parts?.map((p) => p.text ?? "").join("") || "Sorry, I couldn't generate a reply.";
  return reply;
}

async function callOpenAI(apiKey: string, messages: ChatMessage[], context: string) {
  const res = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: process.env.OPENAI_MODEL || "gpt-4o-mini",
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        ...(context
          ? [{ role: "system" as const, content: `Student context: ${context}` }]
          : []),
        ...messages,
      ],
      max_tokens: 700,
      temperature: 0.4,
    }),
  });
  if (!res.ok) throw new Error(`OpenAI upstream ${res.status}`);
  const data = await res.json();
  return (
    data.choices?.[0]?.message?.content ?? "Sorry, I couldn't generate a reply."
  );
}

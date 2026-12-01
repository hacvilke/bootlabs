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

  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return NextResponse.json({
      reply:
        "The AI tutor isn't switched on yet for this deployment (the administrator needs to add an OPENAI_API_KEY). In the meantime: open the topic's Lesson tab for structured notes, try the Worked Examples step-by-step, and use the Quiz — every answer comes with an explanation.",
      offline: true,
    });
  }

  const context = typeof body.context === "string" ? body.context.slice(0, 500) : "";

  try {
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
    if (!res.ok) throw new Error(`Upstream ${res.status}`);
    const data = await res.json();
    const reply: string =
      data.choices?.[0]?.message?.content ?? "Sorry, I couldn't generate a reply.";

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

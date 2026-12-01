import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function POST(request: Request) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ saved: false, reason: "unauthenticated" }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const b = body as {
    quiz_id?: string;
    score?: number;
    max_score?: number;
    duration_seconds?: number;
    answers?: unknown[];
  };

  if (
    typeof b.quiz_id !== "string" ||
    typeof b.score !== "number" ||
    typeof b.max_score !== "number" ||
    b.score < 0 ||
    b.max_score < 1 ||
    b.score > b.max_score
  ) {
    return NextResponse.json({ error: "Invalid attempt payload" }, { status: 400 });
  }

  const { error } = await supabase.from("quiz_attempts").insert({
    user_id: user.id,
    quiz_id: b.quiz_id,
    score: Math.floor(b.score),
    max_score: Math.floor(b.max_score),
    duration_seconds:
      typeof b.duration_seconds === "number"
        ? Math.max(0, Math.floor(b.duration_seconds))
        : null,
    answers: Array.isArray(b.answers) ? b.answers.slice(0, 200) : [],
  });

  if (error) {
    return NextResponse.json({ error: "Could not save attempt" }, { status: 500 });
  }
  return NextResponse.json({ saved: true });
}

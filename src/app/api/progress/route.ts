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
  const b = body as { lesson_id?: string; status?: string };
  if (
    typeof b.lesson_id !== "string" ||
    !["in_progress", "completed"].includes(b.status ?? "")
  ) {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }

  const { error } = await supabase.from("lesson_progress").upsert({
    user_id: user.id,
    lesson_id: b.lesson_id,
    status: b.status,
    updated_at: new Date().toISOString(),
  });

  if (error) {
    return NextResponse.json({ error: "Could not save progress" }, { status: 500 });
  }
  return NextResponse.json({ saved: true });
}

"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

async function requireAdmin() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("Not authenticated");
  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .single();
  if (profile?.role !== "admin") throw new Error("Not authorised");
  return supabase;
}

export async function createSubject(formData: FormData) {
  const supabase = await requireAdmin();
  const name = String(formData.get("name") ?? "").trim();
  const slug = String(formData.get("slug") ?? "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, "-");
  const description = String(formData.get("description") ?? "").trim();
  const programmeId = String(formData.get("programme_id") ?? "");

  if (!name || !slug) return { error: "Name and slug are required." };

  const { error } = await supabase.from("subjects").insert({
    name,
    slug,
    description: description || null,
    programme_id: programmeId || null,
    is_published: false,
  });
  if (error) return { error: error.message };
  revalidatePath("/admin");
  revalidatePath("/subjects");
  return { ok: true };
}

export async function toggleSubjectPublished(subjectId: string, publish: boolean) {
  const supabase = await requireAdmin();
  const { error } = await supabase
    .from("subjects")
    .update({ is_published: publish })
    .eq("id", subjectId);
  if (error) return { error: error.message };
  revalidatePath("/admin");
  revalidatePath("/subjects");
  revalidatePath("/");
  return { ok: true };
}

export async function reviewLesson(
  lessonId: string,
  decision: "approved" | "rejected",
  notes: string,
) {
  const supabase = await requireAdmin();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { error } = await supabase
    .from("lessons")
    .update({ status: decision === "approved" ? "published" : "draft" })
    .eq("id", lessonId);
  if (error) return { error: error.message };

  await supabase.from("content_reviews").insert({
    content_type: "lesson",
    content_id: lessonId,
    reviewer_id: user?.id,
    decision,
    notes: notes || null,
  });

  revalidatePath("/admin");
  return { ok: true };
}

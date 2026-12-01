import { redirect } from "next/navigation";
import {
  BookOpen,
  FileCheck2,
  Layers,
  ListChecks,
  ShieldCheck,
  Users,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getProfile, createClient } from "@/lib/supabase/server";
import { AdminSubjectForm, PublishToggle, ReviewButtons } from "./ui";

export const metadata = { title: "Admin" };

export default async function AdminPage() {
  const profile = await getProfile();
  if (!profile) redirect("/login?next=/admin");
  if (profile.role !== "admin") redirect("/dashboard");

  const supabase = await createClient();
  const [
    { count: subjectCount },
    { count: topicCount },
    { count: lessonCount },
    { count: quizCount },
    { count: userCount },
    { data: subjects },
    { data: pendingLessons },
    { data: programmes },
  ] = await Promise.all([
    supabase.from("subjects").select("*", { count: "exact", head: true }),
    supabase.from("topics").select("*", { count: "exact", head: true }),
    supabase.from("lessons").select("*", { count: "exact", head: true }),
    supabase.from("quizzes").select("*", { count: "exact", head: true }),
    supabase.from("profiles").select("*", { count: "exact", head: true }),
    supabase.from("subjects").select("*").order("sort_order"),
    supabase
      .from("lessons")
      .select("id, title, status, author, created_at")
      .in("status", ["in_review", "draft"])
      .order("created_at", { ascending: false })
      .limit(20),
    supabase.from("exam_programmes").select("*").order("code"),
  ]);

  const stats = [
    { icon: BookOpen, label: "Subjects", value: subjectCount ?? 0 },
    { icon: Layers, label: "Topics", value: topicCount ?? 0 },
    { icon: FileCheck2, label: "Lessons", value: lessonCount ?? 0 },
    { icon: ListChecks, label: "Quizzes", value: quizCount ?? 0 },
    { icon: Users, label: "Users", value: userCount ?? 0 },
  ];

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-8">
      <h1 className="flex items-center gap-2 text-2xl font-semibold tracking-tight">
        <ShieldCheck className="size-6 text-primary" /> Admin dashboard
      </h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Manage subjects, review content and track completion.
      </p>

      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-5">
        {stats.map((s) => (
          <Card key={s.label}>
            <CardContent className="py-4">
              <s.icon className="size-4 text-primary" />
              <p className="mt-2 text-xl font-semibold leading-none">{s.value}</p>
              <p className="mt-1 text-xs text-muted-foreground">{s.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
        {/* Subjects management */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Subjects</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <ul className="space-y-2">
              {(subjects ?? []).map((s) => (
                <li
                  key={s.id}
                  className="flex items-center justify-between gap-2 rounded-lg border p-3"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium">{s.name}</p>
                    <p className="text-xs text-muted-foreground">/{s.slug}</p>
                  </div>
                  <PublishToggle subjectId={s.id} published={s.is_published} />
                </li>
              ))}
            </ul>
            <AdminSubjectForm programmes={programmes ?? []} />
          </CardContent>
        </Card>

        {/* Content review queue */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Content review queue</CardTitle>
            <p className="text-xs text-muted-foreground">
              AI-generated or imported content never publishes without approval
              here.
            </p>
          </CardHeader>
          <CardContent>
            {(pendingLessons ?? []).length === 0 ? (
              <p className="py-6 text-center text-sm text-muted-foreground">
                Nothing waiting for review.
              </p>
            ) : (
              <ul className="space-y-2">
                {pendingLessons!.map((l) => (
                  <li key={l.id} className="rounded-lg border p-3">
                    <div className="flex items-center justify-between gap-2">
                      <p className="min-w-0 truncate text-sm font-medium">
                        {l.title}
                      </p>
                      <Badge variant="secondary">{l.status}</Badge>
                    </div>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {l.author ?? "Unknown author"}
                    </p>
                    <ReviewButtons lessonId={l.id} />
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

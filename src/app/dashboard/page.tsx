import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowRight, BookOpenCheck, ClipboardCheck, Target } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { getProfile } from "@/lib/supabase/server";
import { getDashboardData } from "@/lib/data";

export const metadata = { title: "Dashboard" };

export default async function DashboardPage() {
  const profile = await getProfile();
  if (!profile) redirect("/login?next=/dashboard");

  const { progress, attempts } = await getDashboardData(profile.id);

  const completed = progress.filter((p) => p.status === "completed");
  const avg =
    attempts.length > 0
      ? Math.round(
          attempts.reduce((s, a) => s + Number(a.percent ?? 0), 0) /
            attempts.length,
        )
      : null;

  // Weakest recent quizzes (below 60%) → revision recommendations.
  const weak = attempts
    .filter((a) => Number(a.percent) < 60)
    .slice(0, 3);

  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-8">
      <h1 className="text-2xl font-semibold tracking-tight">
        {profile.full_name ? `Wha' gwaan, ${profile.full_name.split(" ")[0]}!` : "My dashboard"}
      </h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Pick up where you left off.
      </p>

      {/* Stats */}
      <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <Card>
          <CardContent className="flex items-center gap-3 py-4">
            <span className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <BookOpenCheck className="size-5" />
            </span>
            <div>
              <p className="text-xl font-semibold leading-none">
                {completed.length}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                Lessons completed
              </p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-3 py-4">
            <span className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <ClipboardCheck className="size-5" />
            </span>
            <div>
              <p className="text-xl font-semibold leading-none">
                {attempts.length}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                Quiz attempts
              </p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-3 py-4">
            <span className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Target className="size-5" />
            </span>
            <div>
              <p className="text-xl font-semibold leading-none">
                {avg === null ? "—" : `${avg}%`}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                Average score
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
        {/* Recent results */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Recent quiz results</CardTitle>
          </CardHeader>
          <CardContent>
            {attempts.length === 0 ? (
              <div className="py-6 text-center text-sm text-muted-foreground">
                No quiz attempts yet.
                <div className="mt-3">
                  <Button asChild size="sm" variant="outline">
                    <Link href="/subjects">
                      Find a quiz <ArrowRight className="size-4" />
                    </Link>
                  </Button>
                </div>
              </div>
            ) : (
              <ul className="space-y-3">
                {attempts.slice(0, 6).map((a) => (
                  <li key={a.id}>
                    <div className="mb-1 flex items-center justify-between gap-2 text-sm">
                      <span className="min-w-0 truncate">
                        {a.quiz?.title ?? "Quiz"}
                      </span>
                      <span className="shrink-0 font-medium">
                        {Math.round(Number(a.percent))}%
                      </span>
                    </div>
                    <Progress value={Number(a.percent)} className="h-1.5" />
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>

        {/* Revision recommendations */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Revise these next</CardTitle>
          </CardHeader>
          <CardContent>
            {weak.length === 0 ? (
              <p className="py-6 text-center text-sm text-muted-foreground">
                {attempts.length === 0
                  ? "Complete a few quizzes and we'll point out the topics worth another look."
                  : "No weak topics right now — keep it up!"}
              </p>
            ) : (
              <ul className="space-y-2">
                {weak.map((a) => (
                  <li
                    key={a.id}
                    className="flex items-center justify-between gap-2 rounded-lg border p-3"
                  >
                    <div>
                      <p className="text-sm font-medium">{a.quiz?.title}</p>
                      <p className="text-xs text-muted-foreground">
                        Last score: {Math.round(Number(a.percent))}%
                      </p>
                    </div>
                    <Badge variant="destructive">Revise</Badge>
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Learning history */}
      <Card className="mt-4">
        <CardHeader>
          <CardTitle className="text-base">Learning history</CardTitle>
        </CardHeader>
        <CardContent>
          {progress.length === 0 ? (
            <p className="py-4 text-center text-sm text-muted-foreground">
              Lessons you complete will appear here.
            </p>
          ) : (
            <ul className="divide-y">
              {progress.slice(0, 10).map((p) => (
                <li
                  key={`${p.user_id}-${p.lesson_id}`}
                  className="flex items-center justify-between gap-2 py-2.5 text-sm"
                >
                  <span className="min-w-0 truncate">{p.lesson?.title}</span>
                  <Badge variant={p.status === "completed" ? "default" : "secondary"}>
                    {p.status === "completed" ? "Completed" : "In progress"}
                  </Badge>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

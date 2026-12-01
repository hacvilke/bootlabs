import type { Metadata } from "next";
import { SubjectCard } from "@/components/subjects/subject-card";
import { getSubjects } from "@/lib/data";
import { Card, CardContent } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Subjects",
  description:
    "Browse Grade 11 subjects: English A, Mathematics, Physics, History, Customer Service, Principles of Accounts and EDPM.",
};


export default async function SubjectsPage() {
  let subjects: Awaited<ReturnType<typeof getSubjects>> = [];
  let failed = false;
  try {
    subjects = await getSubjects();
  } catch {
    failed = true;
  }

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8">
      <h1 className="text-2xl font-semibold tracking-tight">Subjects</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Grade 11 · browse freely, no account needed. Create a free account to
        save progress.
      </p>

      {failed ? (
        <Card className="mt-6">
          <CardContent className="py-10 text-center text-sm text-muted-foreground">
            Could not load the catalogue. Please try again in a moment.
          </CardContent>
        </Card>
      ) : subjects.length === 0 ? (
        <Card className="mt-6">
          <CardContent className="py-10 text-center text-sm text-muted-foreground">
            No subjects published yet.
          </CardContent>
        </Card>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {subjects.map((s) => (
            <SubjectCard key={s.id} subject={s} />
          ))}
        </div>
      )}
    </div>
  );
}

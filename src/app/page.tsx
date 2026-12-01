import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  BookOpen,
  Brain,
  ClipboardCheck,
  Layers,
  LineChart,
  Smartphone,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { SubjectCard } from "@/components/subjects/subject-card";
import { getSubjects } from "@/lib/data";


const features = [
  {
    icon: BookOpen,
    title: "Syllabus-aligned lessons",
    body: "Structured notes with objectives, key terms and Jamaican examples, organised by the official syllabus sections.",
  },
  {
    icon: Layers,
    title: "Worked examples",
    body: "Step-by-step solutions at different difficulty levels, with the common mistakes to avoid.",
  },
  {
    icon: ClipboardCheck,
    title: "Quizzes & tests",
    body: "Instant marking with an explanation for every answer — practice until it sticks.",
  },
  {
    icon: Brain,
    title: "Flashcards",
    body: "Definitions, formulas and facts in revision mode with spaced repetition.",
  },
  {
    icon: LineChart,
    title: "Progress tracking",
    body: "See completed lessons, quiz scores and the topics that need another look.",
  },
  {
    icon: Smartphone,
    title: "Built for your phone",
    body: "Fast, light pages that work well on any Android phone. Install it like an app.",
  },
];

export default async function HomePage() {
  let subjects: Awaited<ReturnType<typeof getSubjects>> = [];
  try {
    subjects = await getSubjects();
  } catch {
    // DB unreachable — render the page without the catalogue.
  }

  return (
    <div>
      {/* Hero */}
      <section className="border-b bg-card">
        <div className="mx-auto w-full max-w-6xl px-4 py-14 md:py-20">
          <Badge variant="secondary" className="mb-4">
            Free during launch — no locked subjects
          </Badge>
          <h1 className="max-w-2xl text-3xl font-semibold tracking-tight md:text-5xl">
            Jamaican education.{" "}
            <span className="text-primary">Built for Jamaican students.</span>
          </h1>
          <p className="mt-4 max-w-xl text-[15px] leading-7 text-muted-foreground md:text-base">
            Lessons, worked examples, quizzes, flashcards and exam preparation
            for Grade 11 — aligned to CSEC and City &amp; Guilds programmes.
            Browse everything without an account; sign up free to save your
            progress.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link href="/subjects">
                Browse subjects <ArrowRight className="size-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/signup">Create free account</Link>
            </Button>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <BadgeCheck className="size-4 text-primary" /> 7 Grade 11 subjects at launch
            </span>
            <span className="flex items-center gap-1.5">
              <BadgeCheck className="size-4 text-primary" /> CSEC syllabus coverage
            </span>
            <span className="flex items-center gap-1.5">
              <BadgeCheck className="size-4 text-primary" /> Works on any phone
            </span>
          </div>
        </div>
      </section>

      {/* Subjects */}
      <section className="mx-auto w-full max-w-6xl px-4 py-12">
        <div className="mb-6 flex items-end justify-between">
          <div>
            <h2 className="text-xl font-semibold tracking-tight md:text-2xl">
              Grade 11 subjects
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              More grades and subjects are being added over time.
            </p>
          </div>
          <Button asChild variant="ghost" size="sm" className="hidden sm:inline-flex">
            <Link href="/subjects">
              View all <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>
        {subjects.length === 0 ? (
          <Card>
            <CardContent className="py-10 text-center text-sm text-muted-foreground">
              The subject catalogue is being prepared. Check back shortly.
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {subjects.map((s) => (
              <SubjectCard key={s.id} subject={s} />
            ))}
          </div>
        )}
      </section>

      {/* Features */}
      <section className="border-t bg-card">
        <div className="mx-auto w-full max-w-6xl px-4 py-12">
          <h2 className="text-xl font-semibold tracking-tight md:text-2xl">
            Everything you need to pass — in one place
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => (
              <div key={f.title} className="rounded-xl border bg-background p-4">
                <f.icon className="size-5 text-primary" />
                <h3 className="mt-3 text-sm font-semibold">{f.title}</h3>
                <p className="mt-1 text-sm leading-6 text-muted-foreground">
                  {f.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t">
        <div className="mx-auto w-full max-w-6xl px-4 py-10 text-sm text-muted-foreground">
          <div className="flex flex-col justify-between gap-6 md:flex-row">
            <div className="max-w-sm">
              <p className="font-semibold text-foreground">JamLearn</p>
              <p className="mt-2 leading-6">
                Jamaican education. Built for Jamaican students. Free to access
                during launch — no locked subjects, no paid features.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-8">
              <div className="space-y-2">
                <p className="font-medium text-foreground">Learn</p>
                <Link className="block hover:text-foreground" href="/subjects">
                  Subjects
                </Link>
                <Link className="block hover:text-foreground" href="/tutor">
                  AI tutor
                </Link>
                <Link className="block hover:text-foreground" href="/dashboard">
                  Dashboard
                </Link>
              </div>
              <div className="space-y-2">
                <p className="font-medium text-foreground">Official resources</p>
                <a
                  className="block hover:text-foreground"
                  href="https://www.cxc.org/syllabus-downloads/"
                  target="_blank"
                  rel="noreferrer"
                >
                  CXC syllabuses
                </a>
                <a
                  className="block hover:text-foreground"
                  href="https://moey.gov.jm/"
                  target="_blank"
                  rel="noreferrer"
                >
                  Ministry of Education
                </a>
              </div>
            </div>
          </div>
          <p className="mt-8 border-t pt-6 text-xs">
            JamLearn is an independent study platform. It is not affiliated with
            or endorsed by CXC®. Practice questions are platform-created or
            clearly labelled; official past papers are linked, never copied.
          </p>
        </div>
      </footer>
    </div>
  );
}

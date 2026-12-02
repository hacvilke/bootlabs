"use client";

import * as React from "react";
import dynamic from "next/dynamic";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Markdown } from "@/components/learn/markdown";
import { MarkLessonComplete } from "@/components/learn/mark-complete";
import type { Flashcard, Lesson, Quiz, WorkedExample } from "@/lib/types";

/**
 * Worked examples, the quiz player and the flashcard deck (framer-motion)
 * are only needed once a student taps that tab. Code-splitting them here —
 * combined with mounting them lazily below — keeps the initial page load
 * to just the lesson text, instead of hydrating every tab up front.
 */
const WorkedExampleView = dynamic(
  () => import("@/components/learn/worked-example").then((m) => m.WorkedExampleView),
  { loading: () => <Skeleton className="h-48 rounded-xl" /> },
);
const QuizPlayer = dynamic(
  () => import("@/components/learn/quiz-player").then((m) => m.QuizPlayer),
  { loading: () => <Skeleton className="h-72 rounded-xl" /> },
);
const FlashcardDeck = dynamic(
  () => import("@/components/learn/flashcard-deck").then((m) => m.FlashcardDeck),
  { loading: () => <Skeleton className="h-80 rounded-xl" /> },
);

function EmptyState({ text }: { text: string }) {
  return (
    <Card>
      <CardContent className="py-10 text-center text-sm text-muted-foreground">
        {text}
      </CardContent>
    </Card>
  );
}

export function TopicTabs({
  objectives,
  lesson,
  examples,
  quizzes,
  flashcards,
}: {
  objectives: string[];
  lesson: Lesson | null;
  examples: WorkedExample[];
  quizzes: Quiz[];
  flashcards: Flashcard[];
}) {
  const [tab, setTab] = React.useState("lesson");
  const [visited, setVisited] = React.useState<Set<string>>(() => new Set(["lesson"]));
  const quiz = quizzes[0] ?? null;

  function onValueChange(value: string) {
    setTab(value);
    setVisited((prev) => (prev.has(value) ? prev : new Set(prev).add(value)));
  }

  return (
    <Tabs value={tab} onValueChange={onValueChange} className="mt-5">
      <TabsList className="w-full justify-start overflow-x-auto md:w-auto">
        <TabsTrigger value="lesson">Lesson</TabsTrigger>
        <TabsTrigger value="examples">
          Examples <span className="ml-1 text-xs opacity-70">({examples.length})</span>
        </TabsTrigger>
        <TabsTrigger value="quiz">Quiz</TabsTrigger>
        <TabsTrigger value="flashcards">
          Cards <span className="ml-1 text-xs opacity-70">({flashcards.length})</span>
        </TabsTrigger>
      </TabsList>

      {/* ===== Lesson (default tab — renders immediately, no lazy gate) ===== */}
      <TabsContent value="lesson" className="mt-4 space-y-4">
        {objectives.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Learning objectives</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
                {objectives.map((o, i) => (
                  <li key={i}>{o}</li>
                ))}
              </ul>
            </CardContent>
          </Card>
        )}

        {!lesson ? (
          <EmptyState text="The full lesson for this topic is being written and reviewed. The quiz and flashcards may already be available." />
        ) : (
          <>
            {lesson.intro && <p className="text-[15px] leading-7">{lesson.intro}</p>}
            {(lesson.sections ?? []).map((s) => (
              <section key={s.id}>
                <h2 className="mb-1 text-base font-semibold tracking-tight">{s.heading}</h2>
                <Markdown>{s.body_md}</Markdown>
              </section>
            ))}

            {(lesson.key_terms?.length ?? 0) > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm">Key terms</CardTitle>
                </CardHeader>
                <CardContent>
                  <dl className="space-y-3">
                    {lesson.key_terms.map((kt, i) => (
                      <div key={i}>
                        <dt className="text-sm font-semibold">{kt.term}</dt>
                        <dd className="text-sm text-muted-foreground">{kt.definition}</dd>
                      </div>
                    ))}
                  </dl>
                </CardContent>
              </Card>
            )}

            {lesson.summary && (
              <Card className="border-primary/30 bg-accent/40">
                <CardHeader>
                  <CardTitle className="text-sm">Topic summary</CardTitle>
                </CardHeader>
                <CardContent>
                  <Markdown className="text-sm">{lesson.summary}</Markdown>
                </CardContent>
              </Card>
            )}

            <MarkLessonComplete lessonId={lesson.id} />

            {lesson.source_note && (
              <p className="text-xs text-muted-foreground">
                Source &amp; alignment: {lesson.source_note}
              </p>
            )}
          </>
        )}
      </TabsContent>

      {/* ===== Worked examples — mounted only once visited ===== */}
      <TabsContent value="examples" className="mt-4 space-y-4">
        {visited.has("examples") &&
          (examples.length === 0 ? (
            <EmptyState text="Worked examples for this topic are coming soon." />
          ) : (
            examples.map((ex) => <WorkedExampleView key={ex.id} example={ex} />)
          ))}
      </TabsContent>

      {/* ===== Quiz — mounted only once visited ===== */}
      <TabsContent value="quiz" className="mt-4">
        {visited.has("quiz") &&
          (!quiz || (quiz.questions?.length ?? 0) === 0 ? (
            <EmptyState text="A quiz for this topic is being prepared." />
          ) : (
            <>
              <div className="mb-3 flex items-center gap-2">
                <Badge variant="secondary">{quiz.questions!.length} questions</Badge>
                <Badge variant="outline">Instant marking</Badge>
              </div>
              <QuizPlayer quiz={quiz} />
            </>
          ))}
      </TabsContent>

      {/* ===== Flashcards — mounted only once visited ===== */}
      <TabsContent value="flashcards" className="mt-4">
        {visited.has("flashcards") &&
          (flashcards.length === 0 ? (
            <EmptyState text="Flashcards for this topic are coming soon." />
          ) : (
            <FlashcardDeck cards={flashcards} />
          ))}
      </TabsContent>
    </Tabs>
  );
}

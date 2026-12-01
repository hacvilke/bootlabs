import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Markdown } from "@/components/learn/markdown";
import { QuizPlayer } from "@/components/learn/quiz-player";
import { FlashcardDeck } from "@/components/learn/flashcard-deck";
import { WorkedExampleView } from "@/components/learn/worked-example";
import { MarkLessonComplete } from "@/components/learn/mark-complete";
import { getTopicBundle } from "@/lib/data";


export default async function TopicPage({
  params,
}: PageProps<"/subjects/[slug]/[topicSlug]">) {
  const { slug, topicSlug } = await params;
  const bundle = await getTopicBundle(slug, topicSlug);
  if (!bundle) notFound();
  const { subject, module, topic, lesson, examples, quizzes, flashcards } = bundle;

  const objectives = (topic.objectives ?? []) as string[];
  const quiz = quizzes[0] ?? null;

  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-6">
      <nav className="mb-3 flex flex-wrap items-center gap-1 text-xs text-muted-foreground">
        <Link href="/subjects" className="hover:text-foreground">
          Subjects
        </Link>
        <ChevronRight className="size-3" />
        <Link href={`/subjects/${subject.slug}`} className="hover:text-foreground">
          {subject.short_name || subject.name}
        </Link>
        <ChevronRight className="size-3" />
        <span className="text-foreground">{topic.title}</span>
      </nav>

      <h1 className="text-xl font-semibold tracking-tight md:text-2xl">
        {topic.title}
      </h1>
      {module && (
        <p className="mt-1 text-xs text-muted-foreground">
          {module.code ? `${module.code} · ` : ""}
          {module.title}
        </p>
      )}

      <Tabs defaultValue="lesson" className="mt-5">
        <TabsList className="w-full justify-start overflow-x-auto md:w-auto">
          <TabsTrigger value="lesson">Lesson</TabsTrigger>
          <TabsTrigger value="examples">
            Examples{" "}
            <span className="ml-1 text-xs opacity-70">({examples.length})</span>
          </TabsTrigger>
          <TabsTrigger value="quiz">Quiz</TabsTrigger>
          <TabsTrigger value="flashcards">
            Cards{" "}
            <span className="ml-1 text-xs opacity-70">({flashcards.length})</span>
          </TabsTrigger>
        </TabsList>

        {/* ===== Lesson ===== */}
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
            <Card>
              <CardContent className="py-10 text-center text-sm text-muted-foreground">
                The full lesson for this topic is being written and reviewed.
                The quiz and flashcards may already be available.
              </CardContent>
            </Card>
          ) : (
            <>
              {lesson.intro && (
                <p className="text-[15px] leading-7">{lesson.intro}</p>
              )}
              {(lesson.sections ?? []).map((s) => (
                <section key={s.id}>
                  <h2 className="mb-1 text-base font-semibold tracking-tight">
                    {s.heading}
                  </h2>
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
                          <dd className="text-sm text-muted-foreground">
                            {kt.definition}
                          </dd>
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

        {/* ===== Worked examples ===== */}
        <TabsContent value="examples" className="mt-4 space-y-4">
          {examples.length === 0 ? (
            <Card>
              <CardContent className="py-10 text-center text-sm text-muted-foreground">
                Worked examples for this topic are coming soon.
              </CardContent>
            </Card>
          ) : (
            examples.map((ex) => <WorkedExampleView key={ex.id} example={ex} />)
          )}
        </TabsContent>

        {/* ===== Quiz ===== */}
        <TabsContent value="quiz" className="mt-4">
          {!quiz || (quiz.questions?.length ?? 0) === 0 ? (
            <Card>
              <CardContent className="py-10 text-center text-sm text-muted-foreground">
                A quiz for this topic is being prepared.
              </CardContent>
            </Card>
          ) : (
            <>
              <div className="mb-3 flex items-center gap-2">
                <Badge variant="secondary">
                  {quiz.questions!.length} questions
                </Badge>
                <Badge variant="outline">Instant marking</Badge>
              </div>
              <QuizPlayer quiz={quiz} />
            </>
          )}
        </TabsContent>

        {/* ===== Flashcards ===== */}
        <TabsContent value="flashcards" className="mt-4">
          {flashcards.length === 0 ? (
            <Card>
              <CardContent className="py-10 text-center text-sm text-muted-foreground">
                Flashcards for this topic are coming soon.
              </CardContent>
            </Card>
          ) : (
            <FlashcardDeck cards={flashcards} />
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}

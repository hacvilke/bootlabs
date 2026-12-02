import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { TopicTabs } from "@/components/learn/topic-tabs";
import { getTopicBundle } from "@/lib/data";

export default async function TopicPage({
  params,
}: PageProps<"/subjects/[slug]/[topicSlug]">) {
  const { slug, topicSlug } = await params;
  const bundle = await getTopicBundle(slug, topicSlug);
  if (!bundle) notFound();
  const { subject, module, topic, lesson, examples, quizzes, flashcards } = bundle;

  const objectives = (topic.objectives ?? []) as string[];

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

      <h1 className="text-xl font-semibold tracking-tight md:text-2xl">{topic.title}</h1>
      {module && (
        <p className="mt-1 text-xs text-muted-foreground">
          {module.code ? `${module.code} · ` : ""}
          {module.title}
        </p>
      )}

      <TopicTabs
        objectives={objectives}
        lesson={lesson}
        examples={examples}
        quizzes={quizzes}
        flashcards={flashcards}
      />
    </div>
  );
}

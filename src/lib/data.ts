import { createClient } from "@/lib/supabase/server";
import type {
  Flashcard,
  Lesson,
  Module,
  PastPaperRef,
  LearningResource,
  Quiz,
  Subject,
  Topic,
  WorkedExample,
} from "@/lib/types";

export async function getSubjects(): Promise<Subject[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("subjects")
    .select("*, programme:exam_programmes(*)")
    .eq("is_published", true)
    .order("sort_order");
  if (error) throw error;
  return (data ?? []) as Subject[];
}

export async function getSubjectBySlug(slug: string) {
  const supabase = await createClient();
  const { data: subject } = await supabase
    .from("subjects")
    .select("*, programme:exam_programmes(*)")
    .eq("slug", slug)
    .single();
  if (!subject) return null;

  const [
    { data: modules },
    { data: syllabus },
    { data: resources },
    { data: papers },
    { data: mockExams },
  ] = await Promise.all([
    supabase
      .from("modules")
      .select("*, topics(*)")
      .eq("subject_id", subject.id)
      .order("sort_order"),
    supabase
      .from("syllabus_versions")
      .select("*")
      .eq("subject_id", subject.id)
      .eq("is_current", true),
    supabase
      .from("learning_resources")
      .select("*")
      .eq("subject_id", subject.id)
      .order("created_at"),
    supabase
      .from("past_paper_refs")
      .select("*")
      .eq("subject_id", subject.id)
      .order("year", { ascending: false }),
    // Subject-level mock exams (not tied to a single topic) — distinct from
    // the official past-paper links, clearly labelled as platform-created.
    supabase
      .from("quizzes")
      .select("*, questions(*, answer_options(*))")
      .eq("subject_id", subject.id)
      .is("topic_id", null)
      .eq("kind", "mock_exam")
      .eq("status", "published"),
  ]);

  const sortedModules = (modules ?? []).map((m) => ({
    ...m,
    topics: ((m.topics ?? []) as Topic[])
      .filter((t) => t.is_published)
      .sort((a, b) => a.sort_order - b.sort_order),
  })) as Module[];

  const mockExamList = ((mockExams ?? []) as Quiz[]).map((q) => ({
    ...q,
    questions: (q.questions ?? [])
      .sort((a, b) => a.sort_order - b.sort_order)
      .map((qq) => ({
        ...qq,
        answer_options: (qq.answer_options ?? []).sort((a, b) => a.sort_order - b.sort_order),
      })),
  }));

  return {
    subject: subject as Subject,
    modules: sortedModules,
    syllabus: syllabus?.[0] ?? null,
    resources: (resources ?? []) as LearningResource[],
    pastPapers: (papers ?? []) as PastPaperRef[],
    mockExams: mockExamList,
  };
}

export async function getTopicBundle(subjectSlug: string, topicSlug: string) {
  const supabase = await createClient();

  // One round trip: filter topics by slug while joining through its module
  // to the subject, instead of three sequential lookups (subject → modules
  // → topic). The inner joins also enforce the subject/topic relationship.
  const { data: topicRow } = await supabase
    .from("topics")
    .select(
      "*, module:modules!inner(id, title, code, subject:subjects!inner(id, slug, name, short_name, color, icon))",
    )
    .eq("slug", topicSlug)
    .eq("module.subject.slug", subjectSlug)
    .single();
  if (!topicRow) return null;

  const { module: moduleWithSubject, ...topic } = topicRow as typeof topicRow & {
    module: { id: string; title: string; code: string | null; subject: typeof topicRow };
  };
  const subject = moduleWithSubject.subject;
  const module = {
    id: moduleWithSubject.id,
    title: moduleWithSubject.title,
    code: moduleWithSubject.code,
  };

  const [{ data: lessons }, { data: examples }, { data: quizzes }, { data: flashcards }] =
    await Promise.all([
      supabase
        .from("lessons")
        .select("*, sections:lesson_sections(*)")
        .eq("topic_id", topic.id)
        .eq("status", "published"),
      supabase
        .from("worked_examples")
        .select("*")
        .eq("topic_id", topic.id)
        .eq("status", "published")
        .order("sort_order"),
      supabase
        .from("quizzes")
        .select("*, questions(*, answer_options(*))")
        .eq("topic_id", topic.id)
        .eq("status", "published"),
      supabase
        .from("flashcards")
        .select("*")
        .eq("topic_id", topic.id)
        .order("sort_order"),
    ]);

  const lesson = (lessons?.[0] ?? null) as Lesson | null;
  if (lesson?.sections) {
    lesson.sections.sort((a, b) => a.sort_order - b.sort_order);
  }
  const quizList = ((quizzes ?? []) as Quiz[]).map((q) => ({
    ...q,
    questions: (q.questions ?? [])
      .sort((a, b) => a.sort_order - b.sort_order)
      .map((qq) => ({
        ...qq,
        answer_options: (qq.answer_options ?? []).sort(
          (a, b) => a.sort_order - b.sort_order,
        ),
      })),
  }));

  return {
    subject,
    module,
    topic: topic as Topic,
    lesson,
    examples: (examples ?? []) as WorkedExample[],
    quizzes: quizList,
    flashcards: (flashcards ?? []) as Flashcard[],
  };
}

export async function getDashboardData(userId: string) {
  const supabase = await createClient();
  const [{ data: progress }, { data: attempts }, { data: bookmarks }] =
    await Promise.all([
      supabase
        .from("lesson_progress")
        .select("*, lesson:lessons(id, title, topic_id)")
        .eq("user_id", userId)
        .order("updated_at", { ascending: false }),
      supabase
        .from("quiz_attempts")
        .select("*, quiz:quizzes(title, kind)")
        .eq("user_id", userId)
        .order("created_at", { ascending: false })
        .limit(20),
      supabase
        .from("bookmarks")
        .select("*, topic:topics(id, slug, title, module_id)")
        .eq("user_id", userId),
    ]);
  return {
    progress: progress ?? [],
    attempts: attempts ?? [],
    bookmarks: bookmarks ?? [],
  };
}

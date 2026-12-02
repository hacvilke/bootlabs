export interface Subject {
  id: string;
  slug: string;
  name: string;
  short_name: string | null;
  description: string | null;
  icon: string | null;
  color: string | null;
  is_published: boolean;
  sort_order: number;
  programme?: ExamProgramme | null;
}

export interface ExamProgramme {
  id: string;
  code: string;
  name: string;
  awarding_body: string | null;
  website: string | null;
}

export interface SyllabusVersion {
  id: string;
  subject_id: string;
  version_label: string;
  effective_from: string | null;
  source_url: string | null;
  notes: string | null;
  is_current: boolean;
}

export interface Module {
  id: string;
  subject_id: string;
  code: string | null;
  title: string;
  description: string | null;
  sort_order: number;
  topics?: Topic[];
}

export interface Topic {
  id: string;
  module_id: string;
  slug: string;
  title: string;
  summary: string | null;
  objectives: string[];
  sort_order: number;
  is_published: boolean;
}

export interface KeyTerm {
  term: string;
  definition: string;
}

export interface Lesson {
  id: string;
  topic_id: string;
  title: string;
  intro: string | null;
  summary: string | null;
  key_terms: KeyTerm[];
  status: "draft" | "in_review" | "published" | "archived";
  author: string | null;
  source_note: string | null;
  sections?: LessonSection[];
}

export interface LessonSection {
  id: string;
  lesson_id: string;
  heading: string;
  body_md: string;
  sort_order: number;
}

export interface WorkedExampleStep {
  title: string;
  explanation_md: string;
}

export interface WorkedExample {
  id: string;
  topic_id: string;
  title: string;
  difficulty: "intro" | "core" | "challenge";
  problem_md: string;
  steps: WorkedExampleStep[];
  common_mistakes: string[];
  sort_order: number;
}

export interface AnswerOption {
  id: string;
  question_id: string;
  label_md: string;
  is_correct: boolean;
  feedback_md: string | null;
  sort_order: number;
}

export interface Question {
  id: string;
  quiz_id: string;
  qtype: "mcq" | "true_false" | "short_answer";
  prompt_md: string;
  explanation_md: string | null;
  marks: number;
  origin: "platform" | "ai_generated" | "adapted_specimen";
  sort_order: number;
  answer_options?: AnswerOption[];
}

export interface Quiz {
  id: string;
  topic_id: string | null;
  subject_id: string | null;
  kind: "quiz" | "topic_test" | "module_test" | "mock_exam";
  title: string;
  description: string | null;
  time_limit_seconds: number | null;
  pass_mark: number;
  questions?: Question[];
}

export interface Flashcard {
  id: string;
  topic_id: string;
  front_md: string;
  back_md: string;
  tag: string | null;
  sort_order: number;
}

export interface LearningResource {
  id: string;
  title: string;
  url: string | null;
  resource_type: string;
  source_name: string | null;
  licence_note: string | null;
}

export interface PastPaperRef {
  id: string;
  paper: string;
  year: number | null;
  session: string | null;
  title: string;
  official_url: string | null;
  notes: string | null;
}

export interface Profile {
  id: string;
  full_name: string | null;
  school: string | null;
  parish: string | null;
  grade_label: string | null;
  role: "student" | "teacher" | "admin";
  email?: string;
}

export interface QuizAttempt {
  id: string;
  quiz_id: string;
  score: number;
  max_score: number;
  percent: number;
  created_at: string;
  quiz?: { title: string; kind: string } | null;
}

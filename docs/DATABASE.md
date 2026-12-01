# Database Schema (PostgreSQL / Supabase)

Applied as migration `init_jamlearn_schema`. All tables have Row Level Security.

## Curriculum structure

| Table | Purpose |
|---|---|
| `exam_programmes` | CSEC, CAPE, City & Guilds/CVQ, NSC… |
| `grades` | G10, G11, … (`subject_grades` joins subjects↔grades) |
| `subject_categories` | Languages, Sciences, Business… |
| `subjects` | Catalogue entry; `is_published` gates visibility |
| `syllabus_versions` | Version label, effective year, official URL per subject |
| `modules` | Syllabus sections (e.g. "Section 6 — Algebra") |
| `topics` | Teachable unit; `objectives` (jsonb), slug, publish flag |

## Learning content

| Table | Purpose |
|---|---|
| `lessons` (+`lesson_sections`) | Markdown lesson body in ordered sections; `key_terms` jsonb; `status` workflow draft→in_review→published |
| `worked_examples` | Problem + ordered `steps` jsonb + `common_mistakes`, difficulty tiers |
| `quizzes` | kind: quiz / topic_test / module_test / mock_exam; optional `time_limit_seconds`, `pass_mark` |
| `questions` | mcq / true_false / short_answer; `explanation_md`; `origin` labels platform vs AI content |
| `answer_options` | Options with `is_correct`, per-option `feedback_md` |
| `flashcards` | front/back markdown + tag (definition/formula/fact/qa) |
| `learning_resources` | Linked resources with source + licence notes |
| `past_paper_refs` | References/links to official papers — never the papers themselves |

## Users & activity

| Table | Purpose |
|---|---|
| `profiles` | 1:1 with `auth.users` (trigger-created); `role` student/teacher/admin |
| `lesson_progress` | per-user lesson completion |
| `quiz_attempts` | score, max, generated `percent`, answers jsonb, duration |
| `bookmarks` | saved topics |
| `flashcard_reviews` | spaced-repetition state (ease, due_at, interval) |
| `tutor_conversations` / `tutor_messages` | AI tutor history |
| `content_reviews` | audit log of approve/reject decisions |

## RLS summary

- **Published content**: world-readable (anonymous browsing is a product requirement).
- **Draft/in-review content**: visible to admins only.
- **Student activity rows**: owner-only (`user_id = auth.uid()`).
- **Writes to curriculum/content**: admin-only via `public.is_admin()` (SECURITY DEFINER).

Indexes cover the hot paths: topics by module, sections by lesson, questions by quiz, options by question, attempts by user+date.

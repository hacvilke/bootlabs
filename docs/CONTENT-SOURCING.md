# Content Sourcing & Copyright Policy

## Priority sources

1. Caribbean Examinations Council (CXC) — https://www.cxc.org/
2. CXC syllabus downloads — https://www.cxc.org/syllabus-downloads/
3. CXC subject pages (specimen papers, mark schemes, subject reports where published)
4. Jamaica Ministry of Education — https://moey.gov.jm/
5. NCTVET / HEART (CVQ pathway) — https://www.nctvetjamaica.org/
6. Jamaica Information Service — https://jis.gov.jm/
7. Reputable open educational resources with compatible licences

## Rules (enforced in product and process)

- **Never republish copyrighted material.** Official past papers, mark schemes and textbook content are *linked* (`past_paper_refs.official_url`), never copied into the database.
- **No bypassing restrictions.** No scraping behind paywalls or ignoring robots/terms.
- **Provenance is stored.** Every lesson carries `source_note`; every syllabus alignment is recorded in `syllabus_versions` (version label, effective year, official URL). Resources carry `source_name` and `licence_note`.
- **Original questions are labelled.** `questions.origin` ∈ {`platform`, `ai_generated`, `adapted_specimen`}. Quiz descriptions state: *"Platform-created practice questions in the CSEC style. Not official past-paper questions."*
- **Never label platform content as official CXC material**, and never invent syllabus requirements. Where the syllabus is unclear, content links out to the official document.
- **Review before publish.** Content enters as `draft` or `in_review`. Only an administrator can set `published` (enforced by RLS + the `/admin` review queue, logged in `content_reviews`). This applies doubly to AI-generated drafts.

## Content import workflow (admins)

1. Create/upload the draft (lesson, worked example, quiz, resource) — status `in_review`.
2. Verify against the current syllabus version and reliable references.
3. Record provenance (`source_note`, resource links, licence notes).
4. Approve in `/admin` → status `published` → visible to students; or reject with notes.

## Accuracy

- Worked examples include verification steps (e.g., substitution checks).
- Explanations accompany every quiz answer.
- Subject docs in `docs/subjects/` track the syllabus version used and what remains to be verified.

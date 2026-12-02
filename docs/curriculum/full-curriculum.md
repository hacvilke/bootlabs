# Full Grade 10–11 Curriculum Map (CSEC)

Jamaican Grade 10–11 (Forms 4–5) corresponds to the **CSEC** (Caribbean Secondary Education Certificate) years, examined by the Caribbean Examinations Council (CXC). Students typically sit 6–10 subjects; Mathematics and English A are compulsory. This document lists every CSEC subject CXC currently offers, so JamLearn's subject catalogue can grow toward full coverage rather than being hardcoded to the launch set.

Sources: [CXC subject pages](https://www.cxc.org/examinations/csec/), [CXC 2026 CSEC timetable](https://www.cxc.org/wp-content/uploads/2018/11/Timetable-CSECMay-June2026-FINAL_07February2026.pdf), [earlytocxc.com syllabus library](https://earlytocxc.com/syllabus) (27 CSEC syllabi cross-checked).

Non-CXC programmes also active in Jamaican Grade 10–11 (documented separately, not part of this CSEC map): **Customer Service** and other **City & Guilds / NCTVET CVQ** pathways (see `docs/subjects/customer-service.md`).

## Status key
- ✅ **Live** — seeded in the platform database with a flagship topic (lesson, worked examples, quiz, flashcards).
- 📄 **Documented** — syllabus researched and written up in `docs/subjects/`, with a content build plan; not yet seeded.

## Languages
| Subject | Status | Doc |
|---|---|---|
| English A | ✅ Live | `english-a.md` |
| English B (Literatures in English) | 📄 Documented | `english-b.md` |
| Modern Languages — Spanish | 📄 Documented | `spanish.md` |
| Modern Languages — French | 📄 Documented | `french.md` |

## Mathematics
| Subject | Status | Doc |
|---|---|---|
| Mathematics | ✅ Live | `mathematics.md` |
| Additional Mathematics | 📄 Documented | `additional-mathematics.md` |

## Sciences
| Subject | Status | Doc |
|---|---|---|
| Physics | ✅ Live | `physics.md` |
| Biology | ✅ Live | `biology.md` |
| Chemistry | ✅ Live | `chemistry.md` |
| Integrated Science | 📄 Documented | `integrated-science.md` |
| Human and Social Biology | 📄 Documented | `human-and-social-biology.md` |
| Agricultural Science (Single/Double Award) | 📄 Documented | `agricultural-science.md` |

## Humanities & Social Sciences
| Subject | Status | Doc |
|---|---|---|
| Caribbean History | ✅ Live | `history.md` |
| Geography | 📄 Documented | `geography.md` |
| Social Studies | 📄 Documented | `social-studies.md` |
| Religious Education | 📄 Documented | `religious-education.md` |

## Business Studies
| Subject | Status | Doc |
|---|---|---|
| Principles of Accounts (POA) | ✅ Live | `principles-of-accounts.md` |
| Principles of Business | 📄 Documented | `principles-of-business.md` |
| Economics | 📄 Documented | `economics.md` |
| Office Administration | 📄 Documented | `office-administration.md` |

## Technical & Vocational
| Subject | Status | Doc |
|---|---|---|
| EDPM | ✅ Live | `edpm.md` |
| Information Technology | ✅ Live | `information-technology.md` |
| Technical Drawing | 📄 Documented | `technical-drawing.md` |
| Industrial Technology (Electrical & Electronic / Mechanical Engineering / Building & Furniture) | 📄 Documented | `industrial-technology.md` |
| Home Economics (Family & Resource Management / Textiles, Clothing & Fashion / Food, Nutrition & Health) | 📄 Documented | `home-economics.md` |

## Creative & Performance
| Subject | Status | Doc |
|---|---|---|
| Visual Arts | 📄 Documented | `visual-arts.md` |
| Music | 📄 Documented | `music.md` |
| Theatre Arts | 📄 Documented | `theatre-arts.md` |
| Physical Education and Sport | 📄 Documented | `physical-education-and-sport.md` |

## Not a CSEC subject (documented separately)
| Subject | Status | Doc |
|---|---|---|
| Customer Service (City & Guilds / NCTVET CVQ) | ✅ Live | `customer-service.md` |

---

## How mid-terms and mock exams work across the platform

Every subject follows the same assessment model, built on the schema's `quizzes.kind` field:

- **`quiz`** — short, single-topic practice (already built for every live subject's flagship topic).
- **`topic_test` / `module_test`** — a mid-term-equivalent covering one module, used once enough topics in that module are live.
- **`mock_exam`** — a short multi-topic paper styled on the subject's **Paper 01** (or equivalent), used for end-of-term/pre-CSEC practice. Questions are tagged `origin = 'adapted_specimen'`: written by JamLearn in the *style and difficulty* of CXC's publicly released specimen papers, never copied from an actual past exam, and the quiz description always states this plainly to students.

Mock exams currently live: **English A**, **Mathematics**, **Physics**, **Biology**, **Information Technology** (see each subject's page → Exam prep tab). Chemistry has a topic quiz but no mock exam yet.

## Recently deepened topics (beyond each subject's original flagship)
- **Physics**: Forces and Newton's Laws (Section A) — full lesson, worked examples, quiz, flashcards
- **Caribbean History**: The Maroons and Resistance in Jamaica (Theme 3) — full lesson, worked example, quiz, flashcards
- **Principles of Accounts**: The Classified Balance Sheet (Section 2) — full lesson, worked example, quiz, flashcards
- **EDPM**: Business Letters (Section V) — full lesson, worked example, quiz, flashcards

## Copyright note

CXC past examination papers are copyrighted and are **not** reproduced anywhere in this platform or its documentation. Every syllabus structure above comes from CXC's own public subject pages (`cxc.org/subject/...`), which CXC publishes specifically to describe the syllabus to the public. Specimen papers are CXC's own publicly released practice material; where referenced, platform questions are described as "adapted from specimen style," not copied text.

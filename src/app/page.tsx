import Link from "next/link";
import { ArrowRight, GraduationCap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Faq1 } from "@/components/ui/faq-1";
import { Footer2 } from "@/components/ui/footer-2";
import { SubjectCard } from "@/components/subjects/subject-card";
import { getSubjects } from "@/lib/data";

const faqs = [
  {
    id: "free",
    question: "Is JamLearn really free?",
    answer:
      "Yes. Every subject and every feature is free during launch — no locked content, no paid tier.",
  },
  {
    id: "account",
    question: "Do I need an account to start?",
    answer:
      "No. Browse every subject, lesson and quiz without signing up. Create a free account only when you want your progress saved.",
  },
  {
    id: "subjects",
    question: "What subjects are available right now?",
    answer:
      "English A, Mathematics, Physics, History, Customer Service, Principles of Accounts and EDPM — all Grade 11, aligned to CSEC and City & Guilds. More subjects and grades are being added.",
  },
  {
    id: "official",
    question: "Is this official CXC material?",
    answer:
      "No — JamLearn is an independent study platform, not affiliated with CXC®. Official syllabuses and past papers are linked, never copied; practice questions are original and clearly labelled.",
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
      {/* Hero — intentionally minimal: one headline, one line, two actions */}
      <section className="border-b">
        <div className="mx-auto w-full max-w-3xl px-4 py-16 text-center md:py-20">
          <Badge variant="secondary" className="mb-5">
            Free during launch
          </Badge>
          <h1 className="text-3xl font-semibold tracking-tight md:text-5xl">
            Jamaican education.{" "}
            <span className="text-primary">Built for Jamaican students.</span>
          </h1>
          <p className="mx-auto mt-4 max-w-lg text-[15px] text-muted-foreground md:text-base">
            Lessons, quizzes and exam prep for Grade 11 — aligned to CSEC and
            City &amp; Guilds. No account needed to browse.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Button asChild size="lg">
              <Link href="/subjects">
                Browse subjects <ArrowRight className="size-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/signup">Create free account</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Subjects — the core of the homepage */}
      <section className="mx-auto w-full max-w-6xl px-4 py-10">
        <h2 className="text-lg font-semibold tracking-tight">Grade 11 subjects</h2>
        {subjects.length === 0 ? (
          <Card className="mt-4">
            <CardContent className="py-10 text-center text-sm text-muted-foreground">
              The subject catalogue is being prepared. Check back shortly.
            </CardContent>
          </Card>
        ) : (
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {subjects.map((s) => (
              <SubjectCard key={s.id} subject={s} />
            ))}
          </div>
        )}
      </section>

      {/* FAQ — Watermelon UI faq-1 */}
      <Faq1
        title="A few things worth knowing"
        faqs={faqs}
        className="border-t py-10 md:py-12"
      />

      {/* Footer — Watermelon UI footer-2 */}
      <Footer2
        logo={<GraduationCap className="size-5" />}
        brandName="JamLearn"
        tagline="Jamaican education. Built for Jamaican students."
        socialText=""
        socialLinks={[]}
        linkGroups={[
          {
            title: "Learn",
            links: [
              { label: "Subjects", href: "/subjects" },
              { label: "AI tutor", href: "/tutor" },
              { label: "Dashboard", href: "/dashboard" },
            ],
          },
          {
            title: "Official",
            links: [
              { label: "CXC syllabuses", href: "https://www.cxc.org/syllabus-downloads/" },
              { label: "Ministry of Education", href: "https://moey.gov.jm/" },
            ],
          },
        ]}
        showNewsletter={false}
        copyright="© 2026 JamLearn. Independent study platform — not affiliated with CXC®. Practice questions are platform-created or clearly labelled; official past papers are linked, never copied."
      />
    </div>
  );
}

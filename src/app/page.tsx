import Link from "next/link";
import { ArrowRight, GraduationCap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Faq1 } from "@/components/ui/faq-1";
import { Footer2 } from "@/components/ui/footer-2";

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
      "English A, Mathematics, Physics, Chemistry, Biology, History, Customer Service, Principles of Accounts, EDPM and Information Technology — aligned to CSEC and City & Guilds. More subjects and grades are being added.",
  },
  {
    id: "exam-skills",
    question: "Why do I keep losing marks even when I know the content?",
    answer:
      "It's usually the command word. Writing a \"describe\" answer when the question says \"explain\" loses most of the marks, regardless of how correct your facts are. See the Exam Skills → Command Words guide for a full breakdown with examples, applicable across every subject.",
  },
  {
    id: "official",
    question: "Is this official CXC material?",
    answer:
      "No — JamLearn is an independent study platform, not affiliated with CXC®. Official syllabuses and past papers are linked, never copied; practice questions are original and clearly labelled.",
  },
];

export default function HomePage() {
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
            Lessons, quizzes and exam prep for secondary school — aligned to
            CSEC and City &amp; Guilds. No account needed to browse.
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
              { label: "Exam Skills", href: "/exam-skills" },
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

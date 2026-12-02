import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { SubjectPageTabs } from "@/components/subjects/subject-page-tabs";
import { getSubjectBySlug } from "@/lib/data";

export default async function SubjectPage({
  params,
}: PageProps<"/subjects/[slug]">) {
  const { slug } = await params;
  const data = await getSubjectBySlug(slug);
  if (!data) notFound();
  const { subject, modules, syllabus, resources, pastPapers, mockExams } = data;

  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-8">
      <nav className="mb-4 flex items-center gap-1 text-xs text-muted-foreground">
        <Link href="/subjects" className="hover:text-foreground">
          Subjects
        </Link>
        <ChevronRight className="size-3" />
        <span className="text-foreground">{subject.short_name || subject.name}</span>
      </nav>

      <div className="flex flex-wrap items-center gap-2">
        <h1 className="text-2xl font-semibold tracking-tight">{subject.name}</h1>
        {subject.programme && <Badge variant="secondary">{subject.programme.name}</Badge>}
      </div>
      <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
        {subject.description}
      </p>
      {syllabus && (
        <p className="mt-2 text-xs text-muted-foreground">
          Syllabus: {syllabus.version_label}
          {syllabus.source_url && (
            <>
              {" · "}
              <a
                href={syllabus.source_url}
                target="_blank"
                rel="noreferrer"
                className="underline underline-offset-2 hover:text-foreground"
              >
                official document
              </a>
            </>
          )}
        </p>
      )}

      <SubjectPageTabs
        subject={subject}
        modules={modules}
        syllabus={syllabus}
        resources={resources}
        pastPapers={pastPapers}
        mockExams={mockExams}
      />
    </div>
  );
}

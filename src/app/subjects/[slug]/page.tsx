import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight, ExternalLink, FileText, Wrench } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { getSubjectBySlug } from "@/lib/data";
import { SubjectTool } from "@/components/tools/subject-tool";


export default async function SubjectPage({
  params,
}: PageProps<"/subjects/[slug]">) {
  const { slug } = await params;
  const data = await getSubjectBySlug(slug);
  if (!data) notFound();
  const { subject, modules, syllabus, resources, pastPapers } = data;

  const topicCount = modules.reduce((n, m) => n + (m.topics?.length ?? 0), 0);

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
        {subject.programme && (
          <Badge variant="secondary">{subject.programme.name}</Badge>
        )}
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

      <Tabs defaultValue="topics" className="mt-6">
        <TabsList className="w-full justify-start overflow-x-auto md:w-auto">
          <TabsTrigger value="topics">
            Topics <span className="ml-1 text-xs opacity-70">({topicCount})</span>
          </TabsTrigger>
          <TabsTrigger value="tools">
            <Wrench className="size-3.5" /> Tools
          </TabsTrigger>
          <TabsTrigger value="exam">Exam prep</TabsTrigger>
          <TabsTrigger value="resources">Resources</TabsTrigger>
        </TabsList>

        <TabsContent value="topics" className="mt-4">
          {modules.length === 0 ? (
            <Card>
              <CardContent className="py-10 text-center text-sm text-muted-foreground">
                Content for this subject is being prepared.
              </CardContent>
            </Card>
          ) : (
            <Accordion
              type="multiple"
              defaultValue={modules.slice(0, 2).map((m) => m.id)}
              className="rounded-xl border bg-card px-4"
            >
              {modules.map((m) => (
                <AccordionItem key={m.id} value={m.id} className="border-b last:border-b-0">
                  <AccordionTrigger className="py-4 text-left">
                    <span>
                      <span className="block text-sm font-semibold">
                        {m.code ? `${m.code} — ` : ""}
                        {m.title}
                      </span>
                      {m.description && (
                        <span className="mt-0.5 block text-xs font-normal text-muted-foreground">
                          {m.description}
                        </span>
                      )}
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="pb-4">
                    {(m.topics?.length ?? 0) === 0 ? (
                      <p className="text-sm text-muted-foreground">
                        Topics coming soon.
                      </p>
                    ) : (
                      <ul className="space-y-1">
                        {m.topics!.map((t) => (
                          <li key={t.id}>
                            <Link
                              href={`/subjects/${subject.slug}/${t.slug}`}
                              className="flex items-center justify-between gap-2 rounded-lg px-3 py-2.5 text-sm transition-colors hover:bg-accent"
                            >
                              <span>
                                <span className="font-medium">{t.title}</span>
                                {t.summary && (
                                  <span className="mt-0.5 line-clamp-1 block text-xs text-muted-foreground">
                                    {t.summary}
                                  </span>
                                )}
                              </span>
                              <ChevronRight className="size-4 shrink-0 text-muted-foreground" />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          )}
        </TabsContent>

        <TabsContent value="tools" className="mt-4">
          <SubjectTool slug={subject.slug} />
        </TabsContent>

        <TabsContent value="exam" className="mt-4 space-y-3">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Examination papers</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {pastPapers.length === 0 ? (
                <p className="text-sm text-muted-foreground">
                  Exam paper references are being added.
                </p>
              ) : (
                <ul className="space-y-2">
                  {pastPapers.map((p) => (
                    <li
                      key={p.id}
                      className="flex items-start justify-between gap-3 rounded-lg border p-3"
                    >
                      <div>
                        <p className="text-sm font-medium">
                          {p.paper} — {p.title}
                        </p>
                        {p.notes && (
                          <p className="mt-0.5 text-xs text-muted-foreground">
                            {p.notes}
                          </p>
                        )}
                      </div>
                      {p.official_url && (
                        <a
                          href={p.official_url}
                          target="_blank"
                          rel="noreferrer"
                          className="mt-0.5 shrink-0 text-muted-foreground hover:text-foreground"
                          aria-label="Open official resource"
                        >
                          <ExternalLink className="size-4" />
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              )}
              <p className="text-xs text-muted-foreground">
                JamLearn links to official CXC® materials and never republishes
                copyrighted past papers. Practice questions on this platform are
                original and clearly labelled.
              </p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="resources" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Learning resources</CardTitle>
            </CardHeader>
            <CardContent>
              {resources.length === 0 ? (
                <p className="text-sm text-muted-foreground">
                  Resources are being added.
                </p>
              ) : (
                <ul className="space-y-2">
                  {resources.map((r) => (
                    <li key={r.id}>
                      <a
                        href={r.url ?? "#"}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-start gap-3 rounded-lg border p-3 transition-colors hover:bg-accent/50"
                      >
                        <FileText className="mt-0.5 size-4 shrink-0 text-primary" />
                        <span>
                          <span className="block text-sm font-medium">
                            {r.title}
                          </span>
                          <span className="block text-xs text-muted-foreground">
                            {r.source_name}
                            {r.licence_note ? ` · ${r.licence_note}` : ""}
                          </span>
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

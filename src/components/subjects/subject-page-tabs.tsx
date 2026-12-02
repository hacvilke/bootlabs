"use client";

import * as React from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { ChevronRight, ExternalLink, FileText, Wrench } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { SubjectToolsPanel } from "@/components/tools/subject-tools-panel";
import type {
  LearningResource,
  Module,
  PastPaperRef,
  Quiz,
  Subject,
  SyllabusVersion,
} from "@/lib/types";

const QuizPlayer = dynamic(
  () => import("@/components/learn/quiz-player").then((m) => m.QuizPlayer),
  { loading: () => <Skeleton className="h-72 rounded-xl" /> },
);

export function SubjectPageTabs({
  subject,
  modules,
  syllabus,
  resources,
  pastPapers,
  mockExams,
}: {
  subject: Subject;
  modules: Module[];
  syllabus: SyllabusVersion | null;
  resources: LearningResource[];
  pastPapers: PastPaperRef[];
  mockExams: Quiz[];
}) {
  const topicCount = modules.reduce((n, m) => n + (m.topics?.length ?? 0), 0);
  const [tab, setTab] = React.useState("topics");
  const [visited, setVisited] = React.useState<Set<string>>(() => new Set(["topics"]));

  function onValueChange(value: string) {
    setTab(value);
    setVisited((prev) => (prev.has(value) ? prev : new Set(prev).add(value)));
  }

  return (
    <Tabs value={tab} onValueChange={onValueChange} className="mt-6">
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
                    <p className="text-sm text-muted-foreground">Topics coming soon.</p>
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
        {visited.has("tools") && <SubjectToolsPanel slug={subject.slug} />}
      </TabsContent>

      <TabsContent value="exam" className="mt-4 space-y-3">
        {visited.has("exam") && (
          <>
            {mockExams.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex flex-wrap items-center gap-2 text-base">
                    Mock exam
                    <Badge variant="outline" className="text-[10px] font-normal">
                      Specimen-style · JamLearn-created
                    </Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <QuizPlayer quiz={mockExams[0]} />
                </CardContent>
              </Card>
            )}
            {syllabus?.notes && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Paper structure</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm leading-6 text-muted-foreground">{syllabus.notes}</p>
                </CardContent>
              </Card>
            )}
            <Card className="border-primary/30 bg-accent/30">
              <CardContent className="flex flex-wrap items-center justify-between gap-3 py-4">
                <div>
                  <p className="text-sm font-semibold">
                    Not sure what &quot;explain&quot; vs &quot;describe&quot; vs &quot;evaluate&quot; means?
                  </p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    This is the #1 reason CXC subject reports say students lose marks.
                  </p>
                </div>
                <Link
                  href="/exam-skills"
                  className="shrink-0 rounded-md bg-primary px-3 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
                >
                  Command words guide
                </Link>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Examination papers &amp; specimen materials</CardTitle>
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
                            <p className="mt-0.5 text-xs text-muted-foreground">{p.notes}</p>
                          )}
                        </div>
                        {p.official_url && (
                          <a
                            href={p.official_url}
                            target="_blank"
                            rel="noreferrer"
                            className="mt-0.5 shrink-0 text-muted-foreground hover:text-foreground"
                            aria-label="Open resource"
                          >
                            <ExternalLink className="size-4" />
                          </a>
                        )}
                      </li>
                    ))}
                  </ul>
                )}
                <p className="text-xs text-muted-foreground">
                  JamLearn links to official and third-party study resources and never
                  republishes copyrighted past papers. Items marked &quot;adapted from
                  specimen style&quot; are original JamLearn questions inspired by CXC&apos;s
                  publicly released specimen papers — not official past-paper questions.
                </p>
              </CardContent>
            </Card>
          </>
        )}
      </TabsContent>

      <TabsContent value="resources" className="mt-4">
        {visited.has("resources") && (
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Learning resources</CardTitle>
            </CardHeader>
            <CardContent>
              {resources.length === 0 ? (
                <p className="text-sm text-muted-foreground">Resources are being added.</p>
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
                          <span className="block text-sm font-medium">{r.title}</span>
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
        )}
      </TabsContent>
    </Tabs>
  );
}

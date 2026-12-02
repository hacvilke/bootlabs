import type { Metadata } from "next";
import { GraduationCap, Lightbulb } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SpotTheCommandWord } from "@/components/exam-skills/spot-the-command-word";
import { commandWords, examTips } from "@/lib/command-words";

export const metadata: Metadata = {
  title: "Exam Skills — Command Words",
  description:
    "The CSEC command word glossary: what describe, explain, discuss and evaluate actually mean, and how examiners mark them.",
};

const levelColor: Record<string, string> = {
  Knowledge: "bg-muted text-muted-foreground",
  Application: "bg-accent text-accent-foreground",
  "Analysis & Evaluation": "bg-primary/10 text-primary",
};

export default function ExamSkillsPage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-8">
      <div className="flex items-center gap-2">
        <GraduationCap className="size-6 text-primary" />
        <h1 className="text-2xl font-semibold tracking-tight">Exam Skills: Command Words</h1>
      </div>
      <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
        CXC subject reports say it again and again: the most common way students lose marks
        isn&apos;t wrong content — it&apos;s answering the wrong <em>type</em> of question. Writing a
        &quot;describe&quot; answer when the question says &quot;explain&quot; loses most of the available
        marks, even with correct facts. This applies across every CSEC subject on JamLearn.
      </p>

      <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {examTips.map((tip) => (
          <Card key={tip.title}>
            <CardContent className="flex gap-3 py-4">
              <Lightbulb className="mt-0.5 size-4 shrink-0 text-primary" />
              <div>
                <p className="text-sm font-semibold">{tip.title}</p>
                <p className="mt-1 text-[13px] leading-5 text-muted-foreground">{tip.body}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <h2 className="mt-8 text-lg font-semibold tracking-tight">The command word glossary</h2>
      <p className="mt-1 text-sm text-muted-foreground">
        Grouped by cognitive level, matching how CXC structures its assessment objectives
        (Knowledge &amp; Comprehension → Application → Analysis/Evaluation).
      </p>

      <div className="mt-4 space-y-3">
        {commandWords.map((cw) => (
          <Card key={cw.word}>
            <CardHeader className="pb-2">
              <div className="flex flex-wrap items-center gap-2">
                <CardTitle className="text-base">{cw.word}</CardTitle>
                <Badge variant="outline" className={levelColor[cw.level]}>
                  {cw.level}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <p>{cw.meaning}</p>
              <p className="text-muted-foreground">
                <span className="font-medium text-foreground">What examiners expect: </span>
                {cw.examinerExpects}
              </p>
              <p className="rounded-lg bg-muted/50 p-2.5 text-[13px] leading-5 text-muted-foreground">
                {cw.example}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <h2 className="mt-8 mb-4 text-lg font-semibold tracking-tight">Test yourself</h2>
      <SpotTheCommandWord />

      <p className="mt-8 text-xs text-muted-foreground">
        Command word definitions are platform-written guidance based on common CXC subject-report
        feedback and widely published exam-technique sources; always check your specific
        subject&apos;s syllabus for any subject-specific command words.
      </p>
    </div>
  );
}

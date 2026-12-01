"use client";

import * as React from "react";
import { Check, ChevronRight, RotateCcw, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Gauge } from "@/components/ui/gauge";
import { InlineMarkdown, Markdown } from "@/components/learn/markdown";
import type { Quiz, Question } from "@/lib/types";
import { cn } from "@/lib/utils";

interface AnswerRecord {
  questionId: string;
  optionId?: string;
  text?: string;
  correct: boolean;
}

function normalise(s: string) {
  return s.trim().toLowerCase().replace(/\s+/g, " ");
}

function isShortAnswerCorrect(q: Question, text: string) {
  const accepted = (q.answer_options ?? []).filter((o) => o.is_correct);
  return accepted.some((o) => normalise(o.label_md) === normalise(text));
}

export function QuizPlayer({ quiz }: { quiz: Quiz }) {
  const questions = quiz.questions ?? [];
  const [index, setIndex] = React.useState(0);
  const [selected, setSelected] = React.useState<string | null>(null);
  const [typed, setTyped] = React.useState("");
  const [revealed, setRevealed] = React.useState(false);
  const [answers, setAnswers] = React.useState<AnswerRecord[]>([]);
  const [finished, setFinished] = React.useState(false);
  const [saved, setSaved] = React.useState<null | "saved" | "anon">(null);
  const startRef = React.useRef(Date.now());

  const q = questions[index];
  const total = questions.length;

  function submitCurrent() {
    if (!q || revealed) return;
    let correct = false;
    if (q.qtype === "short_answer") {
      if (!typed.trim()) return;
      correct = isShortAnswerCorrect(q, typed);
    } else {
      if (!selected) return;
      const opt = q.answer_options?.find((o) => o.id === selected);
      correct = !!opt?.is_correct;
    }
    setAnswers((a) => [
      ...a,
      {
        questionId: q.id,
        optionId: selected ?? undefined,
        text: typed || undefined,
        correct,
      },
    ]);
    setRevealed(true);
  }

  async function next() {
    if (index + 1 < total) {
      setIndex(index + 1);
      setSelected(null);
      setTyped("");
      setRevealed(false);
    } else {
      setFinished(true);
      const score = answers.filter((a) => a.correct).length;
      try {
        const res = await fetch("/api/attempts", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            quiz_id: quiz.id,
            score,
            max_score: total,
            duration_seconds: Math.round((Date.now() - startRef.current) / 1000),
            answers,
          }),
        });
        setSaved(res.ok ? "saved" : "anon");
      } catch {
        setSaved("anon");
      }
    }
  }

  function restart() {
    setIndex(0);
    setSelected(null);
    setTyped("");
    setRevealed(false);
    setAnswers([]);
    setFinished(false);
    setSaved(null);
    startRef.current = Date.now();
  }

  if (total === 0) return null;

  if (finished) {
    const score = answers.filter((a) => a.correct).length;
    const percent = Math.round((score / total) * 100);
    const passed = percent >= quiz.pass_mark;
    return (
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Results — {quiz.title}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-col items-center gap-2 py-2">
            <Gauge value={percent} size={140} primary="var(--primary)" strokeWidth={10} />
            <p className="text-sm text-muted-foreground">
              {score} of {total} correct
            </p>
            <Badge variant={passed ? "default" : "destructive"}>
              {passed ? "Passed" : `Below pass mark (${quiz.pass_mark}%)`}
            </Badge>
          </div>

          <div className="space-y-1.5">
            {questions.map((qq, i) => {
              const rec = answers[i];
              return (
                <div
                  key={qq.id}
                  className="flex items-start gap-2 rounded-lg border p-2.5 text-sm"
                >
                  {rec?.correct ? (
                    <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                  ) : (
                    <X className="mt-0.5 size-4 shrink-0 text-destructive" />
                  )}
                  <span className="min-w-0 flex-1 text-[13px] leading-5">
                    <InlineMarkdown>{qq.prompt_md}</InlineMarkdown>
                  </span>
                </div>
              );
            })}
          </div>

          <p className="text-xs text-muted-foreground">
            {saved === "saved"
              ? "Result saved to your learning history."
              : "Log in to save results and track your progress."}
          </p>

          <Button onClick={restart} variant="outline">
            <RotateCcw className="size-4" /> Try again
          </Button>
        </CardContent>
      </Card>
    );
  }

  const answeredCorrectly =
    revealed && answers[answers.length - 1]?.correct === true;

  return (
    <Card>
      <CardHeader className="space-y-2">
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>
            Question {index + 1} of {total}
          </span>
          <span>{quiz.title}</span>
        </div>
        <Progress value={((index + (revealed ? 1 : 0)) / total) * 100} />
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="text-[15px] font-medium leading-7">
          <InlineMarkdown>{q.prompt_md}</InlineMarkdown>
        </div>

        {q.qtype === "short_answer" ? (
          <div className="space-y-2">
            <Input
              value={typed}
              onChange={(e) => setTyped(e.target.value)}
              placeholder="Type your answer…"
              disabled={revealed}
              onKeyDown={(e) => e.key === "Enter" && submitCurrent()}
              className="h-11"
            />
            {revealed && (
              <p className="text-sm">
                Accepted answer:{" "}
                <span className="font-semibold">
                  {q.answer_options?.find((o) => o.is_correct)?.label_md}
                </span>
              </p>
            )}
          </div>
        ) : (
          <div className="space-y-2">
            {(q.answer_options ?? []).map((o) => {
              const isSelected = selected === o.id;
              const showCorrect = revealed && o.is_correct;
              const showWrong = revealed && isSelected && !o.is_correct;
              return (
                <button
                  key={o.id}
                  onClick={() => !revealed && setSelected(o.id)}
                  disabled={revealed}
                  className={cn(
                    "flex w-full items-start gap-3 rounded-lg border p-3 text-left text-sm transition-colors",
                    !revealed && "hover:bg-accent/60",
                    isSelected && !revealed && "border-primary bg-accent/60",
                    showCorrect && "border-primary bg-primary/10",
                    showWrong && "border-destructive bg-destructive/10",
                  )}
                >
                  <span
                    className={cn(
                      "mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full border text-[10px] font-semibold",
                      isSelected && !revealed && "border-primary text-primary",
                      showCorrect && "border-primary bg-primary text-primary-foreground",
                      showWrong && "border-destructive bg-destructive text-white",
                    )}
                  >
                    {showCorrect ? (
                      <Check className="size-3" />
                    ) : showWrong ? (
                      <X className="size-3" />
                    ) : (
                      String.fromCharCode(65 + (o.sort_order ?? 0))
                    )}
                  </span>
                  <span className="min-w-0 flex-1 leading-6">
                    <InlineMarkdown>{o.label_md}</InlineMarkdown>
                    {revealed && isSelected && o.feedback_md && (
                      <span className="mt-1 block text-xs text-muted-foreground">
                        <InlineMarkdown>{o.feedback_md}</InlineMarkdown>
                      </span>
                    )}
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {revealed && q.explanation_md && (
          <div
            className={cn(
              "rounded-lg border p-3",
              answeredCorrectly
                ? "border-primary/30 bg-primary/5"
                : "border-amber-500/30 bg-amber-500/5",
            )}
          >
            <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Explanation
            </p>
            <Markdown className="text-sm">{q.explanation_md}</Markdown>
          </div>
        )}

        <div className="flex justify-end gap-2">
          {!revealed ? (
            <Button
              onClick={submitCurrent}
              disabled={q.qtype === "short_answer" ? !typed.trim() : !selected}
            >
              Check answer
            </Button>
          ) : (
            <Button onClick={next}>
              {index + 1 < total ? (
                <>
                  Next <ChevronRight className="size-4" />
                </>
              ) : (
                "See results"
              )}
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

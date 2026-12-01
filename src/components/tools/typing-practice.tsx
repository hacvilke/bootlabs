"use client";

import * as React from "react";
import { RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

const passages = [
  "The quick brown mongoose runs past the ackee tree before the rain starts to fall on the tin roof.",
  "Please prepare the business letter in block format and send a copy to the Kingston office by Friday afternoon.",
  "Good keyboarding posture means feet flat on the floor, wrists straight, and eyes on the copy, not the keys.",
  "The EDPM examination tests speed and accuracy, so practise a little every day until your fingers know the keys.",
];

export function TypingPractice() {
  const [passage, setPassage] = React.useState(passages[0]);
  const [typed, setTyped] = React.useState("");
  const [startedAt, setStartedAt] = React.useState<number | null>(null);
  const [finishedAt, setFinishedAt] = React.useState<number | null>(null);

  function onChange(v: string) {
    if (finishedAt) return;
    if (!startedAt && v.length > 0) setStartedAt(Date.now());
    setTyped(v);
    if (v.length >= passage.length) setFinishedAt(Date.now());
  }

  function restart() {
    setPassage(passages[Math.floor(Math.random() * passages.length)]);
    setTyped("");
    setStartedAt(null);
    setFinishedAt(null);
  }

  const elapsedMin = startedAt
    ? ((finishedAt ?? Date.now()) - startedAt) / 60000
    : 0;
  const words = typed.trim().length / 5;
  const wpm = elapsedMin > 0 ? Math.round(words / elapsedMin) : 0;
  const correctChars = [...typed].filter((c, i) => c === passage[i]).length;
  const accuracy =
    typed.length > 0 ? Math.round((correctChars / typed.length) * 100) : 100;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Keyboarding practice</CardTitle>
        <p className="text-xs text-muted-foreground">
          EDPM Section II — Keyboard Mastery. The syllabus targets accurate
          typing at a minimum of 35 words per minute.
        </p>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="rounded-lg border bg-muted/40 p-3 font-mono text-sm leading-7">
          {[...passage].map((ch, i) => (
            <span
              key={i}
              className={cn(
                i < typed.length &&
                  (typed[i] === ch
                    ? "text-primary"
                    : "bg-destructive/20 text-destructive"),
                i === typed.length && "border-b-2 border-primary",
              )}
            >
              {ch}
            </span>
          ))}
        </p>

        <Textarea
          value={typed}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Start typing here…"
          rows={3}
          autoCapitalize="off"
          autoCorrect="off"
          spellCheck={false}
          className="font-mono"
        />

        <div className="flex flex-wrap items-center gap-4 text-sm">
          <span>
            Speed: <strong>{wpm} wpm</strong>
          </span>
          <span>
            Accuracy:{" "}
            <strong className={cn(accuracy < 90 && "text-destructive")}>
              {accuracy}%
            </strong>
          </span>
          {finishedAt && (
            <span className="font-medium text-primary">
              {wpm >= 35 && accuracy >= 95
                ? "Exam standard — excellent!"
                : "Keep practising — aim for 35 wpm at 95%+ accuracy."}
            </span>
          )}
        </div>

        <Button variant="outline" onClick={restart}>
          <RotateCcw className="size-4" /> New passage
        </Button>
      </CardContent>
    </Card>
  );
}

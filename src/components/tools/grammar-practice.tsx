"use client";

import * as React from "react";
import { Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

/**
 * Sentence-correction practice for English A (Language Use).
 * Questions are platform-created.
 */
const bank = [
  {
    sentence: "Neither of the students ___ finished the assignment.",
    options: ["have", "has", "were"],
    correct: 1,
    why: "'Neither' is singular, so it takes the singular verb 'has'.",
  },
  {
    sentence: "The principal, along with the teachers, ___ attending the meeting.",
    options: ["are", "were", "is"],
    correct: 2,
    why: "The subject is 'the principal' (singular); the phrase after the commas does not change the verb.",
  },
  {
    sentence: "She did the work ___ than her brother.",
    options: ["more better", "better", "most better"],
    correct: 1,
    why: "'Better' is already comparative — 'more better' is a double comparative.",
  },
  {
    sentence: "Each of the girls brought ___ own lunch.",
    options: ["their", "her", "them"],
    correct: 1,
    why: "'Each' is singular, so the pronoun must be singular: 'her'.",
  },
  {
    sentence: "If I ___ you, I would study the past papers first.",
    options: ["was", "were", "am"],
    correct: 1,
    why: "Hypothetical conditions use the subjunctive 'were' for all persons.",
  },
  {
    sentence: "The team ___ playing well this season.",
    options: ["is", "are", "be"],
    correct: 0,
    why: "In standard English, a collective noun acting as one unit takes a singular verb.",
  },
];

export function GrammarPractice() {
  const [i, setI] = React.useState(0);
  const [picked, setPicked] = React.useState<number | null>(null);
  const [score, setScore] = React.useState(0);
  const [finished, setFinished] = React.useState(false);

  const q = bank[i];

  function pick(idx: number) {
    if (picked !== null) return;
    setPicked(idx);
    if (idx === q.correct) setScore((s) => s + 1);
  }

  function next() {
    if (i + 1 < bank.length) {
      setI(i + 1);
      setPicked(null);
    } else {
      setFinished(true);
    }
  }

  function restart() {
    setI(0);
    setPicked(null);
    setScore(0);
    setFinished(false);
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Sentence correction</CardTitle>
        <p className="text-xs text-muted-foreground">
          English A — Language Use. Choose the word that completes each
          sentence in standard English.
        </p>
      </CardHeader>
      <CardContent className="space-y-4">
        {finished ? (
          <div className="py-6 text-center">
            <p className="text-lg font-semibold">
              {score} / {bank.length} correct
            </p>
            <Button variant="outline" className="mt-3" onClick={restart}>
              Practise again
            </Button>
          </div>
        ) : (
          <>
            <p className="text-xs text-muted-foreground">
              Question {i + 1} of {bank.length}
            </p>
            <p className="text-[15px] font-medium leading-7">{q.sentence}</p>
            <div className="flex flex-wrap gap-2">
              {q.options.map((o, idx) => {
                const isCorrect = picked !== null && idx === q.correct;
                const isWrongPick =
                  picked !== null && idx === picked && picked !== q.correct;
                return (
                  <button
                    key={idx}
                    onClick={() => pick(idx)}
                    className={cn(
                      "flex min-h-10 items-center gap-1.5 rounded-lg border px-4 text-sm font-medium transition-colors",
                      picked === null && "hover:bg-accent",
                      isCorrect && "border-primary bg-primary/10 text-primary",
                      isWrongPick &&
                        "border-destructive bg-destructive/10 text-destructive",
                    )}
                  >
                    {isCorrect && <Check className="size-4" />}
                    {isWrongPick && <X className="size-4" />}
                    {o}
                  </button>
                );
              })}
            </div>
            {picked !== null && (
              <>
                <p className="rounded-lg bg-muted/60 p-3 text-sm text-muted-foreground">
                  {q.why}
                </p>
                <Button onClick={next}>
                  {i + 1 < bank.length ? "Next sentence" : "See score"}
                </Button>
              </>
            )}
          </>
        )}
      </CardContent>
    </Card>
  );
}

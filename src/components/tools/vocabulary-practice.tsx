"use client";

import * as React from "react";
import { Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

/** Vocabulary-in-context practice (platform-created). */
const bank = [
  { sentence: "The judge's ___ remarks showed she had already decided the case before hearing the evidence.", options: ["impartial", "biased", "eloquent"], correct: 1, why: "'Biased' means favouring one side unfairly — the opposite of a fair judge, which fits 'already decided before hearing evidence'." },
  { sentence: "After the hurricane, the government provided ___ aid to the affected parishes.", options: ["negligible", "substantial", "sporadic"], correct: 1, why: "'Substantial' means large in amount — fitting for disaster relief." },
  { sentence: "Her ___ attitude made it difficult for the team to agree on anything.", options: ["amenable", "obstinate", "flexible"], correct: 1, why: "'Obstinate' means stubbornly refusing to change — causing disagreement." },
  { sentence: "The scientist's findings were later ___ by further research.", options: ["corroborated", "ignored", "forgotten"], correct: 0, why: "'Corroborated' means confirmed by additional evidence." },
  { sentence: "Despite the criticism, he remained ___ in his decision to open the business.", options: ["resolute", "hesitant", "doubtful"], correct: 0, why: "'Resolute' means firm and determined — fitting 'despite criticism'." },
  { sentence: "The old bridge was considered ___ and was closed to traffic.", options: ["pristine", "hazardous", "ornamental"], correct: 1, why: "'Hazardous' means dangerous — the reason a bridge would be closed." },
];

export function VocabularyPractice() {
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
    } else setFinished(true);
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
        <CardTitle className="text-base">Vocabulary in context</CardTitle>
        <p className="text-xs text-muted-foreground">
          English A — choose the word that best fits the meaning of each sentence.
        </p>
      </CardHeader>
      <CardContent className="space-y-4">
        {finished ? (
          <div className="py-6 text-center">
            <p className="text-lg font-semibold">{score} / {bank.length} correct</p>
            <Button variant="outline" className="mt-3" onClick={restart}>Practise again</Button>
          </div>
        ) : (
          <>
            <p className="text-xs text-muted-foreground">Question {i + 1} of {bank.length}</p>
            <p className="text-[15px] font-medium leading-7">{q.sentence}</p>
            <div className="flex flex-wrap gap-2">
              {q.options.map((o, idx) => {
                const isCorrect = picked !== null && idx === q.correct;
                const isWrongPick = picked !== null && idx === picked && picked !== q.correct;
                return (
                  <button
                    key={idx}
                    onClick={() => pick(idx)}
                    className={cn(
                      "flex min-h-10 items-center gap-1.5 rounded-lg border px-4 text-sm font-medium transition-colors",
                      picked === null && "hover:bg-accent",
                      isCorrect && "border-primary bg-primary/10 text-primary",
                      isWrongPick && "border-destructive bg-destructive/10 text-destructive",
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
                <p className="rounded-lg bg-muted/60 p-3 text-sm text-muted-foreground">{q.why}</p>
                <Button onClick={next}>{i + 1 < bank.length ? "Next sentence" : "See score"}</Button>
              </>
            )}
          </>
        )}
      </CardContent>
    </Card>
  );
}

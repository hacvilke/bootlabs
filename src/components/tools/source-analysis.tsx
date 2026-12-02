"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

/** Primary vs secondary source classification practice (platform-created). */
const bank = [
  {
    excerpt: "\"I was there on the morning of 11 October 1865 when Paul Bogle led the people to the courthouse...\" — a diary entry written by a resident of Morant Bay in 1865.",
    options: ["Primary source", "Secondary source"],
    correct: 0,
    why: "A diary written by someone who witnessed the event at the time is a primary source — first-hand evidence.",
  },
  {
    excerpt: "\"The Morant Bay Rebellion of 1865 was a turning point that led to Crown Colony government in Jamaica.\" — a history textbook published in 2015.",
    options: ["Primary source", "Secondary source"],
    correct: 1,
    why: "A modern textbook interpreting past events, written long after and not by a witness, is a secondary source.",
  },
  {
    excerpt: "A photograph taken in 1962 showing the Jamaican flag being raised for the first time at National Stadium.",
    options: ["Primary source", "Secondary source"],
    correct: 0,
    why: "A photograph taken at the actual moment of the event is direct, first-hand evidence — a primary source.",
  },
  {
    excerpt: "A 2020 documentary film that uses interviews and archival footage to explain the causes of the 1938 labour rebellions.",
    options: ["Primary source", "Secondary source"],
    correct: 1,
    why: "A documentary produced afterwards, analysing and compiling evidence, is a secondary source — even though it may include primary clips.",
  },
];

export function SourceAnalysis() {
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
        <CardTitle className="text-base">Source analysis trainer</CardTitle>
        <p className="text-xs text-muted-foreground">
          A core historian&apos;s skill: classify each source as primary or secondary.
        </p>
      </CardHeader>
      <CardContent className="space-y-4">
        {finished ? (
          <div className="py-6 text-center">
            <p className="text-lg font-semibold">{score} / {bank.length} correct</p>
            <Button variant="outline" className="mt-3" onClick={restart}>Try again</Button>
          </div>
        ) : (
          <>
            <p className="text-xs text-muted-foreground">Source {i + 1} of {bank.length}</p>
            <p className="rounded-lg border bg-muted/40 p-3 text-sm italic leading-6">{q.excerpt}</p>
            <div className="flex flex-wrap gap-2">
              {q.options.map((o, idx) => {
                const isCorrect = picked !== null && idx === q.correct;
                const isWrongPick = picked !== null && idx === picked && picked !== q.correct;
                return (
                  <button
                    key={idx}
                    onClick={() => pick(idx)}
                    className={cn(
                      "min-h-10 rounded-lg border px-4 text-sm font-medium transition-colors",
                      picked === null && "hover:bg-accent",
                      isCorrect && "border-primary bg-primary/10 text-primary",
                      isWrongPick && "border-destructive bg-destructive/10 text-destructive",
                    )}
                  >
                    {o}
                  </button>
                );
              })}
            </div>
            {picked !== null && (
              <>
                <p className="rounded-lg bg-muted/60 p-3 text-sm text-muted-foreground">{q.why}</p>
                <Button onClick={next}>{i + 1 < bank.length ? "Next source" : "See score"}</Button>
              </>
            )}
          </>
        )}
      </CardContent>
    </Card>
  );
}

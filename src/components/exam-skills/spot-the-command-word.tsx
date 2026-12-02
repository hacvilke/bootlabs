"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

/** Practice recognising what a command word actually demands (platform-created). */
const bank = [
  {
    question: "\"Describe the structure of a plant cell.\"",
    options: ["State facts with no reasons", "Give a detailed, ordered account of what it looks like", "Weigh up strengths and weaknesses"],
    correct: 1,
    why: "\"Describe\" asks for the WHAT — a detailed account — not the why, and not a judgement.",
  },
  {
    question: "\"Explain why ice floats on water.\"",
    options: ["Just state that ice floats", "Describe what ice looks like", "Give the reason — link cause and effect"],
    correct: 2,
    why: "\"Explain\" always demands a reason. A correct answer links ice's lower density to water, using \"because\" or \"this means\".",
  },
  {
    question: "\"Evaluate the success of Jamaica's 1944 adult suffrage.\"",
    options: ["Describe what adult suffrage is", "Weigh the gains and limitations, then give a supported judgement", "List the date it happened"],
    correct: 1,
    why: "\"Evaluate\" needs both sides of the argument AND a final, reasoned verdict — not just one side.",
  },
  {
    question: "\"Calculate the resultant force on a 4 kg mass accelerating at 2 m/s².\"",
    options: ["Describe what force means", "Show working: F = ma, substitute, give answer with units", "Discuss different types of force"],
    correct: 1,
    why: "\"Calculate\" wants method marks (the formula and substitution) plus a final numeric answer with correct units.",
  },
  {
    question: "\"Compare plant cells and animal cells.\"",
    options: ["Describe plant cells, then separately describe animal cells", "Directly state similarities and differences between the two", "Evaluate which cell type is better"],
    correct: 1,
    why: "\"Compare\" needs direct links between both things — two separate descriptions placed side by side do not score full marks.",
  },
  {
    question: "\"Discuss the causes of praedial larceny in Jamaica.\"",
    options: ["Give one cause only, in detail", "Explore multiple causes/angles, giving each fair weight", "State the definition of praedial larceny"],
    correct: 1,
    why: "\"Discuss\" wants a balanced exploration of more than one factor or viewpoint.",
  },
];

export function SpotTheCommandWord() {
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
        <CardTitle className="text-base">Practice: spot the command word</CardTitle>
        <p className="text-xs text-muted-foreground">
          For each exam-style question, choose what the command word actually requires.
        </p>
      </CardHeader>
      <CardContent className="space-y-4">
        {finished ? (
          <div className="py-6 text-center">
            <p className="text-lg font-semibold">{score} / {bank.length} correct</p>
            <Button variant="outline" className="mt-3" onClick={restart}>
              Practise again
            </Button>
          </div>
        ) : (
          <>
            <p className="text-xs text-muted-foreground">
              Question {i + 1} of {bank.length}
            </p>
            <p className="rounded-lg border bg-muted/40 p-3 text-sm italic leading-6">{q.question}</p>
            <div className="space-y-2">
              {q.options.map((o, idx) => {
                const isCorrect = picked !== null && idx === q.correct;
                const isWrongPick = picked !== null && idx === picked && picked !== q.correct;
                return (
                  <button
                    key={idx}
                    onClick={() => pick(idx)}
                    disabled={picked !== null}
                    className={cn(
                      "block w-full rounded-lg border px-4 py-2.5 text-left text-sm leading-6 transition-colors",
                      picked === null && "hover:bg-accent",
                      isCorrect && "border-primary bg-primary/10",
                      isWrongPick && "border-destructive bg-destructive/10",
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
                <Button onClick={next}>{i + 1 < bank.length ? "Next question" : "See score"}</Button>
              </>
            )}
          </>
        )}
      </CardContent>
    </Card>
  );
}

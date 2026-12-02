"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

/** Professional tone rewrite practice (platform-created). */
const bank = [
  {
    original: "\"That's not my problem, you have to call the other department.\"",
    options: [
      "\"I understand this is frustrating — let me transfer you to the team who can help, and I'll explain the situation so you don't have to repeat it.\"",
      "\"I don't deal with that, sorry.\"",
      "\"Why are you even calling here for that?\"",
    ],
    correct: 0,
    why: "The professional version takes ownership of the handoff and reduces effort for the customer, instead of dismissing them.",
  },
  {
    original: "\"You clearly didn't read the instructions we sent.\"",
    options: [
      "\"Let's go through it together — I'll point out the part that's easy to miss.\"",
      "\"It's all explained already, just read it again.\"",
      "\"That's a basic mistake, honestly.\"",
    ],
    correct: 0,
    why: "Good service never blames the customer — it offers to help without judgement.",
  },
  {
    original: "\"I can't do anything until my manager gets back next week.\"",
    options: [
      "\"Let me see what I can arrange for you right now, and I'll also flag this for my manager's attention.\"",
      "\"Just wait until next week.\"",
      "\"That's not something I can help with at all.\"",
    ],
    correct: 0,
    why: "A good agent looks for what CAN be done immediately, rather than only stating the limitation.",
  },
];

export function ToneRewrite() {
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
    if (i + 1 < bank.length) { setI(i + 1); setPicked(null); } else setFinished(true);
  }
  function restart() {
    setI(0); setPicked(null); setScore(0); setFinished(false);
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Professional tone rewrite</CardTitle>
        <p className="text-xs text-muted-foreground">
          Pick the most professional way to say the same thing to a customer.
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
            <p className="text-xs text-muted-foreground">Scenario {i + 1} of {bank.length}</p>
            <p className="rounded-lg border bg-destructive/5 p-3 text-sm italic text-muted-foreground">
              An agent says: {q.original}
            </p>
            <div className="space-y-2">
              {q.options.map((o, idx) => {
                const isCorrect = picked !== null && idx === q.correct;
                const isWrongPick = picked !== null && idx === picked && picked !== q.correct;
                return (
                  <button
                    key={idx}
                    onClick={() => pick(idx)}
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
                <Button onClick={next}>{i + 1 < bank.length ? "Next scenario" : "See score"}</Button>
              </>
            )}
          </>
        )}
      </CardContent>
    </Card>
  );
}

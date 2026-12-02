"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

/** Business-letter formatting practice (platform-created). */
const bank = [
  { q: "In full block format, where does the date appear?", options: ["Centred at the top", "Aligned left, below the sender's address", "Bottom right of the letter"], correct: 1, why: "Full block style keeps every line — including the date — aligned to the left margin." },
  { q: "Which salutation matches a letter addressed \"Dear Sir/Madam\"?", options: ["Yours faithfully", "Yours sincerely", "Best regards"], correct: 0, why: "When the recipient's name is unknown, use \"Dear Sir/Madam\" and close with \"Yours faithfully\"." },
  { q: "Which salutation matches a letter addressed \"Dear Mr Brown\"?", options: ["Yours faithfully", "Yours sincerely", "Take care"], correct: 1, why: "When you address a named person, close with \"Yours sincerely\"." },
  { q: "What should appear immediately above the body of a formal letter, summarising its purpose?", options: ["A subject/reference line", "A joke to open the letter", "The sender's phone number"], correct: 0, why: "A subject or reference line briefly states what the letter is about, helping the reader and filing." },
  { q: "In block format, how are paragraphs separated?", options: ["First line indented", "A blank line between paragraphs, no indentation", "Each paragraph in a different font"], correct: 1, why: "Block format uses blank lines between paragraphs and no indentation — everything stays flush left." },
];

export function LetterFormatCheck() {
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
        <CardTitle className="text-base">Business letter format check</CardTitle>
        <p className="text-xs text-muted-foreground">
          EDPM Section V — Business Document Preparation. Test your knowledge of full block letter format.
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
            <p className="text-xs text-muted-foreground">Question {i + 1} of {bank.length}</p>
            <p className="text-[15px] font-medium leading-7">{q.q}</p>
            <div className="space-y-2">
              {q.options.map((o, idx) => {
                const isCorrect = picked !== null && idx === q.correct;
                const isWrongPick = picked !== null && idx === picked && picked !== q.correct;
                return (
                  <button
                    key={idx}
                    onClick={() => pick(idx)}
                    className={cn(
                      "block w-full rounded-lg border px-4 py-2.5 text-left text-sm font-medium transition-colors",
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
                <Button onClick={next}>{i + 1 < bank.length ? "Next question" : "See score"}</Button>
              </>
            )}
          </>
        )}
      </CardContent>
    </Card>
  );
}

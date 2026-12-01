"use client";

import * as React from "react";
import { RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface Step {
  id: string;
  situation: string;
  options: { text: string; next: string; score: number; feedback: string }[];
}

/** Branching complaint-handling scenario (platform-created). */
const steps: Record<string, Step> = {
  start: {
    id: "start",
    situation:
      "A customer storms into your store in Half-Way Tree, upset that the phone she bought last week stopped charging. She is speaking loudly and other customers are watching.",
    options: [
      {
        text: "Stay calm, make eye contact and say: “I'm sorry you're having this trouble — let me help you sort it out right away.”",
        next: "listen",
        score: 2,
        feedback: "Correct — acknowledge the feeling first and take ownership.",
      },
      {
        text: "Tell her to lower her voice because she is disturbing other customers.",
        next: "listen",
        score: 0,
        feedback: "This escalates the conflict. Acknowledge the frustration before anything else.",
      },
      {
        text: "Explain immediately that the warranty might not cover physical damage.",
        next: "listen",
        score: 1,
        feedback: "Too soon — jumping to policy before listening feels dismissive.",
      },
    ],
  },
  listen: {
    id: "listen",
    situation:
      "She explains the charger port feels loose. She needs the phone for work tomorrow and is worried she wasted her money.",
    options: [
      {
        text: "Repeat the problem back to confirm: “So the port feels loose and you need it working by tomorrow — let me see what we can do today.”",
        next: "resolve",
        score: 2,
        feedback: "Active listening — paraphrasing shows you understood both the problem and the urgency.",
      },
      {
        text: "Say “that happens with this model all the time” and start filling out a repair form.",
        next: "resolve",
        score: 1,
        feedback: "Partly helpful, but admitting a known fault casually damages trust in the business.",
      },
      {
        text: "Ask if she has children who might have damaged the phone.",
        next: "resolve",
        score: 0,
        feedback: "This sounds like blaming the customer. Never assume fault.",
      },
    ],
  },
  resolve: {
    id: "resolve",
    situation:
      "You check and the phone qualifies for a warranty replacement, but the replacement arrives in three days. She repeats she needs a phone for work tomorrow.",
    options: [
      {
        text: "Offer the replacement AND a loaner phone until it arrives, then confirm she is satisfied before she leaves.",
        next: "end",
        score: 2,
        feedback: "Excellent — you solved the stated problem and the underlying need, then closed the loop.",
      },
      {
        text: "Offer the replacement and apologise that three days is the best you can do.",
        next: "end",
        score: 1,
        feedback: "Honest but incomplete — look for options that meet the customer's real need.",
      },
      {
        text: "Suggest she buy a cheap temporary phone while she waits.",
        next: "end",
        score: 0,
        feedback: "Asking the customer to spend more to fix your product's fault damages the relationship.",
      },
    ],
  },
};

export function ServiceScenario() {
  const [stepId, setStepId] = React.useState("start");
  const [picked, setPicked] = React.useState<number | null>(null);
  const [score, setScore] = React.useState(0);
  const [doneCount, setDoneCount] = React.useState(0);
  const finished = stepId === "end";
  const step = steps[stepId];

  function choose(i: number) {
    if (picked !== null) return;
    setPicked(i);
    setScore((s) => s + step.options[i].score);
  }

  function next() {
    if (picked === null) return;
    setStepId(step.options[picked].next);
    setPicked(null);
    setDoneCount((c) => c + 1);
  }

  function restart() {
    setStepId("start");
    setPicked(null);
    setScore(0);
    setDoneCount(0);
  }

  if (finished) {
    const max = 6;
    return (
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Scenario complete</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <p className="text-2xl font-semibold">
            {score} / {max} points
          </p>
          <p className="text-sm leading-6 text-muted-foreground">
            {score >= 5
              ? "Outstanding — you acknowledged feelings, listened actively and resolved the real need. That is the LAST approach: Listen, Apologise, Solve, Thank."
              : score >= 3
                ? "Decent handling, but review the steps: acknowledge first, listen and paraphrase, then solve the customer's underlying need."
                : "Review the complaint-handling process: stay calm, never blame the customer, and resolve the real need — not just the stated problem."}
          </p>
          <Button variant="outline" onClick={restart}>
            <RotateCcw className="size-4" /> Try again
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Complaint-handling scenario</CardTitle>
        <p className="text-xs text-muted-foreground">
          Step {doneCount + 1} of 3 — choose the best response.
        </p>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="rounded-lg border bg-muted/40 p-3 text-sm leading-6">
          {step.situation}
        </p>
        <div className="space-y-2">
          {step.options.map((o, i) => {
            const isPicked = picked === i;
            const best = picked !== null && o.score === 2;
            return (
              <button
                key={i}
                onClick={() => choose(i)}
                disabled={picked !== null}
                className={cn(
                  "w-full rounded-lg border p-3 text-left text-sm leading-6 transition-colors",
                  picked === null && "hover:bg-accent/60",
                  best && "border-primary bg-primary/5",
                  isPicked && !best && "border-amber-500/60 bg-amber-500/5",
                )}
              >
                {o.text}
                {isPicked && (
                  <span className="mt-1.5 block text-xs text-muted-foreground">
                    {o.feedback} (+{o.score})
                  </span>
                )}
              </button>
            );
          })}
        </div>
        {picked !== null && <Button onClick={next}>Continue</Button>}
      </CardContent>
    </Card>
  );
}

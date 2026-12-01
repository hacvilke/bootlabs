"use client";

import * as React from "react";
import { AlertTriangle, ChevronDown } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Markdown } from "@/components/learn/markdown";
import { StepIndicator } from "@/components/watermelon/step-indicator";
import type { WorkedExample } from "@/lib/types";
import { cn } from "@/lib/utils";

const difficultyLabel: Record<WorkedExample["difficulty"], string> = {
  intro: "Intro",
  core: "Core",
  challenge: "Challenge",
};

export function WorkedExampleView({ example }: { example: WorkedExample }) {
  const [visibleSteps, setVisibleSteps] = React.useState(1);
  const steps = example.steps ?? [];
  const allShown = visibleSteps >= steps.length;

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-wrap items-center gap-2">
          <CardTitle className="text-base">{example.title}</CardTitle>
          <Badge
            variant={example.difficulty === "challenge" ? "default" : "secondary"}
          >
            {difficultyLabel[example.difficulty]}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="rounded-lg border bg-muted/40 p-3">
          <p className="mb-1 text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Problem
          </p>
          <Markdown className="text-sm">{example.problem_md}</Markdown>
        </div>

        <ol className="space-y-3">
          {steps.slice(0, visibleSteps).map((s, i) => (
            <li key={i} className="flex gap-3">
              <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                {i + 1}
              </span>
              <div className="min-w-0">
                <p className="text-sm font-semibold">{s.title}</p>
                <Markdown className="text-sm">{s.explanation_md}</Markdown>
              </div>
            </li>
          ))}
        </ol>

        {!allShown && (
          <Button
            variant="outline"
            size="sm"
            onClick={() => setVisibleSteps((v) => v + 1)}
          >
            Next step <ChevronDown className="size-4" />
          </Button>
        )}

        <div
          className={cn(
            "text-xs text-muted-foreground",
            steps.length === 0 && "hidden",
          )}
        >
          Step {Math.min(visibleSteps, steps.length)} of {steps.length}
        </div>

        {allShown && (example.common_mistakes?.length ?? 0) > 0 && (
          <div className="rounded-lg border border-amber-500/30 bg-amber-500/5 p-3">
            <p className="flex items-center gap-1.5 text-xs font-semibold text-amber-700 dark:text-amber-400">
              <AlertTriangle className="size-3.5" /> Common mistakes
            </p>
            <ul className="mt-1.5 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
              {example.common_mistakes.map((m, i) => (
                <li key={i}>{m}</li>
              ))}
            </ul>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

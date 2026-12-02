"use client";

import * as React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { getSubjectTools } from "@/components/tools/subject-tool";

/** Lightweight pill switcher between a subject's tools — minimal by design. */
export function SubjectToolsPanel({ slug }: { slug: string }) {
  const tools = getSubjectTools(slug);
  const [active, setActive] = React.useState(0);

  if (tools.length === 0) {
    return (
      <Card>
        <CardContent className="py-10 text-center text-sm text-muted-foreground">
          Interactive tools for this subject are in development.
        </CardContent>
      </Card>
    );
  }

  const Active = tools[active].Component;

  return (
    <div className="space-y-3">
      {tools.length > 1 && (
        <div className="flex flex-wrap gap-1.5">
          {tools.map((t, i) => (
            <button
              key={t.label}
              onClick={() => setActive(i)}
              className={cn(
                "rounded-full border px-3 py-1.5 text-xs font-medium transition-colors",
                i === active
                  ? "border-primary bg-primary text-primary-foreground"
                  : "hover:bg-accent",
              )}
            >
              {t.label}
            </button>
          ))}
        </div>
      )}
      <Active />
    </div>
  );
}

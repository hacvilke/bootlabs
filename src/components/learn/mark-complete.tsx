"use client";

import * as React from "react";
import { Check } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

export function MarkLessonComplete({ lessonId }: { lessonId: string }) {
  const [state, setState] = React.useState<"idle" | "saving" | "done">("idle");

  async function markComplete() {
    setState("saving");
    try {
      const res = await fetch("/api/progress", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lesson_id: lessonId, status: "completed" }),
      });
      if (res.status === 401) {
        toast.info("Log in to save your progress.");
        setState("idle");
        return;
      }
      if (!res.ok) throw new Error();
      setState("done");
      toast.success("Lesson marked as complete.");
    } catch {
      toast.error("Could not save progress. Try again.");
      setState("idle");
    }
  }

  return (
    <Button
      onClick={markComplete}
      disabled={state !== "idle"}
      variant={state === "done" ? "secondary" : "default"}
      className="w-full sm:w-auto"
    >
      <Check className="size-4" />
      {state === "done" ? "Completed" : "Mark lesson complete"}
    </Button>
  );
}

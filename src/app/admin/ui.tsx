"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Check, Plus, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  createSubject,
  reviewLesson,
  toggleSubjectPublished,
} from "./actions";
import type { ExamProgramme } from "@/lib/types";

export function AdminSubjectForm({ programmes }: { programmes: ExamProgramme[] }) {
  const router = useRouter();
  const [open, setOpen] = React.useState(false);
  const [programmeId, setProgrammeId] = React.useState<string>("");
  const [pending, setPending] = React.useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setPending(true);
    const fd = new FormData(e.currentTarget);
    fd.set("programme_id", programmeId);
    const res = await createSubject(fd);
    setPending(false);
    if (res?.error) {
      toast.error(res.error);
      return;
    }
    toast.success("Subject created (unpublished).");
    setOpen(false);
    router.refresh();
  }

  if (!open) {
    return (
      <Button variant="outline" size="sm" onClick={() => setOpen(true)}>
        <Plus className="size-4" /> Add subject
      </Button>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-3 rounded-lg border p-3">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="s-name">Name</Label>
          <Input id="s-name" name="name" required placeholder="e.g. Biology" />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="s-slug">Slug</Label>
          <Input id="s-slug" name="slug" required placeholder="e.g. biology" />
        </div>
      </div>
      <div className="space-y-1.5">
        <Label>Examination programme</Label>
        <Select value={programmeId} onValueChange={setProgrammeId}>
          <SelectTrigger>
            <SelectValue placeholder="Select programme" />
          </SelectTrigger>
          <SelectContent>
            {programmes.map((p) => (
              <SelectItem key={p.id} value={p.id}>
                {p.code} — {p.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="s-desc">Description</Label>
        <Textarea id="s-desc" name="description" rows={2} />
      </div>
      <div className="flex gap-2">
        <Button type="submit" size="sm" disabled={pending}>
          {pending ? "Creating…" : "Create subject"}
        </Button>
        <Button type="button" variant="ghost" size="sm" onClick={() => setOpen(false)}>
          Cancel
        </Button>
      </div>
    </form>
  );
}

export function PublishToggle({
  subjectId,
  published,
}: {
  subjectId: string;
  published: boolean;
}) {
  const router = useRouter();
  const [pending, setPending] = React.useState(false);

  async function toggle() {
    setPending(true);
    const res = await toggleSubjectPublished(subjectId, !published);
    setPending(false);
    if (res?.error) toast.error(res.error);
    else router.refresh();
  }

  return (
    <Button
      variant={published ? "secondary" : "default"}
      size="sm"
      onClick={toggle}
      disabled={pending}
    >
      {published ? "Unpublish" : "Publish"}
    </Button>
  );
}

export function ReviewButtons({ lessonId }: { lessonId: string }) {
  const router = useRouter();
  const [pending, setPending] = React.useState(false);

  async function decide(decision: "approved" | "rejected") {
    setPending(true);
    const res = await reviewLesson(lessonId, decision, "");
    setPending(false);
    if (res?.error) toast.error(res.error);
    else {
      toast.success(decision === "approved" ? "Published." : "Sent back to draft.");
      router.refresh();
    }
  }

  return (
    <div className="mt-2 flex gap-2">
      <Button size="sm" disabled={pending} onClick={() => decide("approved")}>
        <Check className="size-4" /> Approve &amp; publish
      </Button>
      <Button
        size="sm"
        variant="outline"
        disabled={pending}
        onClick={() => decide("rejected")}
      >
        <X className="size-4" /> Reject
      </Button>
    </div>
  );
}

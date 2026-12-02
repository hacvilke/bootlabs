import Link from "next/link";
import {
  BookText,
  Calculator,
  ClipboardList,
  FileSpreadsheet,
  Headset,
  Landmark,
  Atom,
  BookOpen,
  Leaf,
  Laptop,
  type LucideIcon,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { Subject } from "@/lib/types";

const icons: Record<string, LucideIcon> = {
  "book-text": BookText,
  calculator: Calculator,
  atom: Atom,
  landmark: Landmark,
  headset: Headset,
  "clipboard-list": ClipboardList,
  "file-spreadsheet": FileSpreadsheet,
  leaf: Leaf,
  laptop: Laptop,
};

export function SubjectCard({ subject }: { subject: Subject }) {
  const Icon = icons[subject.icon ?? ""] ?? BookOpen;
  return (
    <Link
      href={`/subjects/${subject.slug}`}
      className="group flex items-start gap-3 rounded-xl border bg-card p-4 transition-colors hover:border-primary/40 hover:bg-accent/40"
    >
      <span className="mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
        <Icon className="size-5" />
      </span>
      <span className="min-w-0">
        <span className="flex flex-wrap items-center gap-2">
          <span className="text-sm font-semibold">{subject.name}</span>
          {subject.programme && (
            <Badge variant="outline" className="text-[10px]">
              {subject.programme.code}
            </Badge>
          )}
        </span>
        <span className="mt-1 line-clamp-2 block text-[13px] leading-5 text-muted-foreground">
          {subject.description}
        </span>
      </span>
    </Link>
  );
}

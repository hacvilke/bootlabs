"use client";

import * as React from "react";
import { MessageCircleQuestion, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Markdown } from "@/components/learn/markdown";
import { cn } from "@/lib/utils";

interface Msg {
  role: "user" | "assistant";
  content: string;
}

const suggestions = [
  "Explain how to solve 2x + 5 = 17 step by step",
  "What is the difference between speed and velocity?",
  "Give me 3 practice questions on the accounting equation",
  "How do I structure a CSEC persuasive essay?",
];

export default function TutorPage() {
  const [messages, setMessages] = React.useState<Msg[]>([]);
  const [input, setInput] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const endRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  async function send(text?: string) {
    const content = (text ?? input).trim();
    if (!content || loading) return;
    const next: Msg[] = [...messages, { role: "user", content }];
    setMessages(next);
    setInput("");
    setLoading(true);
    try {
      const res = await fetch("/api/tutor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next }),
      });
      const data = await res.json();
      setMessages((m) => [
        ...m,
        {
          role: "assistant",
          content:
            data.reply ?? data.error ?? "Sorry — something went wrong. Try again.",
        },
      ]);
    } catch {
      setMessages((m) => [
        ...m,
        { role: "assistant", content: "Network problem — please try again." },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto flex min-h-[calc(100dvh-8.5rem)] w-full max-w-2xl flex-col px-4 py-6 md:min-h-[calc(100dvh-3.5rem)]">
      <div className="mb-4">
        <h1 className="flex items-center gap-2 text-xl font-semibold tracking-tight">
          <MessageCircleQuestion className="size-5 text-primary" /> AI tutor
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Ask about any topic — get hints, explanations and extra practice.
          Generated questions are JamLearn practice questions, never official
          CXC® past-paper questions.
        </p>
      </div>

      <div className="flex-1 space-y-3 overflow-y-auto pb-4">
        {messages.length === 0 && (
          <div className="grid gap-2 sm:grid-cols-2">
            {suggestions.map((s) => (
              <button
                key={s}
                onClick={() => send(s)}
                className="rounded-lg border bg-card p-3 text-left text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
              >
                {s}
              </button>
            ))}
          </div>
        )}
        {messages.map((m, i) => (
          <div
            key={i}
            className={cn(
              "max-w-[85%] rounded-xl px-3.5 py-2.5 text-sm leading-6",
              m.role === "user"
                ? "ml-auto bg-primary text-primary-foreground"
                : "mr-auto border bg-card",
            )}
          >
            {m.role === "assistant" ? (
              <Markdown className="text-sm [&>*:first-child]:mt-0 [&>*:last-child]:mb-0">
                {m.content}
              </Markdown>
            ) : (
              m.content
            )}
          </div>
        ))}
        {loading && (
          <div className="mr-auto flex max-w-[85%] items-center gap-1.5 rounded-xl border bg-card px-3.5 py-3">
            <span className="size-1.5 animate-bounce rounded-full bg-muted-foreground [animation-delay:0ms]" />
            <span className="size-1.5 animate-bounce rounded-full bg-muted-foreground [animation-delay:120ms]" />
            <span className="size-1.5 animate-bounce rounded-full bg-muted-foreground [animation-delay:240ms]" />
          </div>
        )}
        <div ref={endRef} />
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          send();
        }}
        className="sticky bottom-20 flex gap-2 border-t bg-background pt-3 md:bottom-0 md:pb-3"
      >
        <Input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask the tutor anything…"
          className="h-11"
          aria-label="Message the AI tutor"
        />
        <Button type="submit" size="icon" className="size-11 shrink-0" disabled={loading || !input.trim()}>
          <Send className="size-4" />
        </Button>
      </form>
    </div>
  );
}

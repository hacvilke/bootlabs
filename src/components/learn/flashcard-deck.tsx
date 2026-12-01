"use client";

/**
 * Flashcard revision deck.
 * Flip interaction adapted from Watermelon UI's `flip-card` component
 * (https://ui.watermelon.sh — MIT), reworked for study cards with a
 * lightweight Leitner-style "again / good / easy" rotation.
 */
import * as React from "react";
import { easeOut, motion } from "motion/react";
import { RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { InlineMarkdown } from "@/components/learn/markdown";
import type { Flashcard } from "@/lib/types";

const cardVariants = {
  front: { rotateY: 0, transition: { duration: 0.4, ease: easeOut } },
  back: { rotateY: 180, transition: { duration: 0.4, ease: easeOut } },
};

export function FlashcardDeck({ cards }: { cards: Flashcard[] }) {
  const [queue, setQueue] = React.useState(() => cards.map((_, i) => i));
  const [done, setDone] = React.useState<number[]>([]);
  const [flipped, setFlipped] = React.useState(false);

  const currentIdx = queue[0];
  const card = currentIdx !== undefined ? cards[currentIdx] : undefined;
  const progress = (done.length / cards.length) * 100;

  function grade(g: "again" | "good" | "easy") {
    if (currentIdx === undefined) return;
    setFlipped(false);
    // Small delay so the next card is shown front-side.
    window.setTimeout(() => {
      setQueue((old) => {
        const rest = old.slice(1);
        if (g === "again") {
          // See it again soon — reinsert a few cards later.
          const at = Math.min(2, rest.length);
          return [...rest.slice(0, at), currentIdx, ...rest.slice(at)];
        }
        if (g === "good" && !done.includes(currentIdx) && rest.length > 4) {
          // One more pass at the end for "good".
          return [...rest, currentIdx];
        }
        return rest;
      });
      if (g !== "again") {
        setDone((d) => (d.includes(currentIdx) ? d : [...d, currentIdx]));
      }
    }, 150);
  }

  function restart() {
    setQueue(cards.map((_, i) => i));
    setDone([]);
    setFlipped(false);
  }

  if (!card) {
    return (
      <div className="rounded-xl border bg-card p-8 text-center">
        <p className="text-lg font-semibold">Deck complete 🎉</p>
        <p className="mt-1 text-sm text-muted-foreground">
          You went through all {cards.length} cards.
        </p>
        <Button onClick={restart} variant="outline" className="mt-4">
          <RotateCcw className="size-4" /> Study again
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <Progress value={progress} className="h-1.5" />
        <span className="shrink-0 text-xs text-muted-foreground">
          {done.length}/{cards.length}
        </span>
      </div>

      <div
        className="relative mx-auto h-64 w-full max-w-md cursor-pointer select-none [perspective:1000px]"
        onClick={() => setFlipped((f) => !f)}
        role="button"
        aria-label={flipped ? "Show front of card" : "Show back of card"}
      >
        {/* Front */}
        <motion.div
          className="absolute inset-0 flex flex-col rounded-xl border bg-card p-5 [backface-visibility:hidden]"
          animate={flipped ? "back" : "front"}
          variants={cardVariants}
        >
          {card.tag && (
            <Badge variant="secondary" className="w-fit capitalize">
              {card.tag}
            </Badge>
          )}
          <div className="flex flex-1 items-center justify-center text-center text-base font-medium leading-7">
            <InlineMarkdown>{card.front_md}</InlineMarkdown>
          </div>
          <p className="text-center text-xs text-muted-foreground">
            Tap to reveal
          </p>
        </motion.div>

        {/* Back */}
        <motion.div
          className="absolute inset-0 flex flex-col rounded-xl border border-primary/40 bg-accent/50 p-5 [backface-visibility:hidden]"
          initial={{ rotateY: 180 }}
          animate={flipped ? "front" : "back"}
          variants={{
            front: { rotateY: 360, transition: { duration: 0.4, ease: easeOut } },
            back: { rotateY: 180, transition: { duration: 0.4, ease: easeOut } },
          }}
        >
          <div className="flex flex-1 items-center justify-center text-center text-[15px] leading-7">
            <InlineMarkdown>{card.back_md}</InlineMarkdown>
          </div>
          <p className="text-center text-xs text-muted-foreground">
            Tap to flip back
          </p>
        </motion.div>
      </div>

      <div className="mx-auto grid max-w-md grid-cols-3 gap-2">
        <Button
          variant="outline"
          className="border-destructive/40 text-destructive hover:bg-destructive/10"
          onClick={() => grade("again")}
        >
          Again
        </Button>
        <Button variant="outline" onClick={() => grade("good")}>
          Good
        </Button>
        <Button
          variant="outline"
          className="border-primary/40 text-primary hover:bg-primary/10"
          onClick={() => grade("easy")}
        >
          Easy
        </Button>
      </div>
    </div>
  );
}

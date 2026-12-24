"use client";

import { useMemo, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  CEFR_LEVELS,
  pickSentences,
  type CefrLevel,
  type DutchSentence,
} from "@/lib/dutch-sentences";
import { compareTyping, type CharStatus } from "@/lib/dutch-typing";
import { cn } from "@/lib/utils";

const BATCH_SIZE = 3;

function statusClass(status: CharStatus): string {
  switch (status) {
    case "correct":
      return "text-orange-700 dark:text-orange-400";
    case "incorrect":
    case "extra":
      return "rounded-sm bg-destructive/15 text-destructive";
    case "missing":
      return "text-foreground/70 underline decoration-2 underline-offset-4";
    default:
      return "text-muted-foreground";
  }
}

export function DutchPractice({ sentences }: { sentences: DutchSentence[] }) {
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const [level, setLevel] = useState<CefrLevel>("A1");
  const [batch, setBatch] = useState<DutchSentence[]>([]);
  const [index, setIndex] = useState(0);
  const [typed, setTyped] = useState("");
  const [usedIds, setUsedIds] = useState<string[]>([]);
  const [showTranslation, setShowTranslation] = useState(true);
  const [finishedBatch, setFinishedBatch] = useState(false);

  const current = batch[index];
  const comparison = useMemo(
    () => (current ? compareTyping(current.dutch, typed) : null),
    [current, typed]
  );

  function loadBatch(nextLevel: CefrLevel, excludeIds: string[]) {
    const nextBatch = pickSentences(nextLevel, BATCH_SIZE, excludeIds, sentences);
    setBatch(nextBatch);
    setIndex(0);
    setTyped("");
    setFinishedBatch(false);
    setUsedIds([...excludeIds, ...nextBatch.map((sentence) => sentence.id)]);
    queueMicrotask(() => inputRef.current?.focus());
  }

  function handleLevelChange(nextLevel: CefrLevel) {
    setLevel(nextLevel);
    setBatch([]);
    setIndex(0);
    setTyped("");
    setFinishedBatch(false);
    setUsedIds([]);
  }

  function goNext() {
    if (!comparison?.complete) return;
    if (index >= batch.length - 1) {
      setFinishedBatch(true);
      return;
    }
    setIndex((value) => value + 1);
    setTyped("");
    queueMicrotask(() => inputRef.current?.focus());
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2" role="group" aria-label="CEFR level">
          {CEFR_LEVELS.map((item) => (
            <Button
              key={item}
              type="button"
              size="sm"
              variant={level === item ? "default" : "outline"}
              onClick={() => handleLevelChange(item)}
              aria-pressed={level === item}
            >
              {item}
            </Button>
          ))}
        </div>
        {batch.length === 0 ? (
          <Button type="button" onClick={() => loadBatch(level, usedIds)}>
            Load sentences
          </Button>
        ) : null}
      </div>

      {batch.length === 0 ? (
        <p className="text-sm text-muted-foreground">
          Choose a level, then load a few sentences to start typing.
        </p>
      ) : finishedBatch ? (
        <Card>
          <CardHeader>
            <p className="text-sm text-muted-foreground font-mono">
              {level} · {batch.length} sentences typed
            </p>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Nice work. Load another small set at this level when you are ready.
            </p>
          </CardContent>
          <CardFooter>
            <Button type="button" onClick={() => loadBatch(level, usedIds)}>
              Load more
            </Button>
          </CardFooter>
        </Card>
      ) : current && comparison ? (
        <Card>
          <CardHeader className="gap-3">
            <div className="flex items-center justify-between gap-3">
              <p className="text-xs text-muted-foreground font-mono">
                {current.level} · {index + 1} / {batch.length}
              </p>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => setShowTranslation((value) => !value)}
              >
                {showTranslation ? "Hide translation" : "Show translation"}
              </Button>
            </div>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <div
              className="relative cursor-text rounded-lg border bg-background px-3 py-3"
              onClick={() => inputRef.current?.focus()}
            >
              <p
                lang="nl"
                className="min-h-8 whitespace-pre-wrap break-words text-lg leading-8 tracking-tight"
                aria-hidden="true"
              >
                {comparison.display.map((item, charIndex) => (
                  <span key={`${charIndex}-${item.char}-${item.status}`}>
                    {charIndex === comparison.caretIndex ? (
                      <span className="ml-px inline-block h-5 w-px translate-y-0.5 animate-pulse bg-foreground align-middle" />
                    ) : null}
                    <span className={statusClass(item.status)}>{item.char}</span>
                  </span>
                ))}
                {comparison.caretIndex >= comparison.display.length ? (
                  <span className="ml-px inline-block h-5 w-px translate-y-0.5 animate-pulse bg-foreground align-middle" />
                ) : null}
              </p>
              <label className="sr-only" htmlFor="dutch-typing-input">
                Type the Dutch sentence
              </label>
              <textarea
                id="dutch-typing-input"
                ref={inputRef}
                value={typed}
                onChange={(event) => setTyped(event.target.value.replace(/\n/g, ""))}
                onKeyDown={(event) => {
                  if (event.key === "Enter") {
                    event.preventDefault();
                    goNext();
                  }
                }}
                lang="nl"
                autoComplete="off"
                autoCapitalize="off"
                autoCorrect="off"
                spellCheck={false}
                rows={2}
                className="absolute inset-0 h-full w-full resize-none bg-transparent px-3 py-3 text-lg leading-8 text-transparent caret-transparent outline-none"
              />
            </div>

            <div aria-live="polite" className="min-h-5 text-sm">
              {comparison.complete ? (
                <p className="text-orange-700 dark:text-orange-400">
                  Correct. Press Enter or continue to the next sentence.
                </p>
              ) : comparison.messages.length > 0 ? (
                <ul className="flex flex-col gap-1 text-destructive">
                  {comparison.messages.map((message) => (
                    <li key={message}>{message}</li>
                  ))}
                </ul>
              ) : (
                <p className="text-muted-foreground">
                  Type the Dutch sentence above.
                </p>
              )}
            </div>

            {showTranslation ? (
              <div className="flex flex-col gap-3">
                <Separator />
                <div>
                  <p className="text-xs text-muted-foreground font-mono mb-1">
                    English
                  </p>
                  <p className="text-sm text-muted-foreground">{current.english}</p>
                </div>
              </div>
            ) : null}
          </CardContent>
          <CardFooter className="justify-end">
            <Button
              type="button"
              onClick={goNext}
              disabled={!comparison.complete}
              className={cn(!comparison.complete && "opacity-50")}
            >
              {index >= batch.length - 1 ? "Finish" : "Next sentence"}
            </Button>
          </CardFooter>
        </Card>
      ) : null}

      <p className="sr-only">{sentences.length} Dutch sentences available.</p>
    </div>
  );
}

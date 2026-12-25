"use client";

import { useLayoutEffect, useMemo, useRef, useState } from "react";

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
import {
  compareTyping,
  displayIndexForTypedCaret,
  typedIndexForDisplayCaret,
  type CharStatus,
} from "@/lib/dutch-typing";
import { cn } from "@/lib/utils";

const BATCH_SIZE = 3;
const TAP_MOVE_PX = 8;
const IGNORE_MOUSE_AFTER_TOUCH_MS = 700;

type PointerGesture = {
  pointerId: number;
  x: number;
  y: number;
  dragged: boolean;
  pointerType: string;
};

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

type CaretRange = {
  start: number;
  end: number;
  focus: number;
};

function readCaret(input: HTMLTextAreaElement): CaretRange {
  const start = input.selectionStart ?? 0;
  const end = input.selectionEnd ?? 0;
  return {
    start,
    end,
    focus: input.selectionDirection === "backward" ? start : end,
  };
}

function displayCaretFromPoint(
  root: HTMLElement,
  clientX: number,
  clientY: number
): number {
  const chars = [...root.querySelectorAll<HTMLElement>("[data-display-index]")];
  if (chars.length === 0) {
    return 0;
  }

  let bestIndex = 0;
  let bestDistance = Number.POSITIVE_INFINITY;

  for (const node of chars) {
    const rect = node.getBoundingClientRect();
    const index = Number(node.dataset.displayIndex);
    const beforeX = rect.left;
    const afterX = rect.right;
    const midY = rect.top + rect.height / 2;
    const vertical = Math.abs(clientY - midY);
    const beforeDistance = vertical * 1000 + Math.abs(clientX - beforeX);
    const afterDistance = vertical * 1000 + Math.abs(clientX - afterX);

    if (beforeDistance < bestDistance) {
      bestDistance = beforeDistance;
      bestIndex = index;
    }
    if (afterDistance < bestDistance) {
      bestDistance = afterDistance;
      bestIndex = index + 1;
    }
  }

  return bestIndex;
}

export function DutchPractice({ sentences }: { sentences: DutchSentence[] }) {
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const displayRef = useRef<HTMLParagraphElement>(null);
  const pointerGestureRef = useRef<PointerGesture | null>(null);
  const ignoreMouseUpUntilRef = useRef(0);
  const pendingTouchTapRef = useRef<{ x: number; y: number } | null>(null);
  const [level, setLevel] = useState<CefrLevel>("A1");
  const [batch, setBatch] = useState<DutchSentence[]>([]);
  const [index, setIndex] = useState(0);
  const [typed, setTyped] = useState("");
  const [caret, setCaret] = useState<CaretRange>({ start: 0, end: 0, focus: 0 });
  const [usedIds, setUsedIds] = useState<string[]>([]);
  const [showTranslation, setShowTranslation] = useState(true);
  const [finishedBatch, setFinishedBatch] = useState(false);

  const current = batch[index];
  const comparison = useMemo(
    () => (current ? compareTyping(current.dutch, typed) : null),
    [current, typed]
  );
  const caretDisplayIndex = comparison
    ? displayIndexForTypedCaret(comparison.display, caret.focus)
    : 0;
  const selectionStartIndex = comparison
    ? displayIndexForTypedCaret(comparison.display, Math.min(caret.start, caret.end))
    : 0;
  const selectionEndIndex = comparison
    ? displayIndexForTypedCaret(comparison.display, Math.max(caret.start, caret.end))
    : 0;

  useLayoutEffect(() => {
    const input = inputRef.current;
    if (!input || document.activeElement !== input) {
      return;
    }
    if (input.selectionStart !== caret.start || input.selectionEnd !== caret.end) {
      input.setSelectionRange(
        caret.start,
        caret.end,
        caret.focus === caret.start && caret.start !== caret.end
          ? "backward"
          : "forward"
      );
    }
  }, [caret, typed, comparison]);

  function syncCaret(input: HTMLTextAreaElement) {
    setCaret(readCaret(input));
  }

  function focusInput(nextCaret: CaretRange = { start: 0, end: 0, focus: 0 }) {
    setCaret(nextCaret);
    queueMicrotask(() => {
      const input = inputRef.current;
      if (!input) return;
      input.focus();
      input.setSelectionRange(nextCaret.start, nextCaret.end);
    });
  }

  function loadBatch(nextLevel: CefrLevel, excludeIds: string[]) {
    const nextBatch = pickSentences(nextLevel, BATCH_SIZE, excludeIds, sentences);
    setBatch(nextBatch);
    setIndex(0);
    setTyped("");
    setFinishedBatch(false);
    setUsedIds([...excludeIds, ...nextBatch.map((sentence) => sentence.id)]);
    focusInput();
  }

  function handleLevelChange(nextLevel: CefrLevel) {
    setLevel(nextLevel);
    setBatch([]);
    setIndex(0);
    setTyped("");
    setCaret({ start: 0, end: 0, focus: 0 });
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
    focusInput();
  }

  function placeCaretFromPointer(clientX: number, clientY: number) {
    const input = inputRef.current;
    const display = displayRef.current;
    if (!input || !display || !comparison) {
      return;
    }

    const displayCaret = displayCaretFromPoint(display, clientX, clientY);
    const typedCaret = Math.min(
      typed.length,
      typedIndexForDisplayCaret(comparison.display, displayCaret)
    );
    input.focus();
    input.setSelectionRange(typedCaret, typedCaret);
    setCaret({ start: typedCaret, end: typedCaret, focus: typedCaret });
  }

  function handlePointerDown(event: React.PointerEvent<HTMLDivElement>) {
    if (event.pointerType === "mouse" && event.button !== 0) {
      return;
    }
    pointerGestureRef.current = {
      pointerId: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      dragged: false,
      pointerType: event.pointerType,
    };
  }

  function handlePointerMove(event: React.PointerEvent<HTMLDivElement>) {
    const gesture = pointerGestureRef.current;
    if (!gesture || gesture.pointerId !== event.pointerId) {
      return;
    }
    const moved = Math.hypot(event.clientX - gesture.x, event.clientY - gesture.y);
    if (moved > TAP_MOVE_PX) {
      gesture.dragged = true;
    }
  }

  function handlePointerUp(event: React.PointerEvent<HTMLDivElement>) {
    if (event.pointerType === "mouse" && event.button !== 0) {
      return;
    }

    const gesture = pointerGestureRef.current;
    pointerGestureRef.current = null;

    if (event.pointerType !== "mouse") {
      ignoreMouseUpUntilRef.current = Date.now() + IGNORE_MOUSE_AFTER_TOUCH_MS;
    }

    const dragged =
      gesture?.pointerId === event.pointerId ? gesture.dragged : false;
    if (dragged) {
      pendingTouchTapRef.current = null;
      const input = inputRef.current;
      if (input) {
        syncCaret(input);
      }
      return;
    }

    if (event.pointerType !== "mouse") {
      pendingTouchTapRef.current = { x: event.clientX, y: event.clientY };
    } else {
      pendingTouchTapRef.current = null;
    }

    placeCaretFromPointer(event.clientX, event.clientY);
  }

  function handlePointerCancel(event: React.PointerEvent<HTMLDivElement>) {
    if (pointerGestureRef.current?.pointerId === event.pointerId) {
      pointerGestureRef.current = null;
    }
  }

  function handleMouseUp(event: React.MouseEvent<HTMLDivElement>) {
    if (event.button !== 0) {
      return;
    }
    if (Date.now() >= ignoreMouseUpUntilRef.current) {
      return;
    }

    event.preventDefault();
    const pendingTap = pendingTouchTapRef.current;
    pendingTouchTapRef.current = null;
    if (pendingTap) {
      placeCaretFromPointer(pendingTap.x, pendingTap.y);
    }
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
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerCancel}
              onMouseUp={handleMouseUp}
            >
              <p
                ref={displayRef}
                lang="nl"
                className="min-h-8 whitespace-pre-wrap break-words text-lg leading-8 tracking-tight"
                aria-hidden="true"
              >
                {comparison.display.map((item, charIndex) => {
                  const selected =
                    caret.start !== caret.end &&
                    charIndex >= selectionStartIndex &&
                    charIndex < selectionEndIndex;
                  return (
                    <span key={`${charIndex}-${item.char}-${item.status}`}>
                      {charIndex === caretDisplayIndex ? (
                        <span className="ml-px inline-block h-5 w-px translate-y-0.5 animate-pulse bg-foreground align-middle" />
                      ) : null}
                      <span
                        data-display-index={charIndex}
                        className={cn(
                          statusClass(item.status),
                          selected && "rounded-sm bg-orange-500/20"
                        )}
                      >
                        {item.char}
                      </span>
                    </span>
                  );
                })}
                {caretDisplayIndex >= comparison.display.length ? (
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
                onChange={(event) => {
                  pendingTouchTapRef.current = null;
                  const nextTyped = event.target.value.replace(/\n/g, "");
                  setTyped(nextTyped);
                  setCaret(readCaret(event.target));
                }}
                onSelect={(event) => syncCaret(event.currentTarget)}
                onKeyUp={(event) => syncCaret(event.currentTarget)}
                onKeyDown={(event) => {
                  pendingTouchTapRef.current = null;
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

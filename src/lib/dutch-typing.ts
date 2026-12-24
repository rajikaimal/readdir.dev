export type CharStatus = "pending" | "correct" | "incorrect" | "extra" | "missing";

export type DisplayChar = {
  char: string;
  status: CharStatus;
};

export type TypingComparison = {
  display: DisplayChar[];
  missingWords: string[];
  extraWords: string[];
  messages: string[];
  complete: boolean;
  caretIndex: number;
};

type WordToken = {
  text: string;
};

function normalize(value: string): string {
  return value.normalize("NFC");
}

function tokenize(value: string): WordToken[] {
  return value.match(/\S+/g)?.map((text) => ({ text })) ?? [];
}

function findExact(words: WordToken[], fromIndex: number, text: string): number {
  for (let i = fromIndex; i < words.length; i += 1) {
    if (words[i].text === text) {
      return i;
    }
  }
  return -1;
}

function findLaterPrefix(words: WordToken[], fromIndex: number, text: string): number {
  for (let i = fromIndex; i < words.length; i += 1) {
    if (words[i].text.startsWith(text)) {
      return i;
    }
  }
  return -1;
}

function firstMismatchMessage(expected: string, typed: string): string | null {
  const shared = Math.min(expected.length, typed.length);
  for (let i = 0; i < shared; i += 1) {
    if (expected[i] !== typed[i]) {
      return `Expected “${expected[i]}”, typed “${typed[i]}”`;
    }
  }
  if (typed.length > expected.length) {
    return "Extra text";
  }
  return null;
}

function compareWordChars(
  expected: string,
  typed: string,
  remainder: "pending" | "missing"
): DisplayChar[] {
  const chars: DisplayChar[] = [];
  const shared = Math.min(expected.length, typed.length);

  for (let i = 0; i < shared; i += 1) {
    const matches = typed[i] === expected[i];
    chars.push({
      char: matches ? expected[i] : typed[i],
      status: matches ? "correct" : "incorrect",
    });
  }

  if (typed.length > expected.length) {
    for (let i = expected.length; i < typed.length; i += 1) {
      chars.push({ char: typed[i], status: "extra" });
    }
  } else {
    for (let i = typed.length; i < expected.length; i += 1) {
      chars.push({ char: expected[i], status: remainder });
    }
  }

  return chars;
}

function pushWord(display: DisplayChar[], text: string, status: CharStatus) {
  for (const char of text) {
    display.push({ char, status });
  }
}

function pushSpace(display: DisplayChar[], status: CharStatus) {
  if (display.length > 0) {
    display.push({ char: " ", status });
  }
}

function caretAfterTyped(display: DisplayChar[]): number {
  for (let i = display.length - 1; i >= 0; i -= 1) {
    const status = display[i].status;
    if (status === "correct" || status === "incorrect" || status === "extra") {
      return i + 1;
    }
  }
  return 0;
}

function isTypedStatus(status: CharStatus): boolean {
  return status === "correct" || status === "incorrect" || status === "extra";
}

export function displayIndexForTypedCaret(
  display: DisplayChar[],
  typedCaret: number
): number {
  if (typedCaret <= 0) {
    return 0;
  }

  let seen = 0;
  for (let i = 0; i < display.length; i += 1) {
    if (!isTypedStatus(display[i].status)) {
      continue;
    }
    seen += 1;
    if (seen === typedCaret) {
      return i + 1;
    }
  }

  return display.length;
}

export function typedIndexForDisplayCaret(
  display: DisplayChar[],
  displayCaret: number
): number {
  let typedIndex = 0;
  const limit = Math.max(0, Math.min(displayCaret, display.length));
  for (let i = 0; i < limit; i += 1) {
    if (isTypedStatus(display[i].status)) {
      typedIndex += 1;
    }
  }
  return typedIndex;
}

export function compareTyping(targetRaw: string, typedRaw: string): TypingComparison {
  const target = normalize(targetRaw);
  let typed = normalize(typedRaw);

  if (typed.endsWith(" ") && typed.trimEnd() === target) {
    typed = typed.trimEnd();
  }

  if (typed.length === 0) {
    return {
      display: [...target].map((char) => ({ char, status: "pending" as const })),
      missingWords: [],
      extraWords: [],
      messages: [],
      complete: false,
      caretIndex: 0,
    };
  }

  if (typed === target) {
    return {
      display: [...target].map((char) => ({ char, status: "correct" as const })),
      missingWords: [],
      extraWords: [],
      messages: [],
      complete: true,
      caretIndex: target.length,
    };
  }

  const targetWords = tokenize(target);
  const typedWords = tokenize(typed);
  const typedEndsWithSpace = /\s$/.test(typed);
  const completedCount = typedEndsWithSpace
    ? typedWords.length
    : Math.max(typedWords.length - 1, 0);
  const inProgress =
    !typedEndsWithSpace && typedWords.length > 0
      ? typedWords[typedWords.length - 1].text
      : "";

  const display: DisplayChar[] = [];
  const missingWords: string[] = [];
  const extraWords: string[] = [];
  let targetIndex = 0;
  let mismatchMessage: string | null = null;
  let renderedCurrentWord = false;

  const markMissingThrough = (endIndex: number) => {
    for (let i = targetIndex; i < endIndex; i += 1) {
      missingWords.push(targetWords[i].text);
      pushSpace(display, "missing");
      pushWord(display, targetWords[i].text, "missing");
    }
    targetIndex = endIndex;
  };

  for (let typedIndex = 0; typedIndex < completedCount; typedIndex += 1) {
    const typedWord = typedWords[typedIndex].text;
    const current = targetWords[targetIndex];

    if (current && typedWord === current.text) {
      pushSpace(display, "correct");
      pushWord(display, typedWord, "correct");
      targetIndex += 1;
      continue;
    }

    const later = findExact(
      targetWords,
      targetIndex + (current ? 1 : 0),
      typedWord
    );
    if (later !== -1) {
      markMissingThrough(later);
      pushSpace(display, "correct");
      pushWord(display, typedWord, "correct");
      targetIndex = later + 1;
      continue;
    }

    const nextTyped = typedWords[typedIndex + 1]?.text;
    const nextMatchesCurrent = Boolean(current && nextTyped === current.text);

    if (current && !nextMatchesCurrent) {
      pushSpace(display, "correct");
      display.push(...compareWordChars(current.text, typedWord, "missing"));
      mismatchMessage ??=
        firstMismatchMessage(current.text, typedWord) ??
        `Expected “${current.text}”, typed “${typedWord}”`;
      targetIndex += 1;
      continue;
    }

    extraWords.push(typedWord);
    pushSpace(display, "extra");
    pushWord(display, typedWord, "extra");
  }

  if (inProgress) {
    const current = targetWords[targetIndex];
    const laterExact = findExact(
      targetWords,
      targetIndex + (current ? 1 : 0),
      inProgress
    );
    const laterPrefix = findLaterPrefix(
      targetWords,
      targetIndex + (current ? 1 : 0),
      inProgress
    );
    const skipToLater =
      current !== undefined &&
      !current.text.startsWith(inProgress) &&
      (laterExact !== -1 || laterPrefix !== -1);

    if (skipToLater) {
      const later = laterExact !== -1 ? laterExact : laterPrefix;
      markMissingThrough(later);
      pushSpace(display, "correct");
      display.push(
        ...compareWordChars(targetWords[later].text, inProgress, "pending")
      );
      renderedCurrentWord = true;
      if (inProgress === targetWords[later].text) {
        targetIndex = later + 1;
        renderedCurrentWord = false;
      }
    } else if (current) {
      pushSpace(display, "correct");
      display.push(...compareWordChars(current.text, inProgress, "pending"));
      mismatchMessage ??= firstMismatchMessage(current.text, inProgress);
      renderedCurrentWord = true;
      if (inProgress === current.text || inProgress.length >= current.text.length) {
        targetIndex += 1;
        renderedCurrentWord = false;
      }
    } else {
      extraWords.push(inProgress);
      pushSpace(display, "extra");
      pushWord(display, inProgress, "extra");
    }
  }

  if (typedEndsWithSpace && !renderedCurrentWord && targetIndex < targetWords.length) {
    pushSpace(display, "correct");
  }

  const remainderStart = renderedCurrentWord ? targetIndex + 1 : targetIndex;
  for (let i = remainderStart; i < targetWords.length; i += 1) {
    if (!(typedEndsWithSpace && i === remainderStart && !renderedCurrentWord)) {
      pushSpace(display, "pending");
    }
    pushWord(display, targetWords[i].text, "pending");
  }

  const messages: string[] = [];
  if (mismatchMessage && missingWords.length === 0) {
    messages.push(mismatchMessage);
  }
  if (missingWords.length === 1) {
    messages.push(`Missing word: ${missingWords[0]}`);
  } else if (missingWords.length > 1) {
    messages.push(`Missing words: ${missingWords.join(", ")}`);
  }
  if (extraWords.length === 1) {
    messages.push(`Extra word: ${extraWords[0]}`);
  } else if (extraWords.length > 1) {
    messages.push(`Extra words: ${extraWords.join(", ")}`);
  }
  if (
    typed.length > target.length &&
    extraWords.length === 0 &&
    !messages.includes("Extra text")
  ) {
    messages.push("Extra text");
  }

  return {
    display,
    missingWords,
    extraWords,
    messages: messages.slice(0, 3),
    complete: false,
    caretIndex: caretAfterTyped(display),
  };
}

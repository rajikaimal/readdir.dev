"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from "react";

import {
  FigureCape,
  FigureGuard,
  FigureScout,
  FigureWrap,
  JacketMark,
  KunaiMark,
} from "@/components/home-swap-art";

type SlotId =
  | "left-upper"
  | "left-mid"
  | "left-lower"
  | "right-upper"
  | "right-mid"
  | "right-lower"
  | "upper-left"
  | "upper-right"
  | "lower-left"
  | "lower-right";

type FigureId = "scout" | "cape" | "wrap" | "guard";
type PropId = "kunai" | "jacket";
type Occupant =
  | { kind: "figure"; id: FigureId }
  | { kind: "prop"; id: PropId };

type Slot = {
  id: SlotId;
  side: "left" | "right";
  className: string;
};

const DESKTOP_SLOTS: Slot[] = [
  { id: "left-upper", side: "left", className: "left-[4%] top-[16%]" },
  { id: "left-mid", side: "left", className: "left-[3%] top-[46%]" },
  { id: "left-lower", side: "left", className: "left-[5%] top-[76%]" },
  { id: "right-upper", side: "right", className: "right-[4%] top-[20%]" },
  { id: "right-mid", side: "right", className: "right-[3%] top-[48%]" },
  { id: "right-lower", side: "right", className: "right-[5%] top-[76%]" },
];

const MOBILE_SLOTS: Slot[] = [
  { id: "upper-left", side: "left", className: "left-2 top-[5.5rem]" },
  { id: "upper-right", side: "right", className: "right-2 top-[5.5rem]" },
  { id: "lower-left", side: "left", className: "left-3 bottom-16" },
  { id: "lower-right", side: "right", className: "right-3 bottom-16" },
];

const DESKTOP_INITIAL: Record<string, Occupant> = {
  "left-upper": { kind: "figure", id: "scout" },
  "left-mid": { kind: "prop", id: "kunai" },
  "left-lower": { kind: "figure", id: "cape" },
  "right-upper": { kind: "prop", id: "jacket" },
  "right-mid": { kind: "figure", id: "wrap" },
  "right-lower": { kind: "figure", id: "guard" },
};

const MOBILE_INITIAL: Record<string, Occupant> = {
  "upper-left": { kind: "prop", id: "kunai" },
  "upper-right": { kind: "prop", id: "jacket" },
  "lower-left": { kind: "figure", id: "scout" },
  "lower-right": { kind: "figure", id: "cape" },
};

const FIGURES: Record<
  FigureId,
  { label: string; Art: typeof FigureScout }
> = {
  scout: { label: "Ninja figure", Art: FigureScout },
  cape: { label: "Ninja figure", Art: FigureCape },
  wrap: { label: "Ninja figure", Art: FigureWrap },
  guard: { label: "Ninja figure", Art: FigureGuard },
};

const CUE_MS = 120;
const DRAIN_MS = 70;
const FLASH_MS = 33;
const ARRIVAL_MS = 150;
const COOLDOWN_MS = 700;
const TAP_SLOP_PX = 10;

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function SwapCueRings({ slotClass }: { slotClass: string }) {
  return (
    <div
      aria-hidden="true"
      data-swap-cue="rings"
      className={`swap-rings absolute size-14 md:size-16 ${slotClass}`}
    >
      <span className="swap-ring swap-ring-outer" />
      <span className="swap-ring swap-ring-mid" />
      <span className="swap-ring swap-ring-inner" />
    </div>
  );
}

function SwapArrivalRing({ slotClass }: { slotClass: string }) {
  return (
    <div
      aria-hidden="true"
      data-swap-arrival="ring"
      className={`swap-rings absolute size-14 md:size-16 ${slotClass}`}
    >
      <span className="swap-ring swap-ring-arrival" />
    </div>
  );
}

function slotForFigure(
  occupants: Record<string, Occupant>,
  figureId: FigureId,
): SlotId | null {
  const entry = Object.entries(occupants).find(
    ([, occupant]) => occupant.kind === "figure" && occupant.id === figureId,
  );
  return (entry?.[0] as SlotId | undefined) ?? null;
}

function pickPropSlot(
  slots: Slot[],
  occupants: Record<string, Occupant>,
  fromSlot: Slot,
): Slot | null {
  const propSlots = slots.filter(
    (slot) => occupants[slot.id]?.kind === "prop",
  );
  if (propSlots.length === 0) {
    return null;
  }
  const opposite = propSlots.filter((slot) => slot.side !== fromSlot.side);
  if (opposite.length > 0) {
    return opposite[opposite.length - 1] ?? null;
  }
  return propSlots[propSlots.length - 1] ?? null;
}

export function HomeSwapStage() {
  const [mobile, setMobile] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [occupants, setOccupants] =
    useState<Record<string, Occupant>>(DESKTOP_INITIAL);
  const [cue, setCue] = useState<{ from: SlotId; to: SlotId } | null>(null);
  const [draining, setDraining] = useState(false);
  const [flash, setFlash] = useState(false);
  const [arrivalSlot, setArrivalSlot] = useState<SlotId | null>(null);
  const coolingDown = useRef(false);
  const cooldownTimer = useRef<number | null>(null);
  const activeFigure = useRef<FigureId | null>(null);
  const cueTimer = useRef<number | null>(null);
  const drainTimer = useRef<number | null>(null);
  const flashTimer = useRef<number | null>(null);
  const arrivalTimer = useRef<number | null>(null);
  const lastPointerType = useRef<string>("mouse");
  const tapStart = useRef<{ x: number; y: number } | null>(null);
  const tapMoved = useRef(false);
  const slotsRef = useRef<Slot[]>(DESKTOP_SLOTS);
  const occupantsRef = useRef(occupants);

  const slots = mobile ? MOBILE_SLOTS : DESKTOP_SLOTS;

  useEffect(() => {
    slotsRef.current = slots;
  }, [slots]);

  useEffect(() => {
    occupantsRef.current = occupants;
  }, [occupants]);

  const clearCueTimers = useCallback(() => {
    if (cueTimer.current !== null) {
      window.clearTimeout(cueTimer.current);
      cueTimer.current = null;
    }
    if (drainTimer.current !== null) {
      window.clearTimeout(drainTimer.current);
      drainTimer.current = null;
    }
  }, []);

  const clearEffectTimers = useCallback(() => {
    if (flashTimer.current !== null) {
      window.clearTimeout(flashTimer.current);
      flashTimer.current = null;
    }
    if (arrivalTimer.current !== null) {
      window.clearTimeout(arrivalTimer.current);
      arrivalTimer.current = null;
    }
  }, []);

  const resetEffects = useCallback(() => {
    clearCueTimers();
    clearEffectTimers();
    setCue(null);
    setDraining(false);
    setFlash(false);
    setArrivalSlot(null);
  }, [clearCueTimers, clearEffectTimers]);

  useEffect(() => {
    const mobileQuery = window.matchMedia("(max-width: 767px)");
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const syncMobile = () => {
      const nextMobile = mobileQuery.matches;
      setMobile(nextMobile);
      setOccupants(nextMobile ? MOBILE_INITIAL : DESKTOP_INITIAL);
      resetEffects();
    };
    const syncMotion = () => setReduceMotion(motionQuery.matches);

    syncMobile();
    syncMotion();
    mobileQuery.addEventListener("change", syncMobile);
    motionQuery.addEventListener("change", syncMotion);
    return () => {
      mobileQuery.removeEventListener("change", syncMobile);
      motionQuery.removeEventListener("change", syncMotion);
    };
  }, [resetEffects]);

  useEffect(() => {
    const onVisibility = () => {
      if (document.hidden && cueTimer.current !== null) {
        resetEffects();
      }
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      clearCueTimers();
      clearEffectTimers();
      if (cooldownTimer.current !== null) {
        window.clearTimeout(cooldownTimer.current);
      }
    };
  }, [clearCueTimers, clearEffectTimers, resetEffects]);

  function startCooldown() {
    coolingDown.current = true;
    if (cooldownTimer.current !== null) {
      window.clearTimeout(cooldownTimer.current);
    }
    cooldownTimer.current = window.setTimeout(() => {
      coolingDown.current = false;
      cooldownTimer.current = null;
    }, COOLDOWN_MS);
  }

  function commitSwap(fromId: SlotId, toId: SlotId, withEffects: boolean) {
    setOccupants((current) => {
      const from = current[fromId];
      const to = current[toId];
      if (!from || !to || from.kind !== "figure" || to.kind !== "prop") {
        return current;
      }
      return {
        ...current,
        [fromId]: to,
        [toId]: from,
      };
    });
    startCooldown();
    clearCueTimers();
    setCue(null);
    setDraining(false);
    if (!withEffects) {
      return;
    }
    setFlash(true);
    setArrivalSlot(toId);
    flashTimer.current = window.setTimeout(() => {
      flashTimer.current = null;
      setFlash(false);
    }, FLASH_MS);
    arrivalTimer.current = window.setTimeout(() => {
      arrivalTimer.current = null;
      setArrivalSlot(null);
    }, ARRIVAL_MS);
  }

  function requestSwap(figureId: FigureId) {
    if (coolingDown.current || cueTimer.current !== null) {
      return;
    }
    const current = occupantsRef.current;
    const fromId = slotForFigure(current, figureId);
    const fromSlot = slotsRef.current.find((slot) => slot.id === fromId);
    if (!fromId || !fromSlot) {
      return;
    }
    const target = pickPropSlot(slotsRef.current, current, fromSlot);
    if (!target) {
      return;
    }
    if (prefersReducedMotion() || reduceMotion) {
      commitSwap(fromId, target.id, false);
      return;
    }
    setCue({ from: fromId, to: target.id });
    drainTimer.current = window.setTimeout(() => {
      drainTimer.current = null;
      setDraining(true);
    }, CUE_MS - DRAIN_MS);
    cueTimer.current = window.setTimeout(() => {
      cueTimer.current = null;
      commitSwap(fromId, target.id, true);
    }, CUE_MS);
  }

  function onFigurePointerEnter(
    event: PointerEvent<HTMLButtonElement>,
    figureId: FigureId,
  ) {
    lastPointerType.current = event.pointerType;
    if (event.pointerType === "touch") {
      return;
    }
    if (activeFigure.current === figureId) {
      return;
    }
    activeFigure.current = figureId;
    requestSwap(figureId);
  }

  function onFigurePointerLeave(figureId: FigureId) {
    if (activeFigure.current === figureId) {
      activeFigure.current = null;
    }
  }

  function onFigurePointerDown(event: PointerEvent<HTMLButtonElement>) {
    lastPointerType.current = event.pointerType;
    tapStart.current = { x: event.clientX, y: event.clientY };
    tapMoved.current = false;
  }

  function onFigurePointerMove(event: PointerEvent<HTMLButtonElement>) {
    if (!tapStart.current) {
      return;
    }
    const dx = event.clientX - tapStart.current.x;
    const dy = event.clientY - tapStart.current.y;
    if (Math.hypot(dx, dy) > TAP_SLOP_PX) {
      tapMoved.current = true;
    }
  }

  function onFigureClick(figureId: FigureId) {
    if (lastPointerType.current === "mouse") {
      return;
    }
    if (tapMoved.current) {
      return;
    }
    requestSwap(figureId);
  }

  function onFigureKeyDown(
    event: KeyboardEvent<HTMLButtonElement>,
    figureId: FigureId,
  ) {
    if (event.key !== "Enter" && event.key !== " ") {
      return;
    }
    event.preventDefault();
    requestSwap(figureId);
  }

  const figureIds = (
    mobile ? (["scout", "cape"] as FigureId[]) : (["scout", "cape", "wrap", "guard"] as FigureId[])
  );

  return (
    <div
      data-swap-stage=""
      data-swap-drain={draining && !reduceMotion ? "on" : "off"}
      data-swap-flash={flash && !reduceMotion ? "on" : "off"}
      className={`pointer-events-none fixed inset-0 z-0 overflow-hidden ${
        draining && !reduceMotion ? "swap-stage-drain" : ""
      }`}
    >
      {slots.map((slot) => {
        const occupant = occupants[slot.id];
        if (!occupant || occupant.kind !== "prop") {
          return null;
        }
        const Mark = occupant.id === "kunai" ? KunaiMark : JacketMark;
        return (
          <div
            key={slot.id}
            data-slot={slot.id}
            data-occupant={occupant.id}
            className={`absolute flex size-14 items-center justify-center text-foreground/35 md:size-16 ${slot.className}`}
          >
            <Mark
              className={
                occupant.id === "kunai"
                  ? "h-12 w-7 md:h-16 md:w-9"
                  : "h-10 w-12 md:h-14 md:w-16"
              }
            />
          </div>
        );
      })}

      {figureIds.map((figureId) => {
        const slotId = slotForFigure(occupants, figureId);
        const slot = slots.find((item) => item.id === slotId);
        if (!slot) {
          return null;
        }
        const { label, Art } = FIGURES[figureId];
        return (
          <button
            key={figureId}
            type="button"
            aria-label={label}
            data-slot={slot.id}
            data-occupant={figureId}
            className={`pointer-events-auto absolute flex size-14 items-center justify-center rounded-md text-foreground/50 transition-opacity hover:text-foreground/70 focus-visible:ring-ring/50 focus-visible:ring-[3px] focus-visible:outline-none md:size-16 ${slot.className}`}
            onPointerEnter={(event) => onFigurePointerEnter(event, figureId)}
            onPointerLeave={() => onFigurePointerLeave(figureId)}
            onPointerDown={onFigurePointerDown}
            onPointerMove={onFigurePointerMove}
            onClick={() => onFigureClick(figureId)}
            onKeyDown={(event) => onFigureKeyDown(event, figureId)}
          >
            <Art className="h-12 w-9 md:h-14 md:w-10" />
          </button>
        );
      })}

      {cue && !reduceMotion ? (
        <>
          <SwapCueRings
            slotClass={
              slots.find((slot) => slot.id === cue.from)?.className ?? ""
            }
          />
          <SwapCueRings
            slotClass={slots.find((slot) => slot.id === cue.to)?.className ?? ""}
          />
        </>
      ) : null}

      {arrivalSlot && !reduceMotion ? (
        <SwapArrivalRing
          slotClass={
            slots.find((slot) => slot.id === arrivalSlot)?.className ?? ""
          }
        />
      ) : null}

      {flash && !reduceMotion ? (
        <div aria-hidden="true" data-swap-flash-overlay="" className="swap-flash" />
      ) : null}
    </div>
  );
}

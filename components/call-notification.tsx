"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import { X, Video } from "lucide-react";
import { Button } from "@/components/ui/button";

type NotificationStage = "reminder" | "live";

export interface CallNotificationItem {
  stage: NotificationStage;
  name: string;
  initial: string;
  meta: string;
  timeLabel?: string;
}

const DEFAULT_SEQUENCE: CallNotificationItem[] = [
  {
    stage: "reminder",
    name: "Kabir Singh",
    initial: "K",
    meta: "Kabir Singh · Video · 30 min",
    timeLabel: "Starts in 5 min",
  },
  {
    stage: "live",
    name: "Kabir Singh",
    initial: "K",
    meta: "Kabir Singh · Video · 30 min",
    timeLabel: "Live now",
  },
];

interface CallNotificationProps {
  /** Items to cycle through; defaults to Reminder → Live */
  sequence?: CallNotificationItem[];
  /** Delay before first show (ms) */
  initialDelay?: number;
  /** How long each stage stays visible (ms) */
  stepDuration?: number;
  /** How long the whole notification stays before hiding (ms) */
  visibleDuration?: number;
  /** Repeat interval after hiding (ms) */
  repeatInterval?: number;
  /** Optional z-index class (defaults to z-40 so it never blocks headers/modals) */
  zIndexClass?: string;
  /** Called when user clicks Join now / Open lobby */
  onJoin?: (item: CallNotificationItem) => void;
}

export function CallNotification({
  sequence = DEFAULT_SEQUENCE,
  initialDelay = 2500,
  stepDuration = 6000,
  visibleDuration = 14000,
  repeatInterval = 22000,
  zIndexClass = "z-40",
  onJoin,
}: CallNotificationProps) {
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);
  const [step, setStep] = useState(0);
  const [dismissed, setDismissed] = useState(false);

  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const intervals = useRef<ReturnType<typeof setInterval>[]>([]);

  const clearAll = useCallback(() => {
    timers.current.forEach(clearTimeout);
    intervals.current.forEach(clearInterval);
    timers.current = [];
    intervals.current = [];
  }, []);

  const runSequence = useCallback(() => {
    // If already mounted & visible, reset step without re-firing enter animation
    setStep(0);
    setMounted(true);

    // Trigger enter transition on next paint
    requestAnimationFrame(() => {
      requestAnimationFrame(() => setVisible(true));
    });

    // Advance through remaining stages
    sequence.slice(1).forEach((_, idx) => {
      const t = setTimeout(() => {
        setStep(idx + 1);
      }, stepDuration * (idx + 1));
      timers.current.push(t);
    });

    // Hide after visibleDuration, then unmount after exit transition
    const hideT = setTimeout(() => {
      setVisible(false);
      const unmountT = setTimeout(() => setMounted(false), 300);
      timers.current.push(unmountT);
    }, visibleDuration);
    timers.current.push(hideT);
  }, [sequence, stepDuration, visibleDuration]);

  useEffect(() => {
    if (dismissed) return;

    clearAll();

    const initial = setTimeout(() => {
      runSequence();
      const loop = setInterval(runSequence, repeatInterval);
      intervals.current.push(loop);
    }, initialDelay);
    timers.current.push(initial);

    return clearAll;
  }, [dismissed, initialDelay, repeatInterval, runSequence, clearAll]);

  const handleDismiss = () => {
    setVisible(false);
    setDismissed(true);
    clearAll();
    const t = setTimeout(() => setMounted(false), 300);
    timers.current.push(t);
  };

  const handleJoin = (item: CallNotificationItem) => {
    onJoin?.(item);
    handleDismiss();
  };

  if (!mounted) return null;

  const item = sequence[step] ?? sequence[0];

  return (
    <div
      className={`pointer-events-none fixed right-4 top-4 ${zIndexClass} w-[330px] max-w-[calc(100vw-2rem)]`}
    >
      <div
        className={`rounded-2xl border border-slate-200/90 bg-white p-3.5 shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 ease-out will-change-transform ${
          visible
            ? "pointer-events-auto translate-y-0 scale-100 opacity-100"
            : "pointer-events-none -translate-y-3 scale-95 opacity-0"
        }`}
      >
        {/* Header row */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            {item.stage === "live" ? (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-red-50 px-2 py-0.5 text-[10px] font-bold text-red-600">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-red-500" />
                Live now
              </span>
            ) : (
              <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-700">
                {item.timeLabel ?? "Reminder"}
              </span>
            )}

            {item.stage === "live" && (
              <span className="text-[10px] font-medium text-slate-400">
                {item.name.split(" ")[0]} is waiting
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={handleDismiss}
            className="inline-flex h-6 w-6 items-center justify-center rounded-md text-slate-400 hover:bg-slate-100 hover:text-slate-700"
            aria-label="Dismiss notification"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Body */}
        <div className="mt-2.5 flex items-start gap-2.5">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100 text-xs font-bold text-slate-700">
            {item.initial}
          </span>
          <div className="min-w-0">
            <p className="truncate text-[13px] font-bold leading-tight text-slate-900">
              {item.stage === "live"
                ? `${item.name} — your call has started`
                : `Your call with ${item.name} is coming up`}
            </p>
            <p className="mt-0.5 truncate text-[11px] leading-tight text-slate-500">
              {item.meta}
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="mt-3 flex items-center justify-end gap-2">
          {item.stage === "live" ? (
            <>
              <Button
                variant="outline"
                onClick={handleDismiss}
                className="h-7 rounded-lg border-slate-200 bg-white px-3 text-[11px] font-semibold text-slate-800 hover:bg-slate-50"
              >
                Dismiss
              </Button>
              <Button
                onClick={() => handleJoin(item)}
                className="h-7 rounded-lg bg-[#E5484D] px-3 text-[11px] font-semibold text-white hover:bg-[#d43d42]"
              >
                <Video className="mr-1 h-3 w-3" />
                Join now
              </Button>
            </>
          ) : (
            <>
              <Button
                variant="outline"
                onClick={handleDismiss}
                className="h-7 rounded-lg border-slate-200 bg-white px-3 text-[11px] font-semibold text-slate-800 hover:bg-slate-50"
              >
                Remind me in 5 min
              </Button>
              <Button
                onClick={() =>
                  setStep((s) => Math.min(s + 1, sequence.length - 1))
                }
                className="h-7 rounded-lg bg-[#0f1115] px-3 text-[11px] font-semibold text-white hover:bg-slate-800"
              >
                <Video className="mr-1 h-3 w-3" />
                Open lobby
              </Button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
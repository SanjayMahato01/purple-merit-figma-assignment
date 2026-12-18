"use client";

import React, { useEffect, useRef, useState } from "react";
import { Check } from "lucide-react";

interface SavedToastProps {
  show: boolean;
  onHide: () => void;
  message?: string;
  duration?: number;
  icon?: React.ReactNode;
  /** Optional Undo action */
  actionLabel?: string;
  onAction?: () => void;
  /** Auto-hide duration when an action is present (default 6000) */
  actionDuration?: number;
}

export function SavedToast({
  show,
  onHide,
  message = "Availability saved · Your booked calls stay as they are",
  duration = 3000,
  icon,
  actionLabel,
  onAction,
  actionDuration = 6000,
}: SavedToastProps) {
  const [mounted, setMounted] = useState(false);
  const [entered, setEntered] = useState(false);
  const hideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearTimers = () => {
    if (hideTimer.current) {
      clearTimeout(hideTimer.current);
      hideTimer.current = null;
    }
  };

  useEffect(() => {
    clearTimers();
    const effectiveDuration = actionLabel ? actionDuration : duration;

    if (show) {
      setMounted(true);
      setEntered(false);

      const enterFrame = requestAnimationFrame(() => {
        requestAnimationFrame(() => setEntered(true));
      });

      hideTimer.current = setTimeout(() => {
        setEntered(false);
        hideTimer.current = setTimeout(() => {
          setMounted(false);
          onHide();
        }, 220);
      }, effectiveDuration);

      return () => {
        cancelAnimationFrame(enterFrame);
        clearTimers();
      };
    } else {
      setEntered(false);
      hideTimer.current = setTimeout(() => {
        setMounted(false);
      }, 220);
      return () => clearTimers();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [show, duration, actionDuration, actionLabel]);

  if (!mounted) return null;

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-6 z-[80] flex justify-center px-4">
      <div
        className={`pointer-events-auto flex items-center gap-2 rounded-lg bg-[#1E7E4C] px-4 py-2.5 text-xs font-semibold text-white shadow-lg transition-all duration-200 ease-out will-change-transform ${
          entered ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
        }`}
      >
        {icon ?? <Check className="h-3.5 w-3.5 shrink-0 stroke-[2.5]" />}
        <span>{message}</span>
        {actionLabel && onAction && (
          <button
            type="button"
            onClick={() => {
              onAction();
              setEntered(false);
              clearTimers();
              hideTimer.current = setTimeout(() => {
                setMounted(false);
                onHide();
              }, 180);
            }}
            className="ml-1 underline underline-offset-2 hover:opacity-90"
          >
            {actionLabel}
          </button>
        )}
      </div>
    </div>
  );
}
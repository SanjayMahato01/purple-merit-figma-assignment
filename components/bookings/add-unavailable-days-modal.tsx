"use client";

import React, { useState } from "react";
import {
  AlertTriangle,
  Calendar,
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import type { DaySchedule } from "./copy-hours-popover";

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const WEEKDAYS = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];
const WEEKDAYS_SHORT = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function startOfMonth(d: Date) {
  return new Date(d.getFullYear(), d.getMonth(), 1);
}
function sameDay(a: Date, b: Date) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}
function fmtShort(d: Date) {
  return `${MONTHS[d.getMonth()].slice(0, 3)} ${d.getDate()}`;
}

const EXISTING_UNAVAILABLE = {
  start: new Date(2026, 9, 15),
  end: new Date(2026, 9, 18),
  reason: "Travelling",
};

export function AddUnavailableDaysModal({
  open,
  onClose,
  onAdd,
  schedule,
}: {
  open: boolean;
  onClose: () => void;
  onAdd: (range: { start: Date; end: Date; reason: string }) => void;
  schedule: DaySchedule[];
}) {
  const [view, setView] = useState(() => startOfMonth(new Date(2026, 9, 1)));
  const [rangeStart, setRangeStart] = useState<Date | null>(null);
  const [rangeEnd, setRangeEnd] = useState<Date | null>(null);
  const [reason, setReason] = useState("");

  if (!open) return null;

  const daysInMonth = new Date(view.getFullYear(), view.getMonth() + 1, 0).getDate();
  const firstWeekday = (new Date(view.getFullYear(), view.getMonth(), 1).getDay() + 6) % 7;

  const cells: (Date | null)[] = [
    ...Array.from({ length: firstWeekday }, () => null),
    ...Array.from(
      { length: daysInMonth },
      (_, i) => new Date(view.getFullYear(), view.getMonth(), i + 1)
    ),
  ];

  const inRange = (d: Date) => {
    if (!rangeStart) return false;
    const end = rangeEnd ?? rangeStart;
    const t = d.getTime();
    return t >= rangeStart.getTime() && t <= end.getTime();
  };

  const handlePick = (d: Date) => {
    if (!rangeStart || (rangeStart && rangeEnd)) {
      setRangeStart(d);
      setRangeEnd(null);
      return;
    }
    if (d.getTime() < rangeStart.getTime()) {
      setRangeStart(d);
    } else {
      setRangeEnd(d);
    }
  };

  const rangeDays = (() => {
    if (!rangeStart) return 0;
    const end = rangeEnd ?? rangeStart;
    return Math.round((end.getTime() - rangeStart.getTime()) / 86400000) + 1;
  })();

  const isExistingUnavailable = (d: Date) => {
    return (
      d.getTime() >= EXISTING_UNAVAILABLE.start.getTime() &&
      d.getTime() <= EXISTING_UNAVAILABLE.end.getTime()
    );
  };

  const showExistingHint =
    view.getFullYear() === EXISTING_UNAVAILABLE.start.getFullYear() &&
    view.getMonth() === EXISTING_UNAVAILABLE.start.getMonth();

  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center bg-slate-900/40 p-0 sm:items-center sm:p-4">
      <div className="absolute inset-0" onClick={onClose} />
      <div className="relative z-10 flex max-h-[92vh] w-full max-w-[420px] flex-col overflow-hidden rounded-t-2xl bg-white shadow-2xl sm:rounded-2xl">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 px-5 pt-5">
          <div>
            <h3 className="text-base font-bold text-slate-900">
              Add unavailable days
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              Pick the days you&apos;re not available. No one can book you on these days.
            </p>
          </div>

        </div>

        {/* Scrollable body */}
        <div className="mt-4 flex-1 overflow-y-auto px-5 pb-4">
          {/* Calendar container */}
          <div className="rounded-2xl border border-slate-200/80 p-3">
            {/* Month header */}
            <div className="flex items-center justify-between px-1">
              <button
                type="button"
                onClick={() =>
                  setView(new Date(view.getFullYear(), view.getMonth() - 1, 1))
                }
                className="flex h-7 w-7 items-center justify-center rounded-full text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <p className="text-[13px] font-bold text-slate-900">
                {MONTHS[view.getMonth()]} {view.getFullYear()}
              </p>
              <button
                type="button"
                onClick={() =>
                  setView(new Date(view.getFullYear(), view.getMonth() + 1, 1))
                }
                className="flex h-7 w-7 items-center justify-center rounded-full text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            {/* Weekday labels */}
            <div className="mt-2 grid grid-cols-7 text-center text-[11px] font-medium text-slate-400">
              {WEEKDAYS.map((w) => (
                <div key={w} className="py-1.5">{w}</div>
              ))}
            </div>

            {/* Day grid */}
            <div className="grid grid-cols-7 gap-y-1">
              {cells.map((d, i) => {
                if (!d) return <div key={`empty-${i}`} />;

                const active = inRange(d);
                const isStart = Boolean(rangeStart && sameDay(d, rangeStart));
                const isEnd = Boolean(rangeEnd && sameDay(d, rangeEnd));
                const isSingleDay = Boolean(
                  rangeStart &&
                    (!rangeEnd || sameDay(rangeStart, rangeEnd)) &&
                    isStart
                );
                const isPastUnavailable = isExistingUnavailable(d);

                let cellBg = "";
                let cellRounded = "";
                if (active) {
                  if (isSingleDay) {
                    cellBg = "bg-[#0f1115]";
                    cellRounded = "rounded-lg";
                  } else if (isStart) {
                    cellBg = "bg-[#0f1115]";
                    cellRounded = "rounded-l-lg";
                  } else if (isEnd) {
                    cellBg = "bg-[#0f1115]";
                    cellRounded = "rounded-r-lg";
                  } else {
                    cellBg = "bg-[#E2E0E6]";
                  }
                }

                return (
                  <div
                    key={d.toISOString()}
                    className={`flex items-center justify-center ${cellBg} ${cellRounded}`}
                  >
                    <button
                      type="button"
                      onClick={() => handlePick(d)}
                      className={`flex h-9 w-full items-center justify-center text-xs font-medium transition ${
                        isSingleDay || isStart || isEnd
                          ? "font-semibold text-white"
                          : active
                          ? "text-slate-900"
                          : isPastUnavailable
                          ? "text-slate-300 line-through"
                          : "rounded-lg text-slate-700 hover:bg-slate-100"
                      }`}
                    >
                      {d.getDate()}
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Existing unavailable hint */}
            {showExistingHint && (
              <p className="mt-2 px-1 text-[10px] text-slate-400">
                Oct {EXISTING_UNAVAILABLE.start.getDate()}–
                {EXISTING_UNAVAILABLE.end.getDate()} is already unavailable (
                {EXISTING_UNAVAILABLE.reason})
              </p>
            )}
          </div>

          {/* Selection summary */}
          <div className="mt-3 flex items-center gap-2 rounded-xl bg-[#F3F3F1] px-3 py-2.5">
            <Calendar className="h-3.5 w-3.5 shrink-0 text-slate-600" />
            <p className="text-xs font-medium text-slate-800">
              {rangeStart
                ? `${WEEKDAYS_SHORT[rangeStart.getDay()]}, ${fmtShort(
                    rangeStart
                  )} – ${WEEKDAYS_SHORT[(rangeEnd ?? rangeStart).getDay()]}, ${fmtShort(
                    rangeEnd ?? rangeStart
                  )} · ${rangeDays} ${rangeDays === 1 ? "day" : "days"} unavailable`
                : "Pick a start and end date"}
            </p>
          </div>

          {/* Reason */}
          <div className="mt-3.5">
            <label className="text-[11px] font-semibold text-slate-700">
              Note for yourself (optional)
            </label>
            <input
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="Goa shoot"
              className="mt-1.5 h-9 w-full rounded-xl border border-slate-200 px-3 text-xs text-slate-800 outline-none placeholder:text-slate-400 focus:border-slate-400"
            />
          </div>

          {/* Static Warning callout */}
          <div className="mt-3 rounded-xl bg-[#FEF3E2] p-3.5">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 shrink-0 text-[#B45309]" />
              <p className="text-[13px] font-semibold text-[#B45309]">
                2 booked calls fall on these days
              </p>
            </div>

            <div className="mt-2.5 space-y-2">
              <p className="text-[13px] leading-snug">
                <span className="font-bold text-slate-900">Ananya Rao</span>{" "}
                <span className="font-normal text-slate-500">
                  Wed, Oct 21 · 6:00 PM · Voice
                </span>
              </p>
              <p className="text-[13px] leading-snug">
                <span className="font-bold text-slate-900">Mamaearth</span>{" "}
                <span className="font-normal text-slate-500">
                  Thu, Oct 22 · 2:00 PM · Video
                </span>
              </p>
            </div>

            <p className="mt-2.5 text-[13px] leading-relaxed text-[#B45309]">
              These calls stay booked. If you can&apos;t make one, cancel it from
              Upcoming — they&apos;ll get your booking link to pick another time.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-2 px-5 pb-4 pt-2">
          <Button
            variant="outline"
            type="button"
            onClick={onClose}
            className="h-9 rounded-xl border-slate-200 bg-white px-4 text-xs font-semibold text-slate-800 hover:bg-slate-50"
          >
            Cancel
          </Button>
          <Button
            disabled={!rangeStart}
            onClick={() => {
              if (!rangeStart) return;
              onAdd({
                start: rangeStart,
                end: rangeEnd ?? rangeStart,
                reason: reason.trim() || "Unavailable",
              });
              setRangeStart(null);
              setRangeEnd(null);
              setReason("");
              onClose();
            }}
            className="h-9 rounded-xl bg-[#0f1115] px-4 text-xs font-semibold text-white hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-500"
          >
            Add unavailable days
          </Button>
        </div>
      </div>
    </div>
  );
}
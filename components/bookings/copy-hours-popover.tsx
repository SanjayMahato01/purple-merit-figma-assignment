"use client";

import React, { useMemo, useState } from "react";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";

export interface TimeSlot {
  id: string;
  start: string;
  end: string;
}

export interface DaySchedule {
  day: string;
  enabled: boolean;
  slots: TimeSlot[];
}

/** Compare only start/end values, ignoring ids */
function slotsSignature(slots: TimeSlot[]) {
  return slots
    .map((s) => `${s.start}-${s.end}`)
    .sort()
    .join("|");
}

export function CopyHoursPopover({
  sourceDay,
  schedule,
  onCopy,
  onClose,
}: {
  sourceDay: string;
  schedule: DaySchedule[];
  onCopy: (targetDays: string[]) => void;
  onClose: () => void;
}) {
  const [selected, setSelected] = useState<string[]>([]);

  const source = schedule.find((s) => s.day === sourceDay);
  const sourceSlots = source?.slots ?? [];
  const sourceSig = slotsSignature(sourceSlots);

  // Days (other than source) that already have identical hours & are enabled
  const sameHoursDays = useMemo(
    () =>
      schedule
        .filter(
          (s) =>
            s.day !== sourceDay &&
            s.enabled &&
            slotsSignature(s.slots) === sourceSig
        )
        .map((s) => s.day),
    [schedule, sourceDay, sourceSig]
  );

  const toggle = (day: string) => {
    setSelected((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]
    );
  };

  const formatSlots = (slots: TimeSlot[]) => {
    if (slots.length === 0) return "No hours set";
    return slots
      .map((s, idx) => {
        if (idx === 0) return `${s.start} – ${s.end}`;
        const startPeriod = s.start.slice(-2);
        const endPeriod = s.end.slice(-2);
        const startNoPeriod = s.start.slice(0, -3);
        const endNoPeriod = s.end.slice(0, -3);
        if (startPeriod === endPeriod) {
          return `${startNoPeriod} – ${endNoPeriod}`;
        }
        return `${s.start} – ${s.end}`;
      })
      .join(", ");
  };

  const otherDays = schedule.filter((s) => s.day !== sourceDay);

  // Short day names for the banner: "Mon, Wed, Thu and Fri"
  const sameHoursLabel = (() => {
    const shorts = sameHoursDays.map((d) => d.slice(0, 3));
    if (shorts.length === 0) return "";
    if (shorts.length === 1) return shorts[0];
    if (shorts.length === 2) return `${shorts[0]} and ${shorts[1]}`;
    return `${shorts.slice(0, -1).join(", ")} and ${shorts[shorts.length - 1]}`;
  })();

  const content = (
    <>
      {/* Header */}
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <h4 className="text-sm font-bold text-slate-900">
            Copy {sourceDay}&apos;s hours to
          </h4>
          <p className="mt-1 text-[11px] leading-relaxed text-slate-500">
            {formatSlots(sourceSlots)}
          </p>
        </div>
      </div>

      {/* Same hours callout */}
      {sameHoursDays.length > 0 && (
        <div className="mt-3 rounded-lg bg-[#F3F2F0] px-3 py-2.5 text-[11px] leading-relaxed text-slate-600">
          {sameHoursLabel} already have these hours — nothing to copy there.
        </div>
      )}

      {/* Day list */}
      <div className="mt-3 space-y-1">
        {otherDays.map((s) => {
          const isSame = sameHoursDays.includes(s.day);
          const isChecked = selected.includes(s.day);
          const turnsOn = !s.enabled;

          if (isSame) {
            return (
              <div
                key={s.day}
                className="flex w-full cursor-not-allowed items-center justify-between gap-2 rounded-lg px-1.5 py-2 text-left"
              >
                <span className="flex items-center gap-2.5">
                  <span className="flex h-[18px] w-[18px] items-center justify-center rounded-[5px] border border-slate-200 bg-slate-100 text-slate-400">
                    <Check className="h-2.5 w-2.5 stroke-[3]" />
                  </span>
                  <span className="text-[13px] font-medium text-slate-400">
                    {s.day}
                  </span>
                </span>
                <span className="text-[11px] font-medium text-slate-400">
                  Same hours
                </span>
              </div>
            );
          }

          return (
            <button
              key={s.day}
              type="button"
              onClick={() => toggle(s.day)}
              className="flex w-full items-center justify-between gap-2 rounded-lg px-1.5 py-2 text-left transition hover:bg-slate-50"
            >
              <span className="flex items-center gap-2.5">
                <span
                  className={`flex h-[18px] w-[18px] items-center justify-center rounded-[5px] border transition ${
                    isChecked
                      ? "border-slate-900 bg-slate-900 text-white"
                      : "border-slate-300 bg-white text-transparent"
                  }`}
                >
                  <Check className="h-2.5 w-2.5 stroke-[3]" />
                </span>
                <span
                  className={`text-[13px] font-medium ${
                    isChecked ? "text-slate-900" : "text-slate-700"
                  }`}
                >
                  {s.day}
                </span>
              </span>
              {turnsOn && (
                <span className="text-[11px] font-medium text-slate-400">
                  Turns it on
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Footer */}
      <p className="mt-3 text-[11px] leading-relaxed text-slate-400">
        Replaces the hours on the days you pick.
      </p>

      <div className="mt-3 flex items-center justify-end gap-2">
        <Button
          variant="outline"
          type="button"
          onClick={onClose}
          className="h-9 bg-white px-4 text-xs font-semibold text-slate-800 hover:bg-slate-50"
        >
          Cancel
        </Button>
        <Button
          disabled={selected.length === 0}
          onClick={() => {
            onCopy(selected);
            onClose();
          }}
          className="h-9 bg-[#0f1115] px-4 text-xs font-semibold text-white hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-500"
        >
          Copy to {selected.length || 0}{" "}
          {selected.length === 1 ? "day" : "days"}
        </Button>
      </div>
    </>
  );

  return (
    <>
      {/* Mobile: centered overlay */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:hidden">
        <div
          className="absolute inset-0 bg-slate-900/30"
          onClick={onClose}
          aria-hidden="true"
        />
        <div className="relative w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-4 shadow-xl">
          {content}
        </div>
      </div>

      {/* Desktop: anchored under Copy button */}
      <div className="absolute right-0 top-full z-50 mt-1.5 hidden w-[min(21rem,calc(100vw-1.5rem))] rounded-2xl border border-slate-200 bg-white p-4 shadow-xl sm:block">
        {content}
      </div>
    </>
  );
}
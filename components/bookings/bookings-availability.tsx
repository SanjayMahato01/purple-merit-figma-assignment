"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  Check,
  ChevronDown,
  Globe,
  Plus,
  Shield,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import TimeSelect from "./time-select";
import {
  CopyHoursPopover,
  type DaySchedule,
  type TimeSlot,
} from "./copy-hours-popover";
import { AddUnavailableDaysModal } from "./add-unavailable-days-modal";
import StickyLink from "./StickyLink";

interface BookingsAvailabilityProps {
  onBack: () => void;
  onDirtyChange?: (dirty: boolean) => void;
  onSaved?: () => void;
}

interface UnavailableDate {
  id: string;
  start: Date;
  end: Date;
  reason: string;
}

const INITIAL_SCHEDULE: DaySchedule[] = [
  {
    day: "Monday",
    enabled: true,
    slots: [
      { id: "mon-1", start: "10:00 AM", end: "1:00 PM" },
      { id: "mon-2", start: "3:00 PM", end: "6:00 PM" },
    ],
  },
  {
    day: "Tuesday",
    enabled: true,
    slots: [
      { id: "tue-1", start: "10:00 AM", end: "1:00 PM" },
      { id: "tue-2", start: "2:00 PM", end: "6:00 PM" },
    ],
  },
  {
    day: "Wednesday",
    enabled: true,
    slots: [{ id: "wed-1", start: "10:00 AM", end: "6:00 PM" }],
  },
  {
    day: "Thursday",
    enabled: true,
    slots: [
      { id: "thu-1", start: "11:00 AM", end: "1:00 PM" },
      { id: "thu-2", start: "2:00 PM", end: "6:00 PM" },
    ],
  },
  {
    day: "Friday",
    enabled: true,
    slots: [{ id: "fri-1", start: "10:00 AM", end: "4:00 PM" }],
  },
  {
    day: "Saturday",
    enabled: true,
    slots: [{ id: "sat-1", start: "11:00 AM", end: "2:00 PM" }],
  },
  { day: "Sunday", enabled: false, slots: [] },
];

const INITIAL_UNAVAILABLE: UnavailableDate[] = [
  {
    id: "unavail-1",
    start: new Date(2026, 9, 15),
    end: new Date(2026, 9, 18),
    reason: "Travelling",
  },
];

function serializeState(
  schedule: DaySchedule[],
  unavailable: UnavailableDate[]
) {
  return JSON.stringify({
    schedule: schedule.map((d) => ({
      day: d.day,
      enabled: d.enabled,
      slots: d.slots.map((s) => ({ start: s.start, end: s.end })),
    })),
    unavailable: unavailable.map((u) => ({
      start: u.start.toISOString(),
      end: u.end.toISOString(),
      reason: u.reason,
    })),
  });
}

export function BookingsAvailability({
  onBack,
  onDirtyChange,
  onSaved,
}: BookingsAvailabilityProps) {
  const [schedule, setSchedule] = useState<DaySchedule[]>(INITIAL_SCHEDULE);
  const [editingSlotId, setEditingSlotId] = useState<string | null>(null);
  const [draftStart, setDraftStart] = useState<string>("7:00 PM");
  const [draftEnd, setDraftEnd] = useState<string>("8:00 PM");
  const [activeDropdown, setActiveDropdown] = useState<
    "start" | "end" | null
  >(null);

  const [copySourceDay, setCopySourceDay] = useState<string | null>(null);
  const [unavailable, setUnavailable] =
    useState<UnavailableDate[]>(INITIAL_UNAVAILABLE);
  const [showUnavailableModal, setShowUnavailableModal] = useState(false);

  // Saved snapshot to detect unsaved changes
  const [savedSnapshot, setSavedSnapshot] = useState(() =>
    serializeState(INITIAL_SCHEDULE, INITIAL_UNAVAILABLE)
  );

  const currentSnapshot = useMemo(
    () => serializeState(schedule, unavailable),
    [schedule, unavailable]
  );

  const isDirty = currentSnapshot !== savedSnapshot;

  // Notify parent whenever dirty state changes
  useEffect(() => {
    onDirtyChange?.(isDirty);
  }, [isDirty, onDirtyChange]);

  const toggleDay = (index: number) => {
    setSchedule((prev) =>
      prev.map((item, i) => {
        if (i !== index) return item;
        const nextEnabled = !item.enabled;
        return {
          ...item,
          enabled: nextEnabled,
          slots:
            nextEnabled && item.slots.length === 0
              ? [{ id: `${item.day}-new`, start: "10:00 AM", end: "2:00 PM" }]
              : item.slots,
        };
      })
    );
  };

  const addSlot = (dayIndex: number) => {
    setSchedule((prev) =>
      prev.map((item, i) => {
        if (i !== dayIndex) return item;
        const newId = `${item.day}-${Date.now()}`;
        const newSlot: TimeSlot = {
          id: newId,
          start: "7:00 PM",
          end: "8:00 PM",
        };
        setDraftStart("7:00 PM");
        setDraftEnd("8:00 PM");
        setEditingSlotId(newId);
        return { ...item, slots: [...item.slots, newSlot] };
      })
    );
  };

  const startEditingSlot = (slot: TimeSlot) => {
    setEditingSlotId(slot.id);
    setDraftStart(slot.start);
    setDraftEnd(slot.end);
  };

  const saveEditingSlot = (dayIndex: number) => {
    if (!editingSlotId) return;
    setSchedule((prev) =>
      prev.map((item, i) => {
        if (i !== dayIndex) return item;
        return {
          ...item,
          slots: item.slots.map((s) =>
            s.id === editingSlotId
              ? { ...s, start: draftStart, end: draftEnd }
              : s
          ),
        };
      })
    );
    setEditingSlotId(null);
  };

  const cancelOrRemoveSlot = (dayIndex: number, slotId: string) => {
    if (editingSlotId === slotId) {
      setEditingSlotId(null);
    } else {
      setSchedule((prev) =>
        prev.map((item, i) => {
          if (i !== dayIndex) return item;
          return {
            ...item,
            slots: item.slots.filter((s) => s.id !== slotId),
          };
        })
      );
    }
  };

  const getUsedTimes = (dayIndex: number, editingId: string | null) => {
    const day = schedule[dayIndex];
    if (!day) return new Set<string>();
    const used = new Set<string>();
    day.slots.forEach((s) => {
      if (s.id === editingId) return;
      used.add(s.start);
      used.add(s.end);
    });
    return used;
  };

  const handleCopyHours = (sourceDay: string, targetDays: string[]) => {
    setSchedule((prev) => {
      const source = prev.find((d) => d.day === sourceDay);
      if (!source) return prev;
      return prev.map((item) => {
        if (!targetDays.includes(item.day)) return item;
        return {
          ...item,
          enabled: true,
          slots: source.slots.map((s, idx) => ({
            ...s,
            id: `${item.day}-copy-${idx}-${Date.now()}`,
          })),
        };
      });
    });
  };

  const handleAddUnavailable = (range: {
    start: Date;
    end: Date;
    reason: string;
  }) => {
    setUnavailable((prev) => [
      ...prev,
      {
        id: `unavail-${Date.now()}`,
        start: range.start,
        end: range.end,
        reason: range.reason,
      },
    ]);
  };

  const removeUnavailable = (id: string) => {
    setUnavailable((prev) => prev.filter((u) => u.id !== id));
  };

  // Save current state (updates snapshot, notifies parent)
  const handleSaveClick = () => {
    if (!isDirty) return;
    setSavedSnapshot(currentSnapshot);
    setEditingSlotId(null);
    setCopySourceDay(null);
    onSaved?.();
  };

  // Back button simply delegates to parent — parent decides modal vs navigate
  const handleBackAttempt = () => {
    onBack();
  };

  return (
    <div className="relative mx-auto max-w-6xl space-y-4 px-3 pb-24 sm:space-y-6 sm:px-4 sm:pb-20">
      {/* Top Bar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
        <div className="min-w-0">
          <button
            onClick={handleBackAttempt}
            className="mb-1.5 inline-flex items-center text-xs font-medium text-slate-500 transition hover:text-slate-900"
          >
            <ArrowLeft className="mr-1.5 h-3.5 w-3.5" />
            Bookings
          </button>
          <h1 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
            Availability
          </h1>
          <p className="mt-0.5 text-sm text-slate-500">
            Set when people can book you, and what your calls cost.
          </p>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-2.5">
          <Button
            variant="outline"
            className="h-9 w-full justify-between border-slate-200 bg-white text-xs font-medium text-slate-700 sm:w-auto sm:justify-center"
          >
            <span className="flex items-center">
              <Globe className="mr-2 h-3.5 w-3.5 text-slate-500" />
              Asia/Kolkata (IST)
            </span>
            <ChevronDown className="ml-2 h-3.5 w-3.5 text-slate-500" />
          </Button>
          <Button
            disabled={!isDirty}
            onClick={handleSaveClick}
            className={`h-9 w-full text-xs font-semibold sm:w-auto ${
              isDirty
                ? "bg-[#0f1115] text-white hover:bg-slate-800"
                : "cursor-not-allowed bg-slate-200 text-slate-500"
            }`}
          >
            Save availability
          </Button>
        </div>
      </div>

      {/* Main 2-Column Layout */}
      <div className="grid grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-12 lg:items-start">
        {/* Left Column: Weekly Hours */}
        <Card className="gap-0 overflow-visible rounded-2xl border-slate-200/80 bg-white p-3 shadow-sm sm:space-y-5 sm:p-4 lg:col-span-8">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              Weekly hours
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-500">
              Set when you&apos;re free. Fans and brands book from these hours —
              you approve every request. Brand calls follow your AI
              agent&apos;s hours while it&apos;s on.
            </p>
          </div>

          <div className="divide-y divide-slate-100">
            {schedule.map((item, dayIdx) => {
              const usedTimes = getUsedTimes(dayIdx, editingSlotId);
              const isCopyOpen = copySourceDay === item.day;

              return (
                <div
                  key={item.day}
                  className="flex flex-col gap-2 py-3 sm:flex-row sm:items-start sm:justify-between sm:gap-3"
                >
                  {/* Day Checkbox + Label */}
                  <div className="flex w-full shrink-0 items-center gap-2 pt-0.5 sm:w-24 sm:pt-1.5">
                    <button
                      type="button"
                      onClick={() => toggleDay(dayIdx)}
                      className={`flex h-4 w-4 items-center justify-center rounded border transition ${
                        item.enabled
                          ? "border-slate-900 bg-slate-900 text-white"
                          : "border-slate-300 bg-white text-transparent"
                      }`}
                    >
                      <svg
                        viewBox="0 0 12 12"
                        className="h-3 w-3 fill-none stroke-current stroke-2"
                      >
                        <path d="M2 6l3 3 5-5" />
                      </svg>
                    </button>
                    <span
                      className={`text-[13px] font-semibold ${
                        item.enabled ? "text-slate-800" : "text-slate-400"
                      }`}
                    >
                      {item.day}
                    </span>
                  </div>

                  {/* Time Slots */}
                  <div className="min-w-0 flex-1">
                    {!item.enabled ? (
                      <span className="inline-block py-1.5 pl-1 text-[13px] italic text-slate-400">
                        Unavailable
                      </span>
                    ) : (
                      <div className="flex flex-wrap items-center gap-1.5">
                        {item.slots.map((slot) => {
                          const isEditing = editingSlotId === slot.id;

                          if (isEditing) {
                            return (
                              <div
                                key={slot.id}
                                className="inline-flex min-h-9 w-full max-w-full items-center rounded-lg border border-slate-300 bg-[#F3F2F0] px-1 shadow-sm sm:w-fit"
                              >
                                <div className="min-w-0 flex-1 sm:flex-none">
                                  <TimeSelect
                                    value={draftStart}
                                    onChange={setDraftStart}
                                    usedTimes={usedTimes}
                                    isOpen={activeDropdown === "start"}
                                    onOpenChange={(open) =>
                                      setActiveDropdown(
                                        open ? "start" : null
                                      )
                                    }
                                    triggerClassName="h-7 w-full justify-between px-2 text-[13px] sm:w-auto"
                                  />
                                </div>

                                <span className="px-1.5 text-sm font-bold text-slate-400 sm:px-2">
                                  –
                                </span>

                                <div className="min-w-0 flex-1 sm:flex-none">
                                  <TimeSelect
                                    value={draftEnd}
                                    onChange={setDraftEnd}
                                    usedTimes={usedTimes}
                                    isOpen={activeDropdown === "end"}
                                    onOpenChange={(open) =>
                                      setActiveDropdown(open ? "end" : null)
                                    }
                                    triggerClassName="h-7 w-full justify-between px-2 text-[13px] sm:w-auto"
                                  />
                                </div>

                                <button
                                  type="button"
                                  onClick={() => saveEditingSlot(dayIdx)}
                                  className="ml-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-slate-900 text-white hover:bg-slate-800"
                                >
                                  <Check className="h-3 w-3" />
                                </button>

                                <button
                                  type="button"
                                  onClick={() =>
                                    cancelOrRemoveSlot(dayIdx, slot.id)
                                  }
                                  className="ml-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                                >
                                  <X className="h-3 w-3" />
                                </button>
                              </div>
                            );
                          }

                          return (
                            <button
                              key={slot.id}
                              type="button"
                              onClick={() => startEditingSlot(slot)}
                              className="inline-flex h-9 w-fit shrink-0 items-center justify-center whitespace-nowrap rounded-lg border border-slate-200 bg-white px-2.5 text-[13px] font-medium text-slate-700 shadow-2xs transition hover:border-slate-300"
                            >
                              {slot.start} – {slot.end}
                            </button>
                          );
                        })}

                        <button
                          type="button"
                          onClick={() => addSlot(dayIdx)}
                          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-dashed border-slate-300 text-slate-500 transition hover:border-slate-400 hover:bg-slate-50"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Copy Action + popover */}
                  <div className="relative shrink-0">
                    <button
                      type="button"
                      onClick={() =>
                        setCopySourceDay(isCopyOpen ? null : item.day)
                      }
                      className={`pt-2.5 text-xs text-slate-400 hover:text-slate-700 ${
                        isCopyOpen
                          ? "font-bold text-slate-900"
                          : "font-medium"
                      }`}
                    >
                      Copy
                    </button>

                    {isCopyOpen && (
                      <CopyHoursPopover
                        sourceDay={item.day}
                        schedule={schedule}
                        onCopy={(targets) =>
                          handleCopyHours(item.day, targets)
                        }
                        onClose={() => setCopySourceDay(null)}
                      />
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Info Callout */}
          <div className="flex items-start gap-2.5 rounded-xl border border-slate-200/60 bg-slate-50 p-3 sm:p-3.5">
            <Shield className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
            <p className="text-xs leading-relaxed text-slate-600">
              Changes to your hours only apply to new bookings — calls already
              booked won&apos;t change. Every request needs your approval, and
              unanswered requests expire after 48h or 2h before the call.
            </p>
          </div>
        </Card>

        {/* Right Column */}
        <div className="space-y-4 lg:col-span-4">
          {/* Unavailable Dates */}
          <Card className="space-y-3.5 rounded-2xl border-slate-200/80 bg-white p-4 shadow-sm sm:p-5">
            <div>
              <h3 className="text-sm font-bold text-slate-900">
                Unavailable dates
              </h3>
              <p className="mt-0.5 text-xs leading-relaxed text-slate-500">
                No one can book you on these days. If your AI agent is on, it
                still takes brand calls.
              </p>
            </div>

            {unavailable.map((u) => (
              <div
                key={u.id}
                className="flex items-center justify-between rounded-md border bg-[#F5F6F9] px-3.5 py-2.5"
              >
                <div className="shrink-0">
                  <p className="text-[11px] font-medium text-slate-400">
                    {
                      [
                        "Jan",
                        "Feb",
                        "Mar",
                        "Apr",
                        "May",
                        "Jun",
                        "Jul",
                        "Aug",
                        "Sep",
                        "Oct",
                        "Nov",
                        "Dec",
                      ][u.start.getMonth()]
                    }
                  </p>
                  <p className="text-xs font-bold text-slate-900">
                    {u.start.getDate()}–{u.end.getDate()}
                  </p>
                </div>
                <div className="min-w-0 flex-1 px-3">
                  <p className="truncate text-xs font-semibold text-slate-800">
                    {u.reason}
                  </p>
                  <p className="truncate text-[11px] text-slate-400">
                    Unavailable all day
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => removeUnavailable(u.id)}
                  className="shrink-0 text-slate-400 hover:text-slate-700"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}

            <Button
              variant="outline"
              onClick={() => setShowUnavailableModal(true)}
              className="h-9 w-full border-slate-200 text-xs font-semibold text-slate-800 hover:bg-slate-50"
            >
              Add unavailable dates
            </Button>
          </Card>

          {/* Booking Rules */}
          <Card className="space-y-4 rounded-2xl border-slate-200/80 bg-white p-4 shadow-sm sm:p-5">
            <div>
              <h3 className="text-sm font-bold text-slate-900">
                Booking rules
              </h3>
              <p className="mt-1 text-xs text-[#5F5F69]">
                Recommended settings — most creators keep these.
              </p>
            </div>

            <div className="space-y-3.5">
              <div className="flex items-center justify-between gap-3">
                <span className="whitespace-nowrap text-[13px] font-medium text-slate-800">
                  Break between calls
                </span>
                <Select defaultValue="15 min">
                  <SelectTrigger className="h-8 w-auto shrink-0 rounded-lg border-slate-200/80 bg-[#F5F6F9] px-3 text-[13px] font-medium text-slate-900">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent side="bottom" align="end">
                    <SelectItem value="0 min" className="text-xs">
                      0 min
                    </SelectItem>
                    <SelectItem value="15 min" className="text-xs">
                      15 min
                    </SelectItem>
                    <SelectItem value="30 min" className="text-xs">
                      30 min
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center justify-between gap-3">
                <span className="whitespace-nowrap text-[13px] font-medium text-slate-800">
                  Notice before a booking
                </span>
                <Select defaultValue="24 hours">
                  <SelectTrigger className="h-8 w-auto shrink-0 rounded-lg border-slate-200/80 bg-[#F5F6F9] px-3 text-[13px] font-medium text-slate-900">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent side="bottom" align="end">
                    <SelectItem value="2 hours" className="text-xs">
                      2 hours
                    </SelectItem>
                    <SelectItem value="12 hours" className="text-xs">
                      12 hours
                    </SelectItem>
                    <SelectItem value="24 hours" className="text-xs">
                      24 hours
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center justify-between gap-3">
                <span className="whitespace-nowrap text-[13px] font-medium text-slate-800">
                  Book up to
                </span>
                <Select defaultValue="30 days ahead">
                  <SelectTrigger className="h-8 w-auto shrink-0 rounded-lg border-slate-200/80 bg-[#F5F6F9] px-3 text-[13px] font-medium text-slate-900">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent side="bottom" align="end">
                    <SelectItem value="14 days ahead" className="text-xs">
                      14 days ahead
                    </SelectItem>
                    <SelectItem value="30 days ahead" className="text-xs">
                      30 days ahead
                    </SelectItem>
                    <SelectItem value="60 days ahead" className="text-xs">
                      60 days ahead
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <button
              type="button"
              className="pt-1 text-start text-[13px] font-bold text-slate-700 transition hover:text-slate-900"
            >
              Reset to recommended
            </button>
          </Card>

          {/* Barter Collaborations */}
          <Card className="space-y-2.5 rounded-2xl border-slate-200/80 bg-white p-4 shadow-sm sm:p-5">
            <h3 className="text-sm font-bold text-slate-900">
              Barter collaborations
            </h3>
            <p className="text-xs leading-relaxed text-slate-500">
              Whether brands can offer you a product-exchange deal instead of a
              paid one — based on your Instagram follower count.
            </p>
            <div className="space-y-1.5 pt-1">
              <p className="inline-flex items-start gap-1.5 text-xs font-bold text-slate-900">
                <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-slate-900" />
                Available to you — under 10,000 Instagram followers
              </p>
              <p className="text-[11px] leading-normal text-slate-400">
                AI never takes a barter call, even if your AI agent is on.
                You&apos;ll handle those yourself.
              </p>
            </div>
          </Card>
        </div>
      </div>

      <StickyLink />

      {/* Add Unavailable Days Modal */}
      <AddUnavailableDaysModal
        open={showUnavailableModal}
        onClose={() => setShowUnavailableModal(false)}
        onAdd={handleAddUnavailable}
        schedule={schedule}
      />
    </div>
  );
}
"use client";

import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Sparkles, ChevronRight } from "lucide-react";

type CallStage = {
  id: string;
  badge: string;
  badgeTone: "live" | "soon" | "next";
  timeLabel: string;
  name: string;
  initial: string;
  meta: string;
  ctaLabel: string;
  ctaVariant: "red" | "white" | "muted";
  ctaDisabled?: boolean;
  footnote: string;
};

const STAGES: CallStage[] = [
  {
    id: "live",
    badge: "Live now",
    badgeTone: "live",
    timeLabel: "Started 2 min ago",
    name: "Kabir Singh",
    initial: "K",
    meta: "Today · 4:00 PM · Video · 30 min",
    ctaLabel: "Join now",
    ctaVariant: "red",
    footnote: "Kabir is waiting for you.",
  },
  {
    id: "opens-soon",
    badge: "Next call",
    badgeTone: "next",
    timeLabel: "in 2h 45m",
    name: "Kabir Singh",
    initial: "K",
    meta: "Today · 6:00 PM · Video · 30 min",
    ctaLabel: "Opens at 5:50 PM",
    ctaVariant: "muted",
    ctaDisabled: true,
    footnote: "You can join 10 minutes before the call.",
  },
  {
    id: "starting",
    badge: "Starting soon",
    badgeTone: "soon",
    timeLabel: "in 8 min",
    name: "Kabir Singh",
    initial: "K",
    meta: "Today · 4:00 PM · Video · 30 min",
    ctaLabel: "Join call",
    ctaVariant: "white",
    footnote:
      "Please join a minute early. Make sure your mic works and your notes are open.",
  },
];

const AI_NOTES = [
  "Your AI agent spoke with 2 brands — Zomato and Loreal",
  "Your AI agent spoke with 2 brands — Zomato and Lenskart",
  "Your AI agent qualified 3 inbound leads today",
];

const STAGE_INTERVAL_MS = 15000; 
const NOTE_INTERVAL_MS = 15000; 

export function CallCard() {
  const [stageIndex, setStageIndex] = useState(0);
  const [noteIndex, setNoteIndex] = useState(0);

  // Cycle call stages
  useEffect(() => {
    const t = setInterval(() => {
      setStageIndex((i) => (i + 1) % STAGES.length);
    }, STAGE_INTERVAL_MS);
    return () => clearInterval(t);
  }, []);

  // Cycle AI note
  useEffect(() => {
    const t = setInterval(() => {
      setNoteIndex((i) => (i + 1) % AI_NOTES.length);
    }, NOTE_INTERVAL_MS);
    return () => clearInterval(t);
  }, []);

  const stage = STAGES[stageIndex];

  const badgeClasses =
    stage.badgeTone === "live"
      ? "bg-red-500/20 text-red-300"
      : stage.badgeTone === "soon"
      ? "bg-white/10 text-white/80"
      : "bg-white/10 text-white/70";

  const ctaClasses =
    stage.ctaVariant === "red"
      ? "bg-[#E5484D] text-white hover:bg-[#d43d42]"
      : stage.ctaVariant === "white"
      ? "bg-white text-slate-900 hover:bg-slate-100"
      : "bg-white/10 text-white/60 cursor-not-allowed";

  return (
    <div className="space-y-4">
      {/* Call stage card */}
      <div className="rounded-2xl bg-[#14161A] p-4 text-white shadow-lg transition-all duration-500">
        <div className="flex items-center justify-between">
          <span
            className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${badgeClasses}`}
          >
            {stage.badge}
          </span>
          <span className="text-[10px] font-medium text-white/60">
            {stage.timeLabel}
          </span>
        </div>

        <div className="mt-3 flex items-center gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/10 text-xs font-bold">
            {stage.initial}
          </span>
          <div className="min-w-0">
            <p className="truncate text-sm font-bold">{stage.name}</p>
            <p className="truncate text-[11px] text-white/60">{stage.meta}</p>
          </div>
        </div>

        <Button
          disabled={stage.ctaDisabled}
          className={`mt-4 h-8 w-full rounded-lg text-xs font-bold transition-colors ${ctaClasses}`}
        >
          {stage.ctaLabel}
        </Button>

        <p className="mt-3 text-[10px] leading-relaxed text-white/50">
          {stage.footnote}
        </p>
      </div>

      {/* AI agent card */}
      <Card className="flex flex-row items-center justify-between gap-2 rounded-xl border-slate-200/80 bg-white p-3.5 shadow-sm">
        <div className="flex min-w-0 items-center gap-1">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-700">
            <Sparkles className="h-3.5 w-3.5" />
          </span>
          <p className="text-xs font-semibold leading-snug text-slate-800">
            {AI_NOTES[noteIndex]}
          </p>
        </div>
        <button
          type="button"
          className="inline-flex shrink-0 items-center gap-0.5 text-[11px] font-bold text-slate-600 hover:text-slate-900"
        >
          View all
          <ChevronRight className="h-3.5 w-3.5" />
        </button>
      </Card>
    </div>
  );
}
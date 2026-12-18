"use client";

import React from "react";
import { Button } from "@/components/ui/button";

interface SaveChangesModalProps {
  open: boolean;
  variant?: "leave" | "switch";
  targetLabel?: string;
  onDiscard: () => void;
  onSave: () => void;
  onStay: () => void;
}

export function SaveChangesModal({
  open,
  variant = "leave",
  targetLabel = "Pricing",
  onDiscard,
  onSave,
  onStay,
}: SaveChangesModalProps) {
  if (!open) return null;

  const description =
    variant === "switch"
      ? `You changed your weekly hours. Save them before you switch to ${targetLabel}, or they’ll be lost.`
      : "You changed your weekly hours. If you leave now, these changes won’t be saved.";

  const primaryLabel =
    variant === "switch" ? "Save availability" : "Save and leave";

  const stayLabel =
    variant === "switch" ? `Stay on Availability` : "Keep editing";

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-[1px]"
        onClick={onStay}
      />
      <div className="relative z-10 w-full max-w-[440px] rounded-2xl border border-slate-200/80 bg-white p-6 shadow-2xl">
        <h3 className="text-[19px] font-bold tracking-tight text-slate-900">
          Save changes to availability?
        </h3>
        <p className="mt-3 text-[15px] leading-relaxed text-slate-500">
          {description}
        </p>

        <div className="mt-6 grid grid-cols-2 gap-3">
          <Button
            variant="outline"
            type="button"
            onClick={onDiscard}
            className="h-11 rounded-xl border-slate-200 bg-white text-sm font-bold text-slate-900 hover:bg-slate-50"
          >
            Discard
          </Button>
          <Button
            type="button"
            onClick={onSave}
            className="h-11 rounded-xl bg-[#0f1115] text-sm font-bold text-white hover:bg-slate-800"
          >
            {primaryLabel}
          </Button>
        </div>

        <div className="mt-5 flex justify-center">
          <button
            type="button"
            onClick={onStay}
            className="text-sm font-bold text-slate-700 transition hover:text-slate-900"
          >
            {stayLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
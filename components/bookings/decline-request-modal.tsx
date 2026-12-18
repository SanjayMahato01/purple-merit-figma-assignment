"use client";

import React, { useEffect, useState } from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";

const REASONS = [
  "I'm not available then",
  "Not something I offer",
  "Fully booked this week",
  "Other",
];

interface DeclineRequestModalProps {
  open: boolean;
  onClose: () => void;
  onConfirm: (payload: {
    reason: string;
    message: string;
    sendBookingLink: boolean;
  }) => void;
  // request info
  name: string;
  dateTime: string;
  type: string;
  duration: string;
  price: string;
}

export function DeclineRequestModal({
  open,
  onClose,
  onConfirm,
  name,
  dateTime,
  type,
  duration,
  price,
}: DeclineRequestModalProps) {
  const [reason, setReason] = useState<string>(REASONS[0]);
  const [message, setMessage] = useState("");
  const [sendBookingLink, setSendBookingLink] = useState(true);

  // Reset when reopened
  useEffect(() => {
    if (open) {
      setReason(REASONS[0]);
      setMessage("");
      setSendBookingLink(true);
    }
  }, [open]);

  if (!open) return null;

  const firstName = name.split(" ")[0];

  return (
    <div className="fixed inset-0 z-[90] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-slate-900/40"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Panel */}
      <div
        role="dialog"
        aria-modal="true"
        className="relative w-full max-w-lg rounded-2xl bg-white p-5 shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold tracking-tight text-slate-900">
              Decline {firstName}&apos;s request?
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              {dateTime} · {type} · {duration} · {price}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Reason */}
        <div className="mt-5">
          <p className="text-xs font-semibold text-slate-700">Reason</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {REASONS.map((r) => {
              const active = reason === r;
              return (
                <button
                  key={r}
                  type="button"
                  onClick={() => setReason(r)}
                  className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? "border-[#0f1115] bg-[#0f1115] text-white"
                      : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  {r}
                </button>
              );
            })}
          </div>
        </div>

        {/* Message */}
        <div className="mt-5">
          <p className="text-xs font-semibold text-slate-700">
            Message for {firstName}{" "}
            <span className="font-normal text-slate-400">(optional)</span>
          </p>
          <p className="mt-1 text-[11px] text-slate-400">
            {firstName} will see this. A short note on why helps.
          </p>
          <div className="mt-2 rounded-xl border border-slate-300 p-3 focus-within:border-slate-900">
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value.slice(0, 300))}
              rows={3}
              placeholder={`e.g. "So sorry ${firstName}, I'm travelling that day — would love to chat another time!"`}
              className="w-full resize-none bg-transparent text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none"
            />
            <div className="mt-1 text-right text-[11px] text-slate-400">
              {message.length} / 300
            </div>
          </div>
        </div>

        {/* Send booking link */}
        <label className="mt-4 flex cursor-pointer items-start gap-2.5">
          <input
            type="checkbox"
            checked={sendBookingLink}
            onChange={(e) => setSendBookingLink(e.target.checked)}
            className="mt-0.5 h-4 w-4 rounded border-slate-300 accent-[#0f1115]"
          />
          <span>
            <span className="block text-xs font-semibold text-slate-800">
              Send my booking link so {firstName} can pick another time
            </span>
            <span className="mt-0.5 block text-[11px] text-slate-400">
              They&apos;ll see your open times for the next 30 days.
            </span>
          </span>
        </label>

        {/* Refund note */}
        <div className="mt-4 flex items-center gap-2 rounded-lg bg-slate-50 px-3 py-2.5 text-[11px] text-slate-600">
          <span className="inline-flex h-5 w-5 items-center justify-center rounded-md bg-white text-slate-500 shadow-sm">
            ₹
          </span>
          {firstName} gets her {price} back automatically. The slot opens up for
          others.
        </div>

        {/* Actions */}
        <div className="mt-5 flex items-center justify-end gap-2">
          <Button
            variant="outline"
            onClick={onClose}
            className="h-9 rounded-lg border-slate-300 bg-white px-4 text-sm font-semibold text-slate-900 hover:bg-slate-50"
          >
            Cancel
          </Button>
          <Button
            onClick={() =>
              onConfirm({ reason, message, sendBookingLink })
            }
            className="h-9 rounded-lg bg-[#E5484D] px-4 text-sm font-semibold text-white hover:bg-[#d43d42]"
          >
            Decline request
          </Button>
        </div>
      </div>
    </div>
  );
}
"use client";

import React, { useState } from "react";
import {
  Calendar1,
  ChevronRight,
  Clock,
  MoreHorizontal,
  Phone,
  PhoneIcon,
  Radio,
  TrendingUp,
  Video,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { CallCard } from "./call-card";
import {
  RequestDetailDrawer,
  type RequestDetail,
} from "./request-detail-drawer";
import { DeclineRequestModal } from "./decline-request-modal";
import { SavedToast } from "@/components/saved-toast";

interface BookingsFromAvailabilityProps {
  onOpenAvailability: () => void;
}

const STATS = [
  { label: "Total live streams", value: "1,000", delta: "+12" },
  { label: "Total video calls", value: "1,000", delta: "+12" },
  { label: "Total audio calls", value: "1,000", delta: "+12" },
  { label: "Total bookings", value: "1,000", delta: "+12" },
];

const RESPONSE_REQUESTS: RequestDetail[] = [
  {
    id: "req-1",
    initials: "PS",
    name: "Priya Sharma",
    type: "Voice",
    duration: "30 min",
    handle: "@priyasharma",
    note: "First-time booking",
    price: "₹1,500",
    expiry: "Respond in 48h",
    dateTime: "Thu, Oct 8 · 4:00 – 4:30 PM",
    message:
      "Excited to chat about my wellness routine — first time booking! I'd love tips on building a morning habit.",
  },
  {
    id: "req-2",
    initials: "RM",
    name: "Rohan Mehta",
    type: "Voice",
    duration: "15 min",
    handle: "@rohanmehta",
    note: "Booked 2 calls before",
    price: "₹800",
    expiry: "Respond in 30h",
    dateTime: "Fri, Oct 9 · 11:00 – 11:15 AM",
    message:
      "Following up on our last conversation about pricing tiers — would love to go deeper.",
  },
];

const INITIAL_UPCOMING_CALLS = [
  {
    id: "up-1",
    dateNum: "5",
    month: "OCT",
    initials: "K",
    name: "Kabir Singh",
    meta: "4:00 – 4:30 PM · Video · 30 min · ₹1,500",
    badge: "Starts in 8 min",
    joinable: true,
  },
  {
    id: "up-2",
    dateNum: "7",
    month: "OCT",
    initials: "A",
    name: "Ananya Rao",
    meta: "6:00 – 6:15 PM · Voice · 15 min · ₹800",
  },
  {
    id: "up-3",
    dateNum: "10",
    month: "OCT",
    initials: "M",
    name: "Meera Iyer",
    meta: "12:00 – 12:30 PM · Video · 30 min · ₹1,500",
  },
];

export function MainBookings({
  onOpenAvailability,
}: BookingsFromAvailabilityProps) {
  const [requests, setRequests] = useState<RequestDetail[]>(RESPONSE_REQUESTS);
  const [upcomingCalls, setUpcomingCalls] = useState(INITIAL_UPCOMING_CALLS);
  const [cancelAllOpen, setCancelAllOpen] = useState(false);
  const [declineTarget, setDeclineTarget] = useState<RequestDetail | null>(
    null
  );

  const [toast, setToast] = useState<{
    show: boolean;
    message: string;
    actionLabel?: string;
    onAction?: () => void;
  }>({ show: false, message: "" });

  const showToast = (opts: {
    message: string;
    actionLabel?: string;
    onAction?: () => void;
  }) => {
    setToast({ show: true, ...opts });
  };

  const handleDecline = (req: RequestDetail) => {
    const firstName = req.name.split(" ")[0];
    setRequests((prev) => prev.filter((r) => r.id !== req.id));
    showToast({
      message: `Request declined · ${firstName} is refunded ${req.price}`,
      actionLabel: "Undo",
      onAction: () => {
        setRequests((prev) =>
          [...prev, req].sort(
            (a, b) =>
              RESPONSE_REQUESTS.findIndex((x) => x.id === a.id) -
              RESPONSE_REQUESTS.findIndex((x) => x.id === b.id)
          )
        );
        setToast({ show: false, message: "" });
      },
    });
  };

  const handleAccept = (req: RequestDetail) => {
    const firstName = req.name.split(" ")[0];
    setRequests((prev) => prev.filter((r) => r.id !== req.id));
    showToast({
      message: `Request accepted · ${firstName}'s call is confirmed`,
    });
  };

  const handleCancelAllUpcoming = () => {
    const prevCalls = upcomingCalls;
    setUpcomingCalls([]);
    setCancelAllOpen(false);
    showToast({
      message: "All upcoming calls cancelled · Fans notified & refunded",
      actionLabel: "Undo",
      onAction: () => {
        setUpcomingCalls(prevCalls);
        setToast({ show: false, message: "" });
      },
    });
  };

  return (
    <div className="mx-auto max-w-6xl space-y-5 px-1 sm:space-y-6 sm:px-0">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <h1 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
            Bookings
          </h1>
          <p className="mt-1 text-xs text-slate-500 sm:text-sm">
            Manage 11 call requests from fans and brands, and your upcoming calls.
          </p>
        </div>

        <Button
          variant="outline"
          onClick={onOpenAvailability}
          className="h-9 w-full bg-white text-[13px] font-semibold text-slate-800 sm:w-auto sm:text-[14px]"
        >
          <Calendar1 className="mr-2 h-3.5 w-3.5 text-slate-500" />
          Manage availability &amp; Pricing
        </Button>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {STATS.map((s) => (
          <Card
            key={s.label}
            className="border border-[#EDEDED] bg-white p-2.5 shadow-sm sm:p-3.5"
          >
            <div className="rounded-lg bg-[#F5F5F5] px-2.5 py-2.5 sm:px-3.5 sm:py-3">
              <div className="flex items-center gap-1.5 sm:gap-2">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[#E5DEEB] text-[#613584] sm:h-6 sm:w-6">
                  <Radio className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                </span>
                <span className="truncate text-[11px] font-medium text-[#757575] sm:text-xs">
                  {s.label}
                </span>
              </div>
              <p className="mt-1.5 pl-1 text-lg font-bold text-slate-900 sm:text-xl">
                {s.value.toLocaleString()}
              </p>
            </div>

            <div className="flex items-center gap-1 px-1 pt-1 text-[10px] font-medium sm:gap-1.5 sm:text-xs">
              <TrendingUp className="h-3 w-3 text-[#339933] sm:h-3.5 sm:w-3.5" />
              <span className="font-semibold text-[#339933]">+{s.delta}</span>
              <span className="truncate text-slate-400">from last week</span>
            </div>
          </Card>
        ))}
      </div>

      {/* Main content */}
      <div className="grid grid-cols-1 gap-5 sm:gap-6 lg:grid-cols-12 lg:items-start">
        <div className="min-w-0 space-y-5 sm:space-y-6 lg:col-span-8">
          {/* Needs your response */}
          <section className="space-y-3">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-2">
                <h2 className="text-[11px] font-bold uppercase tracking-wide text-slate-500 sm:text-xs">
                  Needs your response
                </h2>
                <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-700 sm:text-[11px]">
                  {requests.length}
                </span>
              </div>
              <div className="flex items-center justify-between gap-3 sm:flex-col sm:items-end sm:gap-4">
                <div className="hidden justify-end lg:flex">
                  <button
                    type="button"
                    className="inline-flex items-center gap-1 text-xs font-bold text-slate-500 hover:text-slate-900"
                  >
                    Past calls
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>
                <span className="text-[10px] text-slate-400 sm:text-[11px]">
                  Unanswered requests expire after 48h or 2h before the call.
                </span>
              </div>
            </div>

            {requests.length === 0 ? (
              <Card className="rounded-xl border border-dashed border-slate-200 bg-white px-4 py-8 text-center text-sm text-slate-400">
                You&apos;re all caught up — no pending requests.
              </Card>
            ) : (
              <div className="space-y-2.5">
                {requests.map((req) => (
                  <Card
                    key={req.id}
                    className="rounded-xl border border-slate-200/80 bg-white px-3 py-2.5 shadow-sm sm:px-3.5"
                  >
                    {/* Top Header Row — stacks on mobile */}
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                      <div className="flex min-w-0 items-start gap-2">
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-100 text-[10px] font-bold text-slate-700">
                          {req.initials[0]}
                        </span>

                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                            <p className="text-[13px] font-bold leading-none">
                              {req.name}
                            </p>
                            <span className="inline-flex items-center gap-1 text-[11px] leading-none text-slate-500 sm:gap-2">
                              <PhoneIcon className="h-3 w-3" />
                              {req.type} · {req.duration}
                            </span>
                          </div>
                          <p className="mt-1.5 text-[11px] leading-none text-slate-400 sm:mt-2">
                            {req.handle}
                          </p>
                        </div>
                      </div>

                      {/* Price + badges — right on desktop, wraps under on mobile */}
                      <div className="flex shrink-0 items-center justify-between gap-2 pl-8 sm:flex-col sm:items-end sm:justify-start sm:pl-0 sm:text-right">
                        <p className="text-[13px] font-bold leading-none text-slate-900">
                          {req.price}
                        </p>
                        <div className="flex flex-wrap items-center gap-1 sm:mt-1 sm:justify-end">
                          <span className="inline-flex items-center gap-1 rounded-full bg-[#F5F6F9] px-2 py-0.5 text-[10px] font-medium text-slate-600">
                            {req.note}
                          </span>
                          <span className="inline-flex items-center gap-0.5 rounded-full bg-[#FFF4E5] px-2 py-1 text-[10px] font-medium leading-none text-amber-700">
                            <Clock className="h-2.5 w-2.5" />
                            {req.expiry}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Date & Time Row */}
                    <div className="mt-1.5 flex items-start gap-1 text-[11px] font-medium leading-snug text-slate-800 sm:mt-1 sm:items-center sm:leading-none">
                      <Calendar1 className="mt-0.5 h-3 w-3 shrink-0 sm:mt-0" />
                      <span className="min-w-0">{req.dateTime}</span>
                    </div>

                    {/* Footer Actions Row — stack on mobile */}
                    <div className="mt-2 flex flex-col gap-2 sm:mt-1.5 sm:flex-row sm:items-center sm:justify-between">
                      <RequestDetailDrawer
                        request={req}
                        onDecline={handleDecline}
                        onAccept={handleAccept}
                      >
                        <button
                          type="button"
                          className="inline-flex items-center gap-0.5 self-start text-[11px] font-medium leading-none text-slate-700 hover:text-slate-900"
                        >
                          View details
                          <ChevronRight className="h-3 w-3 text-slate-500" />
                        </button>
                      </RequestDetailDrawer>

                      <div className="flex items-center gap-1 self-end sm:self-auto">
                        <Button
                          variant="outline"
                          onClick={() => setDeclineTarget(req)}
                          className="h-8 flex-1 rounded-lg border-slate-300 bg-white px-3 text-[11px] font-semibold text-slate-900 hover:bg-slate-50 sm:h-7 sm:flex-none sm:px-2.5"
                        >
                          Decline
                        </Button>
                        <Button
                          onClick={() => handleAccept(req)}
                          className="h-8 flex-1 rounded-lg bg-[#0f1115] px-3 text-[11px] font-semibold text-white hover:bg-slate-800 sm:h-7 sm:flex-none sm:px-2.5"
                        >
                          Accept
                        </Button>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </section>

          {/* Upcoming */}
          <section className="space-y-3">
            <div className="flex items-center gap-2">
              <h2 className="text-[11px] font-bold uppercase tracking-wide text-slate-500 sm:text-xs">
                Upcoming
              </h2>
              <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-700 sm:text-[11px]">
                {upcomingCalls.length}
              </span>
            </div>

            {upcomingCalls.length === 0 ? (
              <Card className="rounded-xl border border-dashed border-slate-200 bg-white px-4 py-6 text-center text-sm text-slate-400">
                No upcoming calls scheduled.
              </Card>
            ) : (
              <Card className="divide-y divide-slate-100 rounded-xl border border-slate-200/80 bg-white p-0 shadow-sm">
                {upcomingCalls.map((call, index) => (
                  <div
                    key={call.id}
                    className="flex flex-col gap-3 px-3 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-4 sm:py-3.5"
                  >
                    {/* Left: Date + Avatar + Info */}
                    <div className="flex min-w-0 items-center gap-3">
                      <div
                        className={`flex h-10 w-10 shrink-0 flex-col items-center justify-center rounded-md sm:h-11 sm:w-11 ${
                          index === 0
                            ? "bg-[#1a1d21] text-white"
                            : "bg-slate-100 text-slate-900"
                        }`}
                      >
                        <span
                          className={`text-[8px] font-bold uppercase tracking-wide sm:text-[9px] ${
                            index === 0 ? "text-slate-300" : "text-slate-400"
                          }`}
                        >
                          {call.month}
                        </span>
                        <span
                          className={`text-[13px] font-bold leading-tight sm:text-sm ${
                            index === 0 ? "text-white" : "text-slate-900"
                          }`}
                        >
                          {call.dateNum}
                        </span>
                      </div>

                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-100 text-[10px] font-bold text-slate-700">
                        {call.name.charAt(0)}
                      </span>

                      <div className="min-w-0">
                        <p className="truncate text-[13px] font-bold leading-tight text-slate-900">
                          {call.name}
                        </p>
                        <p className="mt-0.5 flex items-center gap-1 truncate text-[11px] leading-tight text-slate-500 sm:text-xs">
                          {call.meta.toLowerCase().includes("voice") ? (
                            <Phone className="h-3 w-3 shrink-0 text-slate-400" />
                          ) : (
                            <Video className="h-3 w-3 shrink-0 text-slate-400" />
                          )}
                          <span className="truncate">{call.meta}</span>
                        </p>
                      </div>
                    </div>

                    {/* Right: controls — second row on mobile */}
                    <div className="flex shrink-0 items-center justify-between gap-2 pl-12 sm:justify-end sm:pl-0">
                      <div className="flex items-center gap-2">
                        {call.badge && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-medium leading-none text-emerald-700 sm:px-2.5 sm:py-1 sm:text-[11px]">
                            <Clock className="h-2.5 w-2.5" />
                            {call.badge}
                          </span>
                        )}

                        {call.joinable ? (
                          <Button className="h-8 rounded-lg bg-[#0f1115] px-3 text-xs font-semibold text-white hover:bg-slate-800">
                            <Video className="mr-1.5 h-3.5 w-3.5" />
                            Join
                          </Button>
                        ) : (
                          <Button
                            variant="outline"
                            className="h-8 rounded-lg border-slate-200 bg-white px-3 text-xs font-semibold text-slate-900 hover:bg-slate-50"
                          >
                            Details
                          </Button>
                        )}
                      </div>

                      <button
                        type="button"
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                      >
                        <MoreHorizontal className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </Card>
            )}

            {/* Cancel all upcoming calls button */}
            {upcomingCalls.length > 0 && (
              <div className="flex justify-center pt-2">
                <Button
                  onClick={() => setCancelAllOpen(true)}
                  className="h-9 w-full rounded-lg bg-[#E5484D] px-4 text-xs font-semibold text-white hover:bg-[#d43d42] sm:w-auto"
                >
                  Cancel all upcoming calls
                </Button>
              </div>
            )}
          </section>
        </div>

        {/* Right column */}
        <div className="min-w-0 space-y-4 lg:col-span-4">
          <CallCard />
        </div>
      </div>

      {/* Decline modal */}
      {declineTarget && (
        <DeclineRequestModal
          open={!!declineTarget}
          onClose={() => setDeclineTarget(null)}
          onConfirm={() => {
            const target = declineTarget;
            setDeclineTarget(null);
            if (target) handleDecline(target);
          }}
          name={declineTarget.name}
          dateTime={declineTarget.dateTime}
          type={declineTarget.type}
          duration={declineTarget.duration}
          price={declineTarget.price}
        />
      )}

      {/* Cancel all confirmation modal */}
      {cancelAllOpen && (
        <div className="fixed inset-0 z-[90] flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-slate-900/40"
            onClick={() => setCancelAllOpen(false)}
            aria-hidden="true"
          />
          <div
            role="dialog"
            aria-modal="true"
            className="relative w-full max-w-sm rounded-2xl bg-white p-5 shadow-2xl"
          >
            <h2 className="text-base font-bold text-slate-900">
              Cancel all upcoming calls?
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
              This will cancel {upcomingCalls.length} scheduled{" "}
              {upcomingCalls.length === 1 ? "call" : "calls"}. Fans will be
              notified and refunded automatically.
            </p>
            <div className="mt-5 flex justify-end gap-2">
              <Button
                variant="outline"
                onClick={() => setCancelAllOpen(false)}
                className="h-9 rounded-lg border-slate-300 px-4 text-sm font-semibold text-slate-900 hover:bg-slate-50"
              >
                Keep calls
              </Button>
              <Button
                onClick={handleCancelAllUpcoming}
                className="h-9 rounded-lg bg-[#E5484D] px-4 text-sm font-semibold text-white hover:bg-[#d43d42]"
              >
                Cancel all
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Toast */}
      <SavedToast
        show={toast.show}
        onHide={() => setToast((t) => ({ ...t, show: false }))}
        message={toast.message}
        actionLabel={toast.actionLabel}
        onAction={toast.onAction}
        duration={3000}
        actionDuration={6000}
      />
    </div>
  );
}
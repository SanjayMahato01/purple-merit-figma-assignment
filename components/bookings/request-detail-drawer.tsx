"use client";

import React, { useState } from "react";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerFooter,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { Button } from "@/components/ui/button";
import { Phone, Calendar, CreditCard, X } from "lucide-react";
import { DeclineRequestModal } from "./decline-request-modal";

export interface RequestDetail {
  id: string;
  initials: string;
  name: string;
  handle: string;
  note: string;
  type: string;
  duration: string;
  dateTime: string;
  price: string;
  expiry: string;
  message?: string;
}

interface RequestDetailDrawerProps {
  request: RequestDetail;
  children: React.ReactNode;
  onDecline?: (req: RequestDetail) => void;
  onAccept?: (req: RequestDetail) => void;
  /** Controlled open state (optional) */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export function RequestDetailDrawer({
  request,
  children,
  onDecline,
  onAccept,
  open,
  onOpenChange,
}: RequestDetailDrawerProps) {
  const [declineOpen, setDeclineOpen] = useState(false);

  return (
    <>
      <Drawer
        swipeDirection="right"
        open={open}
        onOpenChange={onOpenChange}
      >
        <DrawerTrigger >{children}</DrawerTrigger>
        <DrawerContent className="w-full max-w-md">
          {/* Top bar */}
          <div className="flex items-start justify-between px-5 pt-5">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-100 text-sm font-bold text-slate-700">
                {request.initials[0]}
              </span>
              <div>
                <DrawerTitle className="text-base font-bold text-slate-900">
                  {request.name}
                </DrawerTitle>
                <p className="text-xs text-slate-500">
                  {request.handle} · Fan since Aug 2026
                </p>
                <div className="mt-1 flex flex-wrap items-center gap-1">
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#F5F6F9] px-2 py-0.5 text-[10px] font-medium text-slate-600">
                    {request.note}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#FFF4E5] px-2 py-0.5 text-[10px] font-medium text-amber-700">
                    {request.expiry}
                  </span>
                </div>
              </div>
            </div>
            <DrawerClose >
              <button
                type="button"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-4 w-4" />
              </button>
            </DrawerClose>
          </div>

          <div className="mt-4 space-y-4 overflow-y-auto px-5 pb-4">
            {/* Call type */}
            <div className="flex items-start gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
                <Phone className="h-4 w-4" />
              </span>
              <div>
                <p className="text-[11px] font-medium text-slate-400">Call</p>
                <p className="text-sm font-semibold text-slate-900">
                  {request.type} call · {request.duration}
                </p>
              </div>
            </div>

            {/* Time */}
            <div className="flex items-start gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
                <Calendar className="h-4 w-4" />
              </span>
              <div>
                <p className="text-[11px] font-medium text-slate-400">When</p>
                <p className="text-sm font-semibold text-slate-900">
                  {request.dateTime}
                </p>
                <p className="mt-0.5 text-[11px] text-slate-400">
                  1 other request for this time — the first one you accept gets
                  the slot
                </p>
              </div>
            </div>

            {/* Payment */}
            <div className="flex items-start gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
                <CreditCard className="h-4 w-4" />
              </span>
              <div>
                <p className="text-[11px] font-medium text-slate-400">Payment</p>
                <p className="text-sm font-semibold text-slate-900">
                  {request.price} paid
                </p>
                <p className="mt-0.5 text-[11px] text-slate-400">
                  Held safely until you accept. Refunded to{" "}
                  {request.name.split(" ")[0]} automatically if you decline.
                </p>
              </div>
            </div>

            {/* Message */}
            {request.message && (
              <div className="rounded-xl bg-slate-50 p-4">
                <p className="text-[11px] font-medium text-slate-400">
                  Message from {request.name.split(" ")[0]}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                  &ldquo;{request.message}&rdquo;
                </p>
              </div>
            )}
          </div>

          {/* Footer actions */}
          <DrawerFooter className="flex-row justify-end gap-2 border-t border-slate-100 px-5 py-4">
            <Button
              variant="outline"
              onClick={() => setDeclineOpen(true)}
              className="h-9 rounded-lg border-slate-300 px-4 text-sm font-semibold text-slate-900 hover:bg-slate-50"
            >
              Decline
            </Button>
            <Button
              onClick={() => onAccept?.(request)}
              className="h-9 rounded-lg bg-[#0f1115] px-4 text-sm font-semibold text-white hover:bg-slate-800"
            >
              Accept
            </Button>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>

      {/* Decline modal (outside drawer so it layers correctly) */}
      <DeclineRequestModal
        open={declineOpen}
        onClose={() => setDeclineOpen(false)}
        onConfirm={(payload) => {
          setDeclineOpen(false);
          onDecline?.(request);
          // payload (reason, message, sendBookingLink) can be sent to API here
          void payload;
        }}
        name={request.name}
        dateTime={request.dateTime}
        type={request.type}
        duration={request.duration}
        price={request.price}
      />
    </>
  );
}
"use client";

import React from "react";
import { ArrowUpRight, Check, Handshake, PhoneCall } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

interface BookingsOverviewProps {
  onOpenAvailability: () => void;
}

export function BookingsOverview({ onOpenAvailability }: BookingsOverviewProps) {
  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Bookings
        </h1>
        <p className="text-sm text-slate-500 mt-0.5">
          Get booked for 1:1 calls by fans and brands.
        </p>
      </div>

      {/* Dark Hero Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-[#0b0c10] text-white p-8 md:p-10 shadow-lg">
        {/* Subtle concentric circles background */}
        <div className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 h-[500px] w-[500px] rounded-full border border-white/5" />
        <div className="pointer-events-none absolute right-10 top-1/2 -translate-y-1/2 h-[360px] w-[360px] rounded-full border border-white/5" />
        <div className="pointer-events-none absolute right-20 top-1/2 -translate-y-1/2 h-[220px] w-[220px] rounded-full border border-white/10" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Content */}
          <div className="lg:col-span-7 space-y-4">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-slate-400">
              Bookings · 1:1 Calls
            </p>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight leading-[1.15]">
              Get paid for your time,
              <br />
              and let brands come to you
            </h2>
            <p className="text-sm text-slate-400 max-w-lg leading-relaxed">
              Fans book paid video or voice calls with you. Brands book calls to
              talk collabs. You set the hours and prices — and approve every
              request.
            </p>

            <div className="pt-2">
              <Button
                onClick={onOpenAvailability}
                className="bg-white text-slate-900 hover:bg-slate-100 font-semibold rounded-xl px-5 h-11"
              >
                Set up bookings
                <ArrowUpRight className="ml-1.5 h-4 w-4" />
              </Button>
            </div>

            <p className="text-xs text-slate-500 pt-1">
              Takes about 3 minutes. Nothing goes live until you share your link.
            </p>
          </div>

          {/* Right Floating Mockup Card */}
          <div className="lg:col-span-5 flex flex-col items-center lg:items-end justify-center">
            {/* Main Request Card - tilted right */}
            <div className="w-full max-w-[300px] rounded-2xl bg-white text-slate-900 p-4 shadow-xl border border-slate-100 rotate-3 transition-transform duration-300 hover:rotate-0">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-700">
                    <PhoneCall className="h-3.5 w-3.5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-900">
                      Priya Sharma
                    </p>
                    <p className="text-[11px] text-slate-400">
                      Video · 30 min · Thu 4:00 PM
                    </p>
                  </div>
                </div>
                <span className="text-sm font-bold text-slate-900">₹1,500</span>
              </div>

              <div className="mt-4 flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1 h-8 text-xs font-medium rounded-lg border-slate-200 text-slate-700 hover:bg-slate-50"
                >
                  Decline
                </Button>
                <Button
                  size="sm"
                  className="flex-1 h-8 text-xs font-medium rounded-lg bg-[#0f1115] text-white hover:bg-slate-800"
                >
                  Accept
                </Button>
              </div>
            </div>

            {/* Bottom Floating Pill - slight counter tilt for depth */}
            <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold text-slate-900 shadow-lg -rotate-2">
              <Handshake className="h-3 w-3" />
              <span>Nike wants a collab call</span>
            </div>
          </div>
        </div>
      </div>

      {/* Get Started Section */}
      <Card className="rounded-2xl border-slate-200/80 bg-white shadow-sm overflow-hidden">
        {/* Top Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b-2 border-slate-100">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#5F5F69]">
            Get started · 2 steps + 2 s optional
          </p>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1">
              <span className="h-1 w-8 rounded-full bg-slate-200" />
              <span className="h-1 w-8 rounded-full bg-slate-200" />
            </div>
            <span className="text-md font-medium text-[#5F5F69]">
              0 of 2 done
            </span>
          </div>
        </div>

        {/* 2-Column Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-slate-100">
          {/* Step 1 */}
          <div className="p-6 space-y-3">
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-slate-100 text-xs font-bold text-slate-700">
              1
            </span>
            <h3 className="text-base font-bold text-slate-900">
              Set your hours & prices
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed max-w-sm">
              Pick when people can book you and what each call costs — all on one
              page.
            </p>
            <div className="pt-2">
              <Button
                onClick={onOpenAvailability}
                size="sm"
                className="bg-[#0f1115] text-white hover:bg-slate-800 rounded-xl h-9 px-4 text-xs font-semibold"
              >
                <CalendarIcon className="mr-2 h-3.5 w-3.5" />
                Set hours & prices
              </Button>
            </div>
          </div>

          {/* Step 2 */}
          <div className="p-6 space-y-3">
            <div className="flex items-center gap-2">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-slate-100 text-xs font-bold text-slate-700">
                2
              </span>

            </div>
            <h3 className="text-base font-bold text-slate-900">
              Let AI take brand calls

              <span className="text-[8px] font-bold text-[#5F5F69] ml-2 bg-[#F5F6F9] rounded-full p-1">
                Optional
              </span>
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed max-w-sm">
              Your AI agent talks in your voice, finds out budget and timeline,
              and sends you a summary.
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}

function CalendarIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M8 2v4" />
      <path d="M16 2v4" />
      <rect width="18" height="18" x="3" y="4" rx="2" />
      <path d="M3 10h18" />
    </svg>
  );
}
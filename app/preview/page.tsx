"use client";

import React, { useState } from "react";
import { Link2, Crown, FileText, Pin, ChevronRight } from "lucide-react";
import Link from "next/link";

const COLORS = [
  { name: "Purple", value: "#592EFF" },
  { name: "Charcoal", value: "#1C1917" },
  { name: "Orange", value: "#F97316" },
  { name: "Red", value: "#EF4444" },
];

const FONTS = [
  { name: "Geist", className: "font-sans" },
  { name: "Ffigree", className: "font-serif" },
  { name: "DM Sans", className: "font-sans tracking-tight" },
  { name: "Urbanist", className: "font-sans" },
];

export default function PreviewPage() {
  const [selectedColor, setSelectedColor] = useState("#592EFF");
  const [selectedFont, setSelectedFont] = useState("Geist");

  return (
    <div className="min-h-screen bg-white text-stone-900 px-4 py-6 md:px-8">
      {/* Top Heading */}
      <div className="text-center mb-6">
        <h1 className="text-xl md:text-2xl font-bold text-stone-900">
          Here&apos;s your website
        </h1>
        <p className="text-xs md:text-sm text-stone-500 mt-1">
          Preview and customize the look — you can always change this later.
        </p>
      </div>

      {/* Main Content Grid */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-5 items-start">
        {/* Left: Browser Mockup Preview (taller + gradient bg) */}
        <div className="w-full bg-gradient-to-b from-stone-200/80 via-stone-100 to-stone-200/80 border border-stone-200 rounded-2xl p-0 overflow-hidden shadow-sm">
          {/* Browser Top Bar */}
          <div className="flex items-center gap-3 px-4 py-2.5 border-b border-stone-200/70 bg-white/60">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-stone-300" />
              <span className="w-2.5 h-2.5 rounded-full bg-stone-300" />
              <span className="w-2.5 h-2.5 rounded-full bg-stone-300" />
            </div>
            <div className="bg-white/90 border border-stone-200 rounded-full px-3 py-1 text-[12px] text-stone-500 w-fit">
              creators.app/aanya
            </div>
          </div>

          {/* Browser Inner Website — fills full width, no side gap */}
          <div className="bg-white w-full overflow-hidden">
            {/* Website Navbar */}
            <div className="flex items-center justify-between px-4 py-2.5 border-b border-stone-100">
              <div className="flex items-center gap-3 text-[10px] font-medium text-stone-700">
                <span className="border-b-1 border-black">Home</span>
                <span className="text-stone-400">Evaluation</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[9px] text-stone-500">Login</span>
                <span
                  className="text-[9px] px-2.5 py-1 rounded text-white font-medium"
                  style={{ backgroundColor: selectedColor }}
                >
                  Join
                </span>
              </div>
            </div>

            {/* Website Body — no outer padding gap, only internal column gap */}
            <div className="w-full px-0 py-4 grid grid-cols-1 md:grid-cols-[160px_1fr_160px] gap-0">
              <div className="space-y-3  bg-[#F1F0EC] h-max ">
                {/* Hero Image */}
                <div className="w-full h-40 relative overflow-hidden rounded-lg">
                  <img
                    src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&auto=format&fit=crop&q=80"
                    alt="Yoga hero"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Avatar */}
                <div className="flex flex-col items-center -mt-8 relative z-10 px-2">
                  <div
                    className="w-12 h-12 rounded-full border-2 border-white overflow-hidden shadow"
                    style={{ backgroundColor: "#D9D9D9" }}
                  >
                    <img
                      src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80"
                      alt="Maya Chen"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex items-center justify-center gap-1 mt-1">
                    <p className="text-[11px] font-semibold">Maya Chen</p>
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="w-3 h-3 text-stone-900 shrink-0"
                    >
                      {/* Scalloped seal outline */}
                      <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z" />
                      {/* Check mark */}
                      <path d="m9 12 2 2 4-4" />
                    </svg>
                  </div>
                  <p className="text-[8px] text-center text-stone-500 leading-tight mt-0.5">
                    Yoga teacher &amp; wellness coach · slow living advocate. Sharing what&apos;s
                    helping me build a life that feels good, one mindful step at a time.{" "}
                    <button
                      type="button"
                      className="text-stone-800 font-medium hover:underline inline"
                    >
                      See more
                    </button>
                  </p>

                  <div className="flex items-center gap-2 mt-2 text-[8px] text-stone-600">
                    <span>1.2k Subscribers</span>
                    <span>•</span>
                    <span>220 Posts</span>
                  </div>

                  <div className="flex items-center gap-1.5 w-full mt-2.5">
                    <button
                      className="flex-1 text-[9px] py-1.5 rounded text-white font-medium"
                      style={{ backgroundColor: selectedColor }}
                    >
                      Subscribe
                    </button>
                    <button className="flex-1 text-[9px] py-1.5 rounded border border-stone-300 text-stone-700 bg-white">
                      Download
                    </button>
                  </div>

                  <div className="w-full mt-3">
                    <p className="text-[9px] font-semibold mb-1">Highlights</p>
                    <div className="grid grid-cols-3 gap-1">
                      {["Yoga", "Meditate", "Breath", "Sleep", "Focus"].map((item) => (
                        <div
                          key={item}
                          className="bg-stone-100 rounded p-1 text-center text-[7px] text-stone-600"
                        >
                          {item}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Center Column */}
              <div className="space-y-3 px-2">
                <div className="flex items-center gap-2 text-[10px]">
                  <span
                    className="px-2 py-0.5 rounded-full text-white font-medium max-sm:mt-2"
                    style={{ backgroundColor: selectedColor }}
                  >
                    All
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-stone-100 text-stone-600">
                    Members Only
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-stone-100 text-stone-600">
                    Public
                  </span>
                </div>

                <div className="space-y-1">
                  <p className="text-[10px] font-medium text-stone-800">Recent</p>
                  <div className="flex items-center gap-1.5 text-[9.5px] text-stone-500">
                    <Pin className="w-3 h-3 shrink-0 text-stone-700" strokeWidth={2.2} />
                    <span className="font-semibold text-stone-700">Pinned</span>
                    <span className="text-stone-400">· 1 h ago</span>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="grid grid-cols-12 grid-rows-2 gap-0.5 h-[180px]">
                    {/* Left: one full-height image spanning 2 rows */}
                    <div className="col-span-6 row-span-2 bg-stone-200  flex items-center justify-center text-stone-400 text-xs overflow-hidden">
                      🖼️
                    </div>

                    {/* Right top: two small images side by side */}
                    <div className="col-span-3 bg-stone-200  flex items-center justify-center text-stone-400 text-xs overflow-hidden">
                      🖼️
                    </div>
                    <div className="col-span-3 bg-stone-200  flex items-center justify-center text-stone-400 text-xs overflow-hidden">
                      🖼️
                    </div>

                    {/* Right bottom: one small image + blurred +3 tile */}
                    <div className="col-span-3 bg-stone-200  flex items-center justify-center text-stone-400 text-xs overflow-hidden">
                      🖼️
                    </div>
                    <div className="col-span-3 relative bg-stone-400  flex items-center justify-center text-stone-800 text-xs font-semibold overflow-hidden">
                      {/* blurred background */}
                      <div className="absolute inset-0 bg-stone-400/80 backdrop-blur-sm" />
                      <span className="relative z-10 font-semibold text-stone-900">+3</span>
                    </div>
                  </div>

                  {/* Caption */}
                  <p className="text-[10px] font-medium text-stone-800">
                    Sunday market haul + what&apos;s in my studio bag this week
                  </p>
                </div>

                <div className="space-y-1">
                  <p className="text-[9px] text-stone-400">2h ago</p>
                  <p className="text-[9.5px] text-stone-700 leading-relaxed">
                    Three things I wish someone told me before my first year of teaching yoga:
                    your body will not look like your students&apos; bodies, rest is a practice
                    not a reward, and the...
                  </p>
                  <button
                    type="button"
                    className="text-[9px] font-semibold text-stone-800 underline block pt-0.5"
                  >
                    see more
                  </button>
                </div>

                <div className="space-y-2 pt-1">
                  <p className="text-[9px] text-stone-400">5h ago</p>

                  {/* 1 big left image + 2 stacked right images — increased height */}
                  <div className="grid grid-cols-12 gap-0.5 h-[240px]">
                    {/* Big left image */}
                    <div className="col-span-7 bg-stone-200  flex items-center justify-center text-stone-400 text-xs overflow-hidden">
                      🖼️
                    </div>

                    {/* Right side: 2 images stacked up/down */}
                    <div className="col-span-5 grid grid-rows-2 gap-0.5">
                      <div className="bg-stone-200  flex items-center justify-center text-stone-400 text-xs overflow-hidden">
                        🖼️
                      </div>
                      <div className="bg-stone-200  flex items-center justify-center text-stone-400 text-xs overflow-hidden">
                        🖼️
                      </div>
                    </div>
                  </div>

                  <p className="text-[10px] font-medium text-stone-800">Studio shoot</p>
                </div>

                <div>
                  <p className="text-[9px] font-semibold mb-1">Studio about</p>
                  <p className="text-[8px] text-stone-400 mb-2">See more</p>
                </div>
              </div>

              {/* Right Column */}
              <div className="space-y-3 px-2">
                <div
                  className="relative rounded-xl p-3 text-white overflow-hidden"
                  style={{
                    background: `linear-gradient(135deg, ${selectedColor}, #2A156E)`,
                  }}
                >
                  {/* Top-right half-circle bubble using the requested gradient */}
                  <div
                    className="absolute -top-10 -right-10 w-28 h-28 rounded-full pointer-events-none"
                    style={{
                      background: "linear-gradient(135deg, rgba(255,255,255,0.35) 0%, rgba(241,240,236,0.05) 71.43%)",
                    }}
                  />

                  {/* Content */}
                  <div className="relative z-10">
                    <span className="inline-flex items-center gap-1 text-[7px] uppercase tracking-wider opacity-90 bg-white/15 px-2 py-0.5 rounded">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                      Upcoming Event
                    </span>
                    <p className="text-[10px] font-semibold leading-snug mt-6">
                      Live Q&amp;A: Building a Low-Maintenance Routine
                    </p>
                    <button className="mt-2 bg-white text-stone-900 text-[8px] font-medium px-2.5 py-1.5 rounded">
                      Set Reminder
                    </button>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <p className="text-[10px] font-semibold">Subscriptions</p>
                    <span className="inline-flex items-center gap-0.5 text-[8px] text-black font-bold">
                      View all
                      <ChevronRight className="w-2.5 h-2.5" strokeWidth={2.5} />
                    </span>
                  </div>

                  {/* Tier 1: Community */}
                  <div
                    className="rounded-lg p-2.5"
                    style={{
                      background: "var(--Surface-Base, #F1F0EC)",
                      border: "0.55px solid var(--Border-Default, #E2E0E6)",
                    }}
                  >
                    <p className="text-[9px] font-semibold text-stone-900">Community</p>
                    <p className="text-[11px] font-bold text-stone-900 mt-1">
                      ₹199 <span className="text-[7px] font-normal text-stone-400">/month</span>
                    </p>
                    <p className="text-[8px] text-stone-500 mt-1">
                      Community Post &amp; Live
                    </p>
                    <button
                      className="w-full mt-2.5 text-[9px] py-1.5 rounded text-white font-medium"
                      style={{ backgroundColor: selectedColor }}
                    >
                      Subscribe
                    </button>
                  </div>

                  {/* Tier 2: Inner Circle */}
                  <div
                    className="rounded-lg p-2.5"
                    style={{
                      background: "var(--Surface-Base, #F1F0EC)",
                      border: "0.55px solid var(--Border-Default, #E2E0E6)",
                    }}
                  >
                    <p className="text-[9px] font-semibold text-stone-900">Inner Circle</p>
                    <p className="text-[11px] font-bold text-stone-900 mt-1">
                      ₹599 <span className="text-[7px] font-normal text-stone-400">/month</span>
                    </p>
                    <p className="text-[8px] text-stone-500 mt-1">
                      Everything + 1:1 access
                    </p>
                    <button
                      className="w-full mt-2.5 text-[9px] py-1.5 rounded text-white font-medium"
                      style={{ backgroundColor: selectedColor }}
                    >
                      Subscribe
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Customization Panel */}
        <div className="space-y-4">
          {/* Make it yours Card */}
          <div className="bg-white border border-stone-200 rounded-2xl p-5 shadow-sm">
            <h2 className="text-base font-semibold text-stone-900">
              Make it yours
            </h2>
            <p className="text-xs text-stone-500 mt-0.5 mb-4">
              Pick a look for your site. You can change this anytime.
            </p>

            {/* Color Section */}
            <div className="mb-5">
              <p className="text-xs font-medium text-stone-700 mb-2">Color</p>
              <div className="flex items-center gap-4">
                {COLORS.map((color) => (
                  <button
                    key={color.name}
                    type="button"
                    onClick={() => setSelectedColor(color.value)}
                    className="flex flex-col items-center gap-1.5"
                  >
                    <span
                      className={`w-7 h-7 rounded-full flex items-center justify-center ring-offset-2 ${selectedColor === color.value
                        ? "ring-2 ring-stone-900"
                        : ""
                        }`}
                      style={{ backgroundColor: color.value }}
                    />
                    <span className="text-[10px] text-stone-500">
                      {color.name}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Font Section */}
            <div>
              <p className="text-xs font-medium text-stone-700 mb-2">Font</p>
              <div className="space-y-2">
                {FONTS.map((font) => (
                  <button
                    key={font.name}
                    type="button"
                    onClick={() => setSelectedFont(font.name)}
                    className={`w-full flex items-center gap-2 px-3 py-2.5 rounded-lg border text-left text-xs transition-colors ${selectedFont === font.name
                      ? "border-stone-900 bg-[#F1F0EC] font-medium"
                      : "border-stone-200 bg-[#F1F0EC] hover:bg-stone-100"
                      }`}
                  >
                    <span className="text-sm font-semibold">Aa</span>
                    <span>{font.name}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Features Card */}
          <div className="bg-white border border-stone-200 rounded-2xl p-4 shadow-sm space-y-3 text-xs text-stone-700">
            <div className="flex items-center gap-2.5">
              <FileText className="w-4 h-4 text-stone-500 shrink-0" />
              <span>Post exclusive content for your subscribers</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Crown className="w-4 h-4 text-stone-500 shrink-0" />
              <span>Sell memberships & one-off unlocks</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Link2 className="w-4 h-4 text-stone-500 shrink-0" />
              <span>Replace every other bio link with this one</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Action Buttons */}
      <div className="max-w-6xl mx-auto mt-6 flex items-center justify-start gap-2">
        <button
          type="button"
          className="h-11 px-6 text-xs font-medium text-white rounded-lg"
          style={{ backgroundColor: selectedColor }}
        >
          <Link href="/bookings"> Complete Building the Website </Link>

        </button>
        <button
          type="button"
          className="h-11 px-6 text-xs font-medium text-stone-700 bg-stone-100 border border-l-0 border-stone-200 rounded-lg hover:bg-stone-200/70"
        >
          <Link href="/bookings">
            Skip to Dashboard
          </Link>
        </button>
      </div>
    </div>
  );
}
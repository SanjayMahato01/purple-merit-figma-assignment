"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { AuthModal } from "@/components/auth/auth-modal";

export default function LandingPage() {
  const [authOpen, setAuthOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-[#FDF5F2] text-[#2D2A2A] font-sans">
      {/* Top Navigation Bar */}
      <header className="w-full border-b border-stone-300/80 bg-[#FDF5F2] px-6 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo Placeholder */}
          <div className="w-24 h-6 bg-[#C4B8B4] rounded-sm flex items-center justify-center text-[10px] text-stone-600 font-medium tracking-wider">
            LOGO
          </div>

          {/* Center Navigation Links */}
          <nav className="hidden md:flex items-center space-x-8 text-xs font-medium text-stone-600">
            <Link href="#nav-1" className="hover:text-stone-900 transition-colors">
              Nav 1
            </Link>
            <Link href="#nav-2" className="hover:text-stone-900 transition-colors">
              Nav 2
            </Link>
            <Link href="#nav-3" className="hover:text-stone-900 transition-colors">
              Nav 3
            </Link>
            <Link href="#nav-4" className="hover:text-stone-900 transition-colors">
              Nav 4
            </Link>
          </nav>

          {/* Right Auth / CTA Actions */}
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setAuthOpen(true)}
              className="text-xs font-medium text-stone-700 hover:text-stone-950 transition-colors"
            >
              Sign in
            </button>
            <Button
              size="sm"
              onClick={() => setAuthOpen(true)}
              className="h-7 px-3 text-xs bg-[#3B2F2F] hover:bg-[#2A2121] text-white rounded-sm"
            >
              Join as a Creator
            </Button>
          </div>
        </div>
      </header>

      {/* Main Hero Section */}
      <main className="flex-1 flex flex-col items-center px-4 pt-16 pb-24">
        <div className="w-full max-w-4xl flex flex-col items-center text-center">
          {/* Eyebrow / Tagline */}
          <p className="text-xs tracking-widest uppercase text-stone-500 mb-4">
            Tagline / Eyebrow
          </p>

          {/* Main Headline */}
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-[#2A2424] max-w-2xl leading-tight mb-6">
            Lo-Fi Dummy Headline Here
          </h1>

          {/* Subheadline */}
          <p className="text-sm md:text-base text-stone-600 max-w-xl leading-relaxed mb-8">
            Body copy goes here. Use this space to explain your value
            proposition in two lines—clear, direct, and easy to scan.
          </p>

          {/* Call-to-Action Buttons */}
          <div className="flex items-center space-x-3 mb-14">
            <Button
              size="sm"
              onClick={() => setAuthOpen(true)}
              className="h-8 px-4 text-xs bg-[#4D4D4D] hover:bg-[#2A2121] text-white rounded-sm"
            >
              Get Started
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="h-8 px-4 text-xs font-normal border-stone-400 bg-transparent hover:bg-stone-200/50 text-stone-800 rounded-sm"
            >
              Learn More
            </Button>
          </div>

          {/* Hero Image / Media Placeholder */}
          <div className="w-full max-w-3xl h-64 md:h-80 bg-[#CFC5C2] border border-stone-400/70 rounded-sm flex items-center justify-center">
            <span className="text-xs tracking-widest uppercase text-stone-600 font-medium">
              Image Placeholder
            </span>
          </div>
        </div>
      </main>

      {/* Authentication Modal */}
      <AuthModal open={authOpen} onOpenChange={setAuthOpen} />
    </div>
  );
}
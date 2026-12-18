"use client";

import React, { useState } from "react";
import { Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { VerifyOtpForm } from "./verify-otp-form";
import { CompleteProfile } from "./complete-profile"; // adjust path if needed

interface MobileAuthProps {
  onSwitchMode: () => void;
  onVerified?: (mobile: string) => void;
}

export function MobileAuth({ onSwitchMode, onVerified }: MobileAuthProps) {
  const [mobile, setMobile] = useState("");
  const [isOtpStep, setIsOtpStep] = useState(false);
  const [isProfileStep, setIsProfileStep] = useState(false);

  const isInputEmpty = mobile.trim().length === 0;

  const handleContinue = (e: React.FormEvent) => {
    e.preventDefault();
    if (isInputEmpty) return;
    console.log({ mobile, action: "send_otp" });
    setIsOtpStep(true);
  };

  // Step 3: Complete Profile
  if (isProfileStep) {
    return (
      <CompleteProfile
        onComplete={(data) => {
          console.log({ mobile, ...data, action: "profile_completed" });
        }}
      />
    );
  }

  // Step 2: OTP Verification
  if (isOtpStep) {
    return (
      <VerifyOtpForm
        mobile={mobile}
        onBack={() => setIsOtpStep(false)}
        onVerify={(code) => {
          console.log({ mobile, code, action: "otp_verified" });
          onVerified?.(mobile);
          setIsOtpStep(false);
          setIsProfileStep(true); // <-- render CompleteProfile after verify
        }}
      />
    );
  }

  // Step 1: Mobile Input
  return (
    <div>
      {/* Compact Header */}
      <div className="flex flex-col items-center text-center space-y-1 mb-4">
        <div
          className="w-10 h-10 rounded-full border border-stone-300 mb-2"
          style={{
            backgroundImage: "radial-gradient(#d6d3d1 1px, transparent 1px)",
            backgroundSize: "4px 4px",
          }}
        />
        <h2 className="text-base font-semibold text-stone-900">
          Welcome to Creators.app
        </h2>
        <p className="text-xs text-stone-500">
          Please sign in or sign up below.
        </p>
      </div>

      <form onSubmit={handleContinue} className="space-y-3">
        {/* Label + Toggle in original place */}
        <div className="flex items-center justify-between">
          <Label htmlFor="mobile" className="text-xs font-semibold text-stone-800">
            Mobile Number
          </Label>

          <button
            type="button"
            onClick={onSwitchMode}
            className="inline-flex items-center gap-1.5 text-xs text-stone-600 hover:text-stone-900 transition-colors"
          >
            <Mail className="w-3.5 h-3.5" />
            <span>Use Email</span>
          </button>
        </div>

        <Input
          id="mobile"
          type="tel"
          placeholder="+1 (555) 000-0000"
          value={mobile}
          onChange={(e) => setMobile(e.target.value)}
          className="h-10 text-sm bg-white border-stone-200 focus-visible:ring-stone-400"
        />

        <Button
          type="submit"
          disabled={isInputEmpty}
          className="w-full h-10 text-xs font-medium rounded-lg border shadow-none transition-colors bg-stone-900 hover:bg-stone-800 text-white disabled:bg-[#E5E5E5] disabled:text-stone-400 disabled:border-stone-200 disabled:cursor-not-allowed disabled:opacity-100"
        >
          Continue with Mobile
        </Button>
      </form>
    </div>
  );
}
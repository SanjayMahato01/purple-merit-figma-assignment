"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

interface VerifyOtpFormProps {
  mobile: string;
  onBack: () => void;
  onVerify?: (code: string) => void;
}

export function VerifyOtpForm({ mobile, onBack, onVerify }: VerifyOtpFormProps) {
  const [otp, setOtp] = useState<string[]>(Array(6).fill(""));
  const [countdown, setCountdown] = useState(90);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const isComplete = otp.every((digit) => digit.trim() !== "");

  // Auto-focus the first empty box on mount (shows blinking cursor immediately)
  useEffect(() => {
    const firstEmptyIndex = otp.findIndex((d) => d === "");
    const target = firstEmptyIndex === -1 ? 5 : firstEmptyIndex;
    inputRefs.current[target]?.focus();
  }, []);

  // Countdown timer
  useEffect(() => {
    if (countdown <= 0) return;
    const timer = setInterval(() => {
      setCountdown((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [countdown]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? `0${secs}` : secs}`;
  };

  const focusInput = (index: number) => {
    const input = inputRefs.current[index];
    if (!input) return;
    input.focus();
    // Place cursor at the end so the blinking cursor is visible
    const len = input.value.length;
    input.setSelectionRange(len, len);
  };

  const handleChange = (index: number, value: string) => {
    const cleanValue = value.replace(/\D/g, "");
    if (!cleanValue) return;

    // Handle paste / multi-digit input
    if (cleanValue.length > 1) {
      const digits = cleanValue.slice(0, 6 - index).split("");
      const nextOtp = [...otp];
      digits.forEach((digit, i) => {
        if (index + i < 6) nextOtp[index + i] = digit;
      });
      setOtp(nextOtp);
      const nextFocus = Math.min(index + digits.length, 5);
      focusInput(nextFocus);
      return;
    }

    const nextOtp = [...otp];
    nextOtp[index] = cleanValue;
    setOtp(nextOtp);

    if (index < 5) {
      focusInput(index + 1);
    }
  };

  const handleKeyDown = (
    index: number,
    e: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (e.key === "Backspace") {
      e.preventDefault();
      const nextOtp = [...otp];
      if (nextOtp[index]) {
        nextOtp[index] = "";
        setOtp(nextOtp);
        focusInput(index);
      } else if (index > 0) {
        nextOtp[index - 1] = "";
        setOtp(nextOtp);
        focusInput(index - 1);
      }
    } else if (e.key === "ArrowLeft" && index > 0) {
      focusInput(index - 1);
    } else if (e.key === "ArrowRight" && index < 5) {
      focusInput(index + 1);
    }
  };

  // Click anywhere on box focuses the input with blinking cursor visible
  const handleBoxClick = (index: number) => {
    focusInput(index);
  };

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isComplete) return;
    const code = otp.join("");
    console.log({ mobile, code, action: "verify_otp" });
    onVerify?.(code);
  };

  const handleResend = () => {
    console.log({ mobile, action: "resend_otp" });
    setOtp(Array(6).fill(""));
    setCountdown(90);
    focusInput(0);
  };

  return (
    <div>
      {/* Top Back Button */}
      <div className="mb-3">
        <button
          type="button"
          onClick={onBack}
          aria-label="Go back to mobile number"
          className="inline-flex items-center justify-center w-7 h-7 rounded-md text-stone-500 hover:text-stone-900 hover:bg-stone-100 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
      </div>

      <form onSubmit={handleVerify} className="space-y-4">
        <div className="space-y-1">
          <h3 className="text-sm font-semibold text-stone-900">
            Enter verification code
          </h3>
          <p className="text-[11px] text-stone-500">
            We sent a 6-digit code to {mobile}
          </p>
        </div>

        {/* 6-digit OTP boxes */}
        <div className="flex items-center justify-between gap-2">
          {otp.map((digit, index) => (
            <div
              key={index}
              onClick={() => handleBoxClick(index)}
              className="w-10 h-11 flex items-center justify-center bg-white border border-stone-200 rounded-lg cursor-text focus-within:ring-2 focus-within:ring-stone-400 focus-within:border-stone-400 transition-shadow"
            >
              <input
                ref={(el) => {
                  inputRefs.current[index] = el;
                }}
                type="text"
                inputMode="numeric"
                autoComplete="one-time-code"
                maxLength={1}
                value={digit}
                onChange={(e) => handleChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                onFocus={(e) => {
                  // Keep blinking cursor at the end
                  const len = e.target.value.length;
                  requestAnimationFrame(() =>
                    e.target.setSelectionRange(len, len)
                  );
                }}
                className="w-full h-full text-center text-sm font-medium text-stone-900 bg-transparent border-none outline-none caret-stone-900"
              />
            </div>
          ))}
        </div>

        {/* Resend text */}
        <p className="text-[11px] text-stone-500 text-center">
          Didn&apos;t get a code?{" "}
          {countdown > 0 ? (
            <span>Resend in {formatTime(countdown)}</span>
          ) : (
            <button
              type="button"
              onClick={handleResend}
              className="font-semibold text-stone-800 hover:underline"
            >
              Resend
            </button>
          )}
        </p>

        <Button
          type="submit"
          disabled={!isComplete}
          className="w-full h-10 text-xs font-medium rounded-lg border shadow-none transition-colors bg-stone-900 hover:bg-stone-800 text-white disabled:bg-[#E5E5E5] disabled:text-stone-400 disabled:border-stone-200 disabled:cursor-not-allowed disabled:opacity-100"
        >
          Verify
        </Button>
      </form>
    </div>
  );
}
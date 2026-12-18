"use client";

import React from "react";

interface PasswordStrengthIndicatorProps {
  password: string;
}

export function PasswordStrengthIndicator({
  password,
}: PasswordStrengthIndicatorProps) {
  const hasMinLength = password.length >= 8;
  const hasNumberOrSymbol = /[0-9!@#$%^&*(),.?":{}|<>]/.test(password);
  const isStrong = hasMinLength && hasNumberOrSymbol;
  const hasAnyInput = password.length > 0;

  return (
    <div className="space-y-1.5">
      {/* Strength Bars */}
      <div className="flex items-center gap-1.5">
        <div
          className={`h-1 flex-1 rounded-full transition-colors ${
            hasAnyInput ? "bg-stone-900" : "bg-stone-200"
          }`}
        />
        <div
          className={`h-1 flex-1 rounded-full transition-colors ${
            hasMinLength ? "bg-stone-900" : "bg-stone-200"
          }`}
        />
        <div
          className={`h-1 flex-1 rounded-full transition-colors ${
            isStrong ? "bg-stone-900" : "bg-stone-200"
          }`}
        />
      </div>

      {/* Helper Text */}
      <p className="text-[10px] text-stone-400">
        Use at least 8 characters, a number, and a symbol.
      </p>
    </div>
  );
}
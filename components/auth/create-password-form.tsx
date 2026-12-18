"use client";

import React, { useState } from "react";
import { ArrowLeft, Eye, EyeOff, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PasswordStrengthIndicator } from "./password-strength-indicator";

interface CreatePasswordFormProps {
  email: string;
  onEditEmail: () => void;
  onSuccess?: () => void;
}

export function CreatePasswordForm({
  email,
  onEditEmail,
  onSuccess,
}: CreatePasswordFormProps) {
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [touched, setTouched] = useState(false);

  const isPasswordEmpty = password.trim().length === 0;

  // Password rule: 8+ chars, at least one letter, one number, one symbol
  const hasMinLength = password.length >= 8;
  const hasLetter = /[a-zA-Z]/.test(password);
  const hasNumber = /\d/.test(password);
  const hasSymbol = /[^a-zA-Z0-9\s]/.test(password);

  const isPasswordValid =
    hasMinLength && hasLetter && hasNumber && hasSymbol;

  const showError = touched && !isPasswordEmpty && !isPasswordValid;

  const handleCreateAccount = (e: React.FormEvent) => {
    e.preventDefault();
    setTouched(true);
    if (isPasswordEmpty || !isPasswordValid) return;

    // Save/ensure email exists in localStorage
    const STORAGE_KEY = "creators_app_emails";
    const stored = localStorage.getItem(STORAGE_KEY);
    const existingEmails: string[] = stored ? JSON.parse(stored) : [];
    const normalizedEmail = email.trim().toLowerCase();

    if (!existingEmails.includes(normalizedEmail)) {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify([...existingEmails, normalizedEmail])
      );
    }

    console.log({ email: normalizedEmail, password, action: "create_account" });
    onSuccess?.();
  };

  return (
    <div>
      {/* Top Back Button */}
      <div className="mb-3">
        <button
          type="button"
          onClick={onEditEmail}
          aria-label="Go back to email"
          className="inline-flex items-center justify-center w-7 h-7 rounded-md text-stone-500 hover:text-stone-900 hover:bg-stone-100 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
      </div>

      {/* Email Preview Box */}
      <div className="flex items-center justify-between px-3 py-2.5 bg-stone-100 border border-stone-200 rounded-lg mb-5">
        <span className="text-xs text-stone-600 truncate mr-2">{email}</span>
        <button
          type="button"
          onClick={onEditEmail}
          className="text-xs font-semibold text-stone-800 hover:underline shrink-0"
        >
          Edit
        </button>
      </div>

      <form onSubmit={handleCreateAccount} className="space-y-4">
        <div className="space-y-1">
          <h3 className="text-sm font-semibold text-stone-900">
            Create a password
          </h3>
          <p className="text-[11px] text-stone-500">
            You&apos;re creating a new Creators.app account.
          </p>
        </div>

        <div className="space-y-2">
          <Label
            htmlFor="password"
            className="text-xs font-semibold text-stone-800"
          >
            Create a password
          </Label>

          <div className="relative">
            <Input
              id="password"
              type={showPassword ? "text" : "password"}
              placeholder="••••••••"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (!touched) setTouched(true);
              }}
              onBlur={() => setTouched(true)}
              className={`h-10 pr-10 text-sm bg-white focus-visible:ring-stone-400 ${
                showError ? "border-red-500 focus-visible:ring-red-400" : "border-stone-200"
              }`}
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700"
              tabIndex={-1}
            >
              {showPassword ? (
                <EyeOff className="w-4 h-4" />
              ) : (
                <Eye className="w-4 h-4" />
              )}
            </button>
          </div>

          {/* Validation error under input */}
          {showError && (
            <p className="flex items-start gap-1 text-[9px] text-red-600 mt-1">
              <AlertTriangle className="w-2.5 h-2.5 shrink-0 mt-0.5" />
              <span>
                Password must be 8+ characters and include a letter, a number,
                and a symbol.
              </span>
            </p>
          )}
        </div>

        {/* Password Strength Indicator */}
        <PasswordStrengthIndicator password={password} />

        <Button
          type="submit"
          disabled={isPasswordEmpty || !isPasswordValid}
          className="w-full h-10 text-xs font-medium rounded-lg border shadow-none transition-colors bg-stone-900 hover:bg-stone-800 text-white disabled:bg-[#E5E5E5] disabled:text-stone-400 disabled:border-stone-200 disabled:cursor-not-allowed disabled:opacity-100"
        >
          Create Account
        </Button>
      </form>
    </div>
  );
}
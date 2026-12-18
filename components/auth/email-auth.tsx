"use client";

import React, { useState } from "react";
import { Smartphone, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CreatePasswordForm } from "./create-password-form";
import { LoginPasswordForm } from "./login-password-form";
import { CompleteProfile } from "./complete-profile";

interface EmailAuthProps {
  onSwitchMode: () => void;
}

const STORAGE_KEY = "creators_app_emails";
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function EmailAuth({ onSwitchMode }: EmailAuthProps) {
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [step, setStep] = useState<"email" | "create" | "login" | "profile">("email");

  const isInputEmpty = email.trim().length === 0;

  const handleContinue = (e: React.FormEvent) => {
    e.preventDefault();

    if (isInputEmpty) {
      setError("Email is required.");
      return;
    }

    const normalizedEmail = email.trim().toLowerCase();

    if (!EMAIL_REGEX.test(normalizedEmail)) {
      setError("Please enter a valid email address.");
      return;
    }

    // Clear error if valid
    setError(null);

    // Read existing emails from localStorage
    const stored = localStorage.getItem(STORAGE_KEY);
    const existingEmails: string[] = stored ? JSON.parse(stored) : [];

    if (existingEmails.includes(normalizedEmail)) {
      // Existing user -> show login password screen
      setStep("login");
    } else {
      // New user -> save email & show create password screen
      const updated = [...existingEmails, normalizedEmail];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      setStep("create");
    }
  };

  if (step === "create") {
    return (
      <CreatePasswordForm
        email={email}
        onEditEmail={() => setStep("email")}
        onSuccess={() => setStep("profile")}
      />
    );
  }

  if (step === "login") {
    return (
      <LoginPasswordForm
        email={email}
        onEditEmail={() => setStep("email")}
        onSuccess={() => setStep("profile")}
      />
    );
  }

  if (step === "profile") {
    return <CompleteProfile />;
  }

  // Email input step
  return (
    <div>
      {/* Compact Header */}
      <div className="flex flex-col items-center text-center space-y-1 mb-4">
        <div
          className="w-14 h-14 rounded-full border border-stone-300 mb-2"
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

      <form onSubmit={handleContinue} className="space-y-3" noValidate>
        <div className="flex items-center justify-between">
          <Label
            htmlFor="email"
            className="text-xs font-semibold text-stone-800"
          >
            Email
          </Label>

          <button
            type="button"
            onClick={onSwitchMode}
            className="inline-flex items-center gap-1.5 text-xs text-stone-600 hover:text-stone-900 transition-colors"
          >
            <Smartphone className="w-3.5 h-3.5" />
            <span>Use Mobile Number</span>
          </button>
        </div>

        <div className="space-y-2">
          <Input
            id="email"
            type="email"
            placeholder="you@email.com"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (error) setError(null);
            }}
            aria-invalid={Boolean(error)}
            className={`h-10 text-sm bg-white focus-visible:ring-stone-400 ${
              error
                ? "border-red-500 focus-visible:ring-red-400"
                : "border-stone-200"
            }`}
          />

          {error && (
            <p className="flex items-start gap-1 text-[11px] text-red-600 mt-1">
              <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
              <span>{error}</span>
            </p>
          )}
        </div>

        <Button
          type="submit"
          disabled={isInputEmpty}
          className="w-full h-10 text-xs font-medium rounded-lg border shadow-none transition-colors bg-stone-900 hover:bg-stone-800 text-white disabled:bg-[#E5E5E5] disabled:text-stone-400 disabled:border-stone-200 disabled:cursor-not-allowed disabled:opacity-100"
        >
          Continue with Email
        </Button>
      </form>

      {/* Divider */}
      <div className="relative my-4">
        <div className="absolute inset-0 flex items-center">
          <span className="w-full border-t border-stone-200" />
        </div>
      </div>

      {/* OAuth Buttons */}
      <div className="space-y-2">
        <Button
          type="button"
          variant="outline"
          className="w-full h-10 text-xs font-medium text-stone-800 border-stone-200 bg-white hover:bg-stone-50 rounded-lg shadow-none"
          onClick={() => console.log("Google sign in")}
        >
          <svg className="w-4 h-4 mr-2" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z" />
            <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z" />
            <path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z" />
            <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z" />
          </svg>
          Sign in with Google
        </Button>

        <Button
          type="button"
          variant="outline"
          className="w-full h-10 text-xs font-medium text-stone-800 border-stone-200 bg-white hover:bg-stone-50 rounded-lg shadow-none"
          onClick={() => console.log("Apple sign in")}
        >
          <svg className="w-4 h-4 mr-2 fill-current text-black" viewBox="0 0 24 24">
            <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
          </svg>
          Sign in with Apple
        </Button>
      </div>
    </div>
  );
}
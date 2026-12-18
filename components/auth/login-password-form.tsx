"use client";

import React, { useState } from "react";
import { ArrowLeft, Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ForgotPasswordForm } from "./forgot-password-form"; // adjust path

interface LoginPasswordFormProps {
  email: string;
  onEditEmail: () => void;
  onSuccess?: () => void;
}

export function LoginPasswordForm({
  email,
  onEditEmail,
  onSuccess,
}: LoginPasswordFormProps) {
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isForgotPassword, setIsForgotPassword] = useState(false);

  const isPasswordEmpty = password.trim().length === 0;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (isPasswordEmpty) return;
    console.log({ email, password, action: "login" });
    onSuccess?.();
  };

  // Show Forgot Password flow
  if (isForgotPassword) {
    return (
      <ForgotPasswordForm
        email={email}
        onEditEmail={onEditEmail}
        onBackToLogin={() => setIsForgotPassword(false)}
      />
    );
  }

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

      <form onSubmit={handleLogin} className="space-y-4">
        <div className="space-y-1">
          <h3 className="text-sm font-semibold text-stone-900">
            Enter your password
          </h3>
          <p className="text-[11px] text-stone-500">
            Welcome back! Enter your password to continue.
          </p>
        </div>

        <div className="space-y-2">
          <div className="relative">
            <Input
              id="login-password"
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="h-10 pr-10 text-sm bg-white border-stone-200 focus-visible:ring-stone-400"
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

          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => setIsForgotPassword(true)}
              className="text-[11px] font-semibold text-stone-800 hover:underline"
            >
              Forgot password?
            </button>
          </div>
        </div>

        <Button
          type="submit"
          disabled={isPasswordEmpty}
          className="w-full h-10 text-xs font-medium rounded-lg border shadow-none transition-colors bg-stone-900 hover:bg-stone-800 text-white disabled:bg-[#E5E5E5] disabled:text-stone-400 disabled:border-stone-200 disabled:cursor-not-allowed disabled:opacity-100"
        >
          Log in
        </Button>
      </form>
    </div>
  );
}
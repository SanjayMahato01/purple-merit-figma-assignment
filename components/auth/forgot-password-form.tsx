"use client";

import React, { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ForgotPasswordFormProps {
  email: string;
  onEditEmail: () => void;
  onBackToLogin: () => void;
}

export function ForgotPasswordForm({
  email,
  onEditEmail,
  onBackToLogin,
}: ForgotPasswordFormProps) {
  const [isSent, setIsSent] = useState(false);

  const handleSendReset = (e: React.FormEvent) => {
    e.preventDefault();
    console.log({ email, action: "send_reset_link" });
    setIsSent(true);
  };

  const handleResend = () => {
    console.log({ email, action: "resend_reset_link" });
  };

  return (
    <div>
      {/* Top Back Button */}
      <div className="mb-3">
        <button
          type="button"
          onClick={isSent ? onBackToLogin : onEditEmail}
          aria-label="Go back"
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

      {!isSent ? (
        /* State 1: Request Reset Link */
        <form onSubmit={handleSendReset} className="space-y-4">
          <div className="space-y-1">
            <h3 className="text-sm font-semibold text-stone-900">
              Reset your password
            </h3>
            <p className="text-[11px] text-stone-500">
              We&apos;ll send a reset link to the email above.
            </p>
          </div>

          <Button
            type="submit"
            className="w-full h-10 text-xs font-medium rounded-lg border shadow-none transition-colors bg-stone-900 hover:bg-stone-800 text-white"
          >
            Send Reset Link
          </Button>
        </form>
      ) : (
        /* State 2: Check Your Inbox */
        <div className="space-y-4">
          <div className="space-y-1">
            <h3 className="text-sm font-semibold text-stone-900">
              Check your inbox
            </h3>
            <p className="text-[11px] text-stone-500">
              We&apos;ve sent a password reset link to {email}.
            </p>
          </div>

          <Button
            type="button"
            onClick={onBackToLogin}
            className="w-full h-10 text-xs font-medium rounded-lg border shadow-none transition-colors bg-stone-900 hover:bg-stone-800 text-white"
          >
            Back to Log In
          </Button>

          <p className="text-[11px] text-stone-500 text-start">
            Didn&apos;t get it?{" "}
            <button
              type="button"
              onClick={handleResend}
              className=" text-stone-800 hover:underline"
            >
              Resend link
            </button>
          </p>
        </div>
      )}
    </div>
  );
}
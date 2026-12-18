"use client";

import React, { useState } from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { EmailAuth } from "./email-auth";
import { MobileAuth } from "./mobile-auth";

interface AuthModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function AuthModal({ open, onOpenChange }: AuthModalProps) {
  const [mode, setMode] = useState<"email" | "mobile">("email");

  const handleSwitchMode = () => {
    setMode((prev) => (prev === "email" ? "mobile" : "email"));
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="sm:max-w-[400px] p-0 overflow-hidden bg-white rounded-2xl border border-stone-200 shadow-xl"
        showCloseButton={false}
      >
        <div className="p-6">
          {mode === "email" ? (
            <EmailAuth onSwitchMode={handleSwitchMode} />
          ) : (
            <MobileAuth onSwitchMode={handleSwitchMode} />
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
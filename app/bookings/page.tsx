"use client";

import React, { useState } from "react";
import {
  SidebarProvider,
  SidebarInset,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/bookings/app-sidebar";
import { BookingsOverview } from "@/components/bookings/bookings-overview";
import { MainBookings } from "@/components/bookings/main-bookings";
import { BookingsAvailability } from "@/components/bookings/bookings-availability";
import { SaveChangesModal } from "@/components/bookings/save-changes-modal";
import { SavedToast } from "@/components/saved-toast";
import { CallNotification } from "@/components/call-notification";

export default function BookingsPage() {
  const [view, setView] = useState<"overview" | "availability">("overview");
  const [cameFromAvailability, setCameFromAvailability] = useState(false);

  const [isDirty, setIsDirty] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [showSavedToast, setShowSavedToast] = useState(false);

  const handleOpenAvailability = () => setView("availability");

  const handleBackAttempt = () => {
    if (isDirty) {
      setShowConfirm(true);
    } else {
      setCameFromAvailability(true);
      setView("overview");
    }
  };

  const handleDiscard = () => {
    setShowConfirm(false);
    setIsDirty(false);
    setCameFromAvailability(true);
    setView("overview");
  };

  const handleSaveAndLeave = () => {
    setShowConfirm(false);
    setIsDirty(false);
    setShowSavedToast(true);
    setCameFromAvailability(true);
    setView("overview");
  };

  const handleStay = () => setShowConfirm(false);

  const handleInPlaceSaved = () => {
    setIsDirty(false);
    setShowSavedToast(true);
  };

  const handleBackToOverview = () => {
    setCameFromAvailability(false);
    setIsDirty(false);
    setView("overview");
  };

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-[#fcfcfd] text-slate-900">
        <AppSidebar
          onOpenAvailability={handleOpenAvailability}
          onBackToOverview={handleBackToOverview}
        />

        <SidebarInset className="flex-1 bg-white">
          <header className="flex h-12 items-center gap-2 border-b px-4 md:hidden">
            <SidebarTrigger />
            <span className="text-sm font-semibold">Bookings</span>
          </header>

          <main className="flex-1 p-6 md:p-8">
            {view === "availability" ? (
              <BookingsAvailability
                onBack={handleBackAttempt}
                onDirtyChange={setIsDirty}
                onSaved={handleInPlaceSaved}
              />
            ) : cameFromAvailability ? (
              <MainBookings onOpenAvailability={handleOpenAvailability} />
            ) : (
              <BookingsOverview onOpenAvailability={handleOpenAvailability} />
            )}
          </main>
        </SidebarInset>
      </div>

      {/* Global, screen-wide call notification */}
      <CallNotification
        onJoin={(item) => {
          // Optional: handle actual join logic (navigate to call room)
          console.log("Joining call with:", item.name);
        }}
      />

      <SaveChangesModal
        open={showConfirm}
        variant="leave"
        onDiscard={handleDiscard}
        onSave={handleSaveAndLeave}
        onStay={handleStay}
      />

      <SavedToast
        show={showSavedToast}
        onHide={() => setShowSavedToast(false)}
        message="Availability saved · Your booked calls stay as they are"
      />
    </SidebarProvider>
  );
}
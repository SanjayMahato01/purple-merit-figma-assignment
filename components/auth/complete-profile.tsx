"use client";

import React, { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AlertTriangle, Plus, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CropPhoto } from "./crop-photo";

interface CompleteProfileProps {
  onComplete?: (data: {
    firstName: string;
    lastName: string;
    username: string;
    photo: string | null;
  }) => void;
}

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const ALLOWED_TYPES = ["image/png", "image/jpeg", "image/jpg"];

export function CompleteProfile({ onComplete }: CompleteProfileProps) {
  const router = useRouter();
  const [step, setStep] = useState<"profile" | "crop">("profile");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [username, setUsername] = useState("");
  const [photo, setPhoto] = useState<string | null>(null);
  const [tempImage, setTempImage] = useState<string | null>(null);
  const [photoError, setPhotoError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Enabled only when the 3 text inputs are filled
  const isTextFilled =
    firstName.trim().length > 0 &&
    lastName.trim().length > 0 &&
    username.trim().length > 0;

  // Check if everything including photo is filled
  const isAllFilled = isTextFilled && Boolean(photo);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!ALLOWED_TYPES.includes(file.type)) {
      setPhotoError("This file is too large. Please use a PNG or JPG under 5MB.");
      e.target.value = "";
      return;
    }

    // Validate file size
    if (file.size > MAX_FILE_SIZE) {
      setPhotoError("This file is too large. Please use a PNG or JPG under 5MB.");
      e.target.value = "";
      return;
    }

    // Clear any previous error
    setPhotoError(null);

    const reader = new FileReader();
    reader.onload = () => {
      setTempImage(reader.result as string);
      setStep("crop");
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!isTextFilled) return;

    // If photo is missing, show the validation error
    if (!photo) {
      setPhotoError("A profile photo is required");
      return;
    }

    console.log({
      firstName,
      lastName,
      username,
      photo,
    });
    onComplete?.({ firstName, lastName, username, photo });

    // Navigate to /preview only after clicking Continue
    router.push("/preview");
  };

  // Show Crop view inline when cropping
  if (step === "crop" && tempImage) {
    return (
      <CropPhoto
        imageSrc={tempImage}
        onCancel={() => {
          setTempImage(null);
          setStep("profile");
        }}
        onSavePhoto={(cropped) => {
          setPhoto(cropped);
          setPhotoError(null);
          setTempImage(null);
          setStep("profile");
        }}
      />
    );
  }

  return (
    <div>
      {/* Header */}
      <div className="flex flex-col items-center text-center space-y-1.5 mb-6">
        <h3 className="text-lg font-semibold text-stone-900">
          Complete your profile
        </h3>
        <p className="text-sm text-stone-500">
          This is how you&apos;ll appear on Creators.app
        </p>
      </div>

      {/* Avatar Upload */}
      <div className="flex flex-col items-center mb-6">
        <input
          ref={fileInputRef}
          type="file"
          accept="image/png,image/jpeg"
          className="hidden"
          onChange={handleFileChange}
        />
        <div className="relative w-20 h-20">
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className={`w-full h-full rounded-full bg-[#D9D9D9] border flex items-center justify-center overflow-hidden hover:bg-stone-200/70 transition-colors ${
              photoError ? "border-red-500" : "border-stone-200"
            }`}
          >
            {photo ? (
              <img
                src={photo}
                alt="Profile"
                className="w-full h-full object-cover"
              />
            ) : (
              <User className="w-9 h-9 text-stone-400" />
            )}
          </button>

          {/* Plus badge positioned outside the avatar edge */}
          <span className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-stone-900 text-white flex items-center justify-center pointer-events-none">
            <Plus className="w-3.5 h-3.5" />
          </span>
        </div>

        {/* Validation message */}
        {photoError && (
          <p className="flex items-center gap-1 text-[11px] text-red-600 mt-2 text-center">
            <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
            {photoError}
          </p>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* First & Last Name side-by-side */}
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <Label
              htmlFor="firstName"
              className="text-xs font-medium text-stone-700"
            >
              First Name
            </Label>
            <Input
              id="firstName"
              placeholder="First name"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              className="h-11 text-sm bg-white border-stone-200 focus-visible:ring-stone-400"
            />
          </div>

          <div className="space-y-1.5">
            <Label
              htmlFor="lastName"
              className="text-xs font-medium text-stone-700"
            >
              Last Name
            </Label>
            <Input
              id="lastName"
              placeholder="Last name"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              className="h-11 text-sm bg-white border-stone-200 focus-visible:ring-stone-400"
            />
          </div>
        </div>

        {/* Username */}
        <div className="space-y-1.5">
          <Label
            htmlFor="username"
            className="text-xs font-medium text-stone-700"
          >
            Username
          </Label>
          <Input
            id="username"
            placeholder="Choose a username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="h-11 text-sm bg-white border-stone-200 focus-visible:ring-stone-400"
          />
          <p className="text-xs text-stone-400 text-center mt-2 mb-1">
            creators.app/{username.trim().toLowerCase() || "username"}
          </p>
        </div>

        <Button
          type="submit"
          disabled={!isTextFilled}
          className={`w-full h-11 text-sm font-medium rounded-lg border shadow-none transition-colors text-white disabled:bg-[#E5E5E5] disabled:text-stone-400 disabled:border-stone-200 disabled:cursor-not-allowed disabled:opacity-100 ${
            isAllFilled
              ? "bg-[#592EFF] hover:bg-[#4A24D6] border-[#592EFF]"
              : "bg-stone-900 hover:bg-stone-800 border-stone-900"
          }`}
        >
          Continue
        </Button>
      </form>
    </div>
  );
}
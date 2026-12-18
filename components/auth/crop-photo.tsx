"use client";

import React, { useState } from "react";
import { AlertTriangle, ImageIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

interface CropPhotoProps {
  imageSrc: string;
  onCancel: () => void;
  onSavePhoto: (croppedImageSrc: string) => void;
  /** Optional prop to simulate/trigger an upload failure from parent */
  uploadFailed?: boolean;
}

export function CropPhoto({
  imageSrc,
  onCancel,
  onSavePhoto,
  uploadFailed = false,
}: CropPhotoProps) {
  const [zoom, setZoom] = useState(50);
  const [isFailed, setIsFailed] = useState(uploadFailed);
  const [isUploading, setIsUploading] = useState(false);

  // Keep internal state in sync if parent toggles uploadFailed
  React.useEffect(() => {
    if (uploadFailed) setIsFailed(true);
  }, [uploadFailed]);

  const handleSave = () => {
    setIsUploading(true);
    try {
      onSavePhoto(imageSrc);
      setIsFailed(false);
    } catch {
      setIsFailed(true);
    } finally {
      setIsUploading(false);
    }
  };

  const handleTryAgain = () => {
    setIsFailed(false);
    // Parent can re-trigger crop/upload; if it fails again, uploadFailed will re-show this UI
  };

  // Failed state UI
  if (isFailed) {
    return (
      <div className="flex flex-col">
        {/* Header */}
        <div className="text-center space-y-1 mb-4">
          <h3 className="text-base font-semibold text-stone-900">
            Upload failed
          </h3>
          <p className="text-xs text-stone-500">
            Check your connection and try again.
          </p>
        </div>

        {/* Failed Preview Area */}
        <div className="w-full aspect-square rounded-xl bg-[#F1EFEA] border border-stone-200 mb-5 flex flex-col items-center justify-center gap-3">
          <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm">
            <AlertTriangle className="w-5 h-5 text-stone-500" />
          </div>
          <p className="text-xs font-medium text-stone-700">Upload failed</p>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 h-10 text-xs font-medium text-stone-700 hover:text-stone-900 rounded-lg border border-stone-200 bg-white px-3"
          >
            Cancel
          </button>

          <Button
            type="button"
            onClick={handleTryAgain}
            className="flex-1 h-10 px-5 text-xs font-medium bg-stone-900 hover:bg-stone-800 text-white rounded-lg shadow-none"
          >
            Try Again
          </Button>
        </div>
      </div>
    );
  }

  // Normal crop state UI
  return (
    <div className="flex flex-col">
      {/* Header */}
      <div className="text-center space-y-1 mb-3">
        <h3 className="text-base font-semibold text-stone-900">
          Crop your photo
        </h3>
        <p className="text-xs text-stone-500">
          For best results, use a 512 x 512 image or larger (max 800 KB)
        </p>
      </div>

      {/* Image Preview / Crop Area */}
      <div className="relative w-full aspect-square rounded-xl overflow-hidden bg-stone-900 mb-4 flex items-center justify-center">
        <img
          src={imageSrc}
          alt="Crop preview"
          className="w-full h-full object-cover transition-transform duration-150"
          style={{ transform: `scale(${0.8 + (zoom / 100) * 0.6})` }}
        />
        {/* Circular Crop Mask Overlay */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-4/5 h-4/5 rounded-full border-2 border-white shadow-[0_0_0_9999px_rgba(0,0,0,0.45)]" />
        </div>
      </div>

      {/* Zoom Slider */}
  {/* Zoom Slider */}
<div className="flex items-center gap-3 mb-5 px-1">
  <ImageIcon className="w-5 h-5 text-stone-800 shrink-0" strokeWidth={2} />

  <div className="relative flex-1 flex items-center">
    <input
      type="range"
      min={0}
      max={100}
      value={zoom}
      onChange={(e) => setZoom(Number(e.target.value))}
      className="zoom-slider w-full cursor-pointer appearance-none bg-transparent"
    />
  </div>

  <ImageIcon className="w-5 h-5 text-stone-800 shrink-0" strokeWidth={2} />
</div>

      {/* Actions */}
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onCancel}
          className="flex-1 h-10 text-xs font-medium text-stone-700 hover:text-stone-900 rounded-lg border border-stone-200 bg-white px-3"
        >
          Cancel
        </button>

        <Button
          type="button"
          onClick={handleSave}
          disabled={isUploading}
          className="flex-1 h-10 px-5 text-xs font-medium bg-stone-900 hover:bg-stone-800 text-white rounded-lg shadow-none"
        >
          {isUploading ? "Saving..." : "Save Photo"}
        </Button>
      </div>
    </div>
  );
}
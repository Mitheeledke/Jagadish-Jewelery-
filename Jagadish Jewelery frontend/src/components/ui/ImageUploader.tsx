import React, { useState } from "react";
import { Upload, X, Star, Image as ImageIcon } from "lucide-react";
import { Button } from "./Button";

interface ImageUploaderProps {
  images: Array<string | File>;
  primaryIndex: number;
  onChange: (images: Array<string | File>, primaryIndex: number) => void;
  maxImages?: number;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({
  images,
  primaryIndex,
  onChange,
  maxImages = 6,
}) => {
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const selectedFiles = (Array.from(files) as File[]).filter((file) => file.type.startsWith("image/"));
    if (selectedFiles.length === 0) return;

    const newImages = [...images, ...selectedFiles].slice(0, maxImages);
    onChange(newImages, primaryIndex);
    e.target.value = "";
  };

  const handleRemove = (index: number) => {
    const newImages = images.filter((_, i) => i !== index);
    let newPrimary = primaryIndex;
    if (primaryIndex === index) {
      newPrimary = 0;
    } else if (primaryIndex > index) {
      newPrimary = primaryIndex - 1;
    }
    onChange(newImages, newPrimary);
  };

  const handleSetPrimary = (index: number) => {
    onChange(images, index);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <label className="text-xs font-semibold tracking-wider uppercase text-gray-700">
          Product Gallery ({images.length}/{maxImages})
        </label>
        <span className="text-[11px] text-[#997508] font-medium">Star indicates cover image</span>
      </div>

      {/* Upload Box / Drag area */}
      <div className="border-2 border-dashed border-gray-300 hover:border-[#D4AF37] p-6 text-center bg-[#FAF9F6] transition-colors rounded-none">
        <div className="flex flex-col items-center gap-2">
          <Upload className="w-8 h-8 text-[#D4AF37]" />
          <p className="text-xs text-gray-600 font-medium">Drag & drop product images, or browse from computer</p>
          <input
            type="file"
            accept="image/*"
            multiple
            onChange={handleFileUpload}
            className="hidden"
            id="image-file-input"
          />
          <label htmlFor="image-file-input" className="cursor-pointer">
            <span className="inline-block bg-[#1E1E1E] text-white text-xs px-4 py-2 hover:bg-[#D4AF37] transition-colors tracking-wider uppercase">
              Upload Local Images
            </span>
          </label>
        </div>

        <div className="mt-4 pt-4 border-t border-gray-200 text-center">
          <p className="text-[11px] text-gray-500">Select one or more real image files from your device.</p>
        </div>
      </div>

      {/* Thumbnails */}
      {images.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {images.map((img, idx) => {
            const isPrimary = idx === primaryIndex;
            return (
              <div
                key={idx}
                className={`relative group border transition-all bg-black/5 overflow-hidden h-20 w-20 shrink-0 rounded-sm ${
                  isPrimary ? "border-[#D4AF37] ring-1 ring-[#D4AF37]/30" : "border-gray-200"
                }`}
              >
                <img
                  src={typeof img === "string" ? img : URL.createObjectURL(img)}
                  alt={`Product ${idx + 1}`}
                  className="w-full h-full object-cover"
                />

                {/* Primary Badge */}
                {isPrimary && (
                  <span className="absolute top-1 left-1 bg-[#D4AF37] text-white text-[8px] font-bold px-1.5 py-0.5 uppercase tracking-wider shadow">
                    Cover
                  </span>
                )}

                {/* Action Controls Overlay */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-1">
                  {!isPrimary && (
                    <button
                      type="button"
                      onClick={() => handleSetPrimary(idx)}
                      className="p-1 bg-[#D4AF37] text-white hover:bg-white hover:text-[#D4AF37] transition-colors"
                      title="Set as Primary Cover Image"
                    >
                      <Star className="w-4 h-4 fill-current" />
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => handleRemove(idx)}
                    className="p-1 bg-red-600 text-white hover:bg-red-700 transition-colors"
                    title="Remove image"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

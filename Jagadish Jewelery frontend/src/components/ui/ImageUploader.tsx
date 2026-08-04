import React, { useState } from "react";
import { Upload, X, Star, Image as ImageIcon } from "lucide-react";
import { Button } from "./Button";

interface ImageUploaderProps {
  images: string[];
  primaryIndex: number;
  onChange: (images: string[], primaryIndex: number) => void;
  maxImages?: number;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({
  images,
  primaryIndex,
  onChange,
  maxImages = 6,
}) => {
  const [urlInput, setUrlInput] = useState("");

  const handleAddUrl = () => {
    if (!urlInput.trim()) return;
    if (images.length >= maxImages) return;
    const newImages = [...images, urlInput.trim()];
    onChange(newImages, primaryIndex);
    setUrlInput("");
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    Array.from(files).forEach((file) => {
      if (images.length >= maxImages) return;
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          const newImages = [...images, event.target.result as string];
          onChange(newImages, primaryIndex);
        }
      };
      reader.readAsDataURL(file as Blob);
    });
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

        <div className="mt-4 pt-4 border-t border-gray-200 flex gap-2 max-w-lg mx-auto">
          <input
            type="url"
            placeholder="Or paste high-res image URL (e.g. https://images.unsplash.com/...)"
            value={urlInput}
            onChange={(e) => setUrlInput(e.target.value)}
            className="flex-1 bg-white border border-gray-300 text-xs px-3 py-2 focus:outline-none focus:border-[#D4AF37]"
          />
          <Button type="button" variant="gold" size="sm" onClick={handleAddUrl}>
            Add URL
          </Button>
        </div>
      </div>

      {/* Thumbnails Grid */}
      {images.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {images.map((img, idx) => {
            const isPrimary = idx === primaryIndex;
            return (
              <div
                key={idx}
                className={`relative group border-2 transition-all bg-black/5 overflow-hidden aspect-square ${
                  isPrimary ? "border-[#D4AF37] ring-2 ring-[#D4AF37]/30" : "border-gray-200"
                }`}
              >
                <img src={img} alt={`Product ${idx + 1}`} className="w-full h-full object-cover" />

                {/* Primary Badge */}
                {isPrimary && (
                  <span className="absolute top-2 left-2 bg-[#D4AF37] text-white text-[10px] font-bold px-2 py-0.5 uppercase tracking-wider shadow">
                    Primary Cover
                  </span>
                )}

                {/* Action Controls Overlay */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                  {!isPrimary && (
                    <button
                      type="button"
                      onClick={() => handleSetPrimary(idx)}
                      className="p-1.5 bg-[#D4AF37] text-white hover:bg-white hover:text-[#D4AF37] transition-colors"
                      title="Set as Primary Cover Image"
                    >
                      <Star className="w-4 h-4 fill-current" />
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => handleRemove(idx)}
                    className="p-1.5 bg-red-600 text-white hover:bg-red-700 transition-colors"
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

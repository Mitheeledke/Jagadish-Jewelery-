import React, { useState } from "react";
import { Camera, Upload, Sparkles, AlertCircle } from "lucide-react";
import { Modal } from "../ui/Modal";
import { Button } from "../ui/Button";
import { api } from "../../lib/axios";

interface VisualSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const VisualSearchModal: React.FC<VisualSearchModalProps> = ({ isOpen, onClose }) => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setError(null);
    setAnalysis(null);

    const reader = new FileReader();
    reader.onload = (event) => {
      setSelectedImage(event.target?.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleAnalyze = async () => {
    if (!selectedImage) return;

    setIsLoading(true);
    setError(null);

    try {
      const res = await api.post("/ai/analyze-image", {
        imageBase64: selectedImage,
      });

      setAnalysis(res.data.analysis);
    } catch (err: any) {
      setError(err?.response?.data?.details || "Failed to analyze image. Please ensure your Gemini API key is configured.");
    } finally {
      setIsLoading(false);
    }
  };

  const sampleImages = [
    { label: "Temple Necklace", url: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=600&q=80" },
    { label: "Solitaire Ring", url: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=600&q=80" },
    { label: "Gold Bangle", url: "https://images.unsplash.com/photo-1611591475193-4330590c29bc?auto=format&fit=crop&w=600&q=80" }
  ];

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Visual Jewellery Finder & Appraisal AI"
      subtitle="Upload or capture any photo of jewellery to analyze purity, gemstone cut, and design style"
      maxWidth="2xl"
    >
      <div className="space-y-6">
        {/* Upload Drop Zone */}
        <div className="border-2 border-dashed border-gray-300 hover:border-[#D4AF37] p-6 bg-[#FAF9F6] text-center transition-colors">
          {selectedImage ? (
            <div className="flex flex-col items-center gap-4">
              <div className="relative max-h-64 overflow-hidden border-2 border-[#D4AF37]">
                <img src={selectedImage} alt="Uploaded Jewellery" className="max-h-64 object-contain" />
              </div>
              <div className="flex gap-3">
                <Button variant="gold" onClick={handleAnalyze} isLoading={isLoading} leftIcon={<Sparkles className="w-4 h-4" />}>
                  Analyze with Gemini AI
                </Button>
                <Button variant="outline" onClick={() => { setSelectedImage(null); setAnalysis(null); }}>
                  Choose Another Photo
                </Button>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-[#F9F5E8] flex items-center justify-center text-[#D4AF37]">
                <Camera className="w-6 h-6" />
              </div>
              <p className="text-xs font-medium text-gray-700">Upload a photo of any necklace, ring, bangle, or gemstone</p>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageSelect}
                className="hidden"
                id="visual-search-file"
              />
              <label htmlFor="visual-search-file" className="cursor-pointer">
                <span className="inline-block bg-[#1E1E1E] text-white text-xs px-5 py-2.5 uppercase tracking-wider hover:bg-[#D4AF37] transition-colors">
                  Upload Jewellery Photo
                </span>
              </label>

              <div className="mt-4 pt-4 border-t border-gray-200 w-full">
                <p className="text-[11px] text-gray-500 mb-2">Or try a sample photo:</p>
                <div className="flex justify-center gap-3">
                  {sampleImages.map((sample, idx) => (
                    <button
                      key={idx}
                      onClick={() => { setSelectedImage(sample.url); setAnalysis(null); }}
                      className="text-[10px] bg-white border border-gray-200 p-1 hover:border-[#D4AF37] transition-all text-gray-700"
                    >
                      <img src={sample.url} alt={sample.label} className="w-12 h-12 object-cover mb-1 mx-auto" />
                      <span>{sample.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Error State */}
        {error && (
          <div className="p-4 bg-red-50 border border-red-200 text-xs text-red-700 flex items-start gap-2">
            <AlertCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold">Gemology Analysis Notice</p>
              <p className="mt-0.5">{error}</p>
            </div>
          </div>
        )}

        {/* Gemini Vision Output */}
        {analysis && (
          <div className="bg-white border-2 border-[#D4AF37]/50 p-6 space-y-3">
            <div className="flex items-center gap-2 border-b border-[#D4AF37]/30 pb-3">
              <Sparkles className="w-5 h-5 text-[#D4AF37]" />
              <h4 className="font-serif font-bold text-lg text-[#1E1E1E]">Gemological Design Analysis</h4>
            </div>
            <div className="text-xs leading-relaxed text-gray-800 whitespace-pre-line font-sans custom-scrollbar max-h-80 overflow-y-auto">
              {analysis}
            </div>
            <div className="pt-3 border-t border-gray-100 flex justify-between items-center text-[11px] text-gray-500">
              <span>Verified by Jagadish Jewellers Gemini AI Appraiser</span>
              <a href="https://wa.me/919820012345?text=I%20would%20like%20a%20custom%20order%20based%20on%20my%20uploaded%20jewellery%20photo" target="_blank" rel="noreferrer" className="text-[#997508] font-bold hover:underline">
                Inquire Showroom Custom Order →
              </a>
            </div>
          </div>
        )}
      </div>
    </Modal>
  );
};

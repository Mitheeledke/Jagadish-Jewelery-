import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import {
  ShieldCheck,
  Award,
  Phone,
  MessageCircle,
  Printer,
  Sparkles,
  ChevronRight,
  Gem,
  Info,
  Check,
} from "lucide-react";
import { Button } from "../../components/ui/Button";
import { Card } from "../../components/ui/Card";
import { Breadcrumb } from "../../components/ui/Breadcrumb";
import { LoadingSpinner } from "../../components/ui/LoadingSpinner";
import { api } from "../../lib/axios";
import { Product, PricingConfig } from "../../types";
import { formatINR, calculateJewelleryPriceEstimate } from "../../lib/utils";

export const ProductDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  // Fetch Product Details
  const { data: product, isLoading: isProductLoading, error } = useQuery<Product>({
    queryKey: ["product", id],
    queryFn: async () => {
      const res = await api.get(`/products/${id}`);
      return res.data;
    },
    enabled: !!id,
  });

  // Fetch Pricing Rates
  const { data: pricing } = useQuery<PricingConfig>({
    queryKey: ["pricing"],
    queryFn: async () => {
      const res = await api.get("/pricing");
      return res.data;
    },
  });

  if (isProductLoading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <LoadingSpinner label="Inspecting Royal Jewellery Masterpiece..." size="lg" />
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="max-w-4xl mx-auto py-16 px-4 text-center space-y-4">
        <Gem className="w-12 h-12 text-[#D4AF37] mx-auto" />
        <h2 className="font-serif font-bold text-2xl text-[#1E1E1E]">Masterpiece Specification Unavailable</h2>
        <p className="text-xs text-gray-500">The requested jewellery code could not be found in our catalogue.</p>
        <Link to="/products">
          <Button variant="gold">Return to Catalogue</Button>
        </Link>
      </div>
    );
  }

  const estimate = calculateJewelleryPriceEstimate(
    product.netWeight,
    product.purity,
    pricing?.rates || [],
    product.makingChargeType || product.makingChargesType || "PERCENTAGE",
    product.makingChargeValue,
    pricing?.gstPercent || 3
  );

  const images = (product.imageUrls && product.imageUrls.length > 0)
    ? product.imageUrls
    : (product.images && product.images.length > 0 ? product.images : [
        "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1200&q=80"
      ]);

  const whatsappMessage = encodeURIComponent(
    `Namaste Jagadish Jewellers, I am interested in inquiring about "${product.title}" (Code: ${product.code}). Estimated Price: ${formatINR(estimate.estimatedTotal)}. Please inform me about showroom availability.`
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-12">
      {/* Breadcrumb */}
      <Breadcrumb
        items={[
          { label: "Catalogue", href: "/products" },
          { label: product.categoryName, href: `/products?category=${product.categoryId}` },
          { label: product.title },
        ]}
      />

      {/* Main Details Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        {/* Left: Image Showcase & Gallery Thumbnails */}
        <div className="space-y-4">
          <div className="relative bg-[#FAF9F6] border-2 border-gray-200 overflow-hidden aspect-square">
            <img
              src={images[selectedImageIndex] || images[0]}
              alt={product.title}
              className="w-full h-full object-cover transition-all duration-300"
            />
            <span className="absolute top-4 left-4 bg-[#1E1E1E] text-white text-xs font-bold px-3 py-1 uppercase tracking-wider border border-[#D4AF37]">
              {product.purity} BIS Hallmarked
            </span>
            {product.isFeatured && (
              <span className="absolute top-4 right-4 bg-[#D4AF37] text-white text-xs font-bold px-3 py-1 uppercase tracking-wider shadow">
                Featured Crown Jewel
              </span>
            )}
          </div>

          {/* Thumbnails */}
          {images.length > 1 && (
            <div className="flex gap-3 overflow-x-auto pb-2 custom-scrollbar">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImageIndex(idx)}
                  className={`w-20 h-20 border-2 overflow-hidden shrink-0 transition-all ${
                    selectedImageIndex === idx ? "border-[#D4AF37] ring-2 ring-[#D4AF37]/30" : "border-gray-200 opacity-70"
                  }`}
                >
                  <img src={img} alt={`View ${idx + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Technical Specs & Price Calculator */}
        <div className="space-y-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase text-[#997508] tracking-widest mb-1">
              <span>{product.categoryName}</span>
              <span>•</span>
              <span className="font-mono">{product.code}</span>
            </div>
            <h1 className="font-serif font-bold text-3xl sm:text-4xl text-[#1E1E1E] leading-tight">
              {product.title}
            </h1>
            <p className="text-sm text-gray-500 mt-2">{product.subtitle}</p>
          </div>

          {/* Price Estimate Card */}
          <div className="bg-[#FAF9F6] border-2 border-[#D4AF37] p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-[#D4AF37]/30 pb-3">
              <div>
                <span className="text-xs text-gray-500 uppercase font-bold tracking-wider block">Estimated Catalogue Price</span>
                <span className="font-mono font-bold text-3xl text-[#1E1E1E]">
                  {formatINR(estimate.estimatedTotal)}
                </span>
              </div>
              <span className="text-[11px] text-[#997508] bg-[#F9F5E8] px-2.5 py-1 font-semibold uppercase">
                Includes 3% GST
              </span>
            </div>

            {/* Price Breakdown Formula */}
            <div className="space-y-2 text-xs text-gray-700 font-mono">
              <div className="flex justify-between">
                <span>Gold Rate ({product.purity}):</span>
                <span>₹{estimate.goldRatePerGram.toLocaleString()} / gram</span>
              </div>
              <div className="flex justify-between">
                <span>Base Metal Cost ({product.netWeight}g):</span>
                <span>{formatINR(estimate.baseGoldCost)}</span>
              </div>
              <div className="flex justify-between">
                <span>Making Charges ({product.makingChargesType === "percentage" ? `${product.makingChargeValue}%` : `₹${product.makingChargeValue}/g`}):</span>
                <span>{formatINR(estimate.makingChargesAmount)}</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-gray-200 font-bold text-[#1E1E1E]">
                <span>Estimated Price Total:</span>
                <span>{formatINR(estimate.estimatedTotal)}</span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 pt-2">
            <a
              href={`https://wa.me/919820012345?text=${whatsappMessage}`}
              target="_blank"
              rel="noreferrer"
              className="flex-1"
            >
              <Button
                variant="gold"
                size="lg"
                className="w-full bg-emerald-700 hover:bg-emerald-800 border-emerald-700 text-white"
                leftIcon={<MessageCircle className="w-4 h-4" />}
              >
                Inquire via WhatsApp
              </Button>
            </a>
            <Button
              variant="dark"
              size="lg"
              onClick={() => window.print()}
              leftIcon={<Printer className="w-4 h-4" />}
            >
              Print Spec Sheet
            </Button>
          </div>

          {/* Detailed Technical Specifications Table */}
          <div className="border border-gray-200">
            <div className="bg-[#1E1E1E] text-white px-4 py-2.5 text-xs font-serif font-bold uppercase tracking-wider">
              Jewellery Technical Specifications
            </div>
            <div className="divide-y divide-gray-100 text-xs font-sans">
              <div className="grid grid-cols-2 p-3 bg-white">
                <span className="text-gray-500">Design Code</span>
                <span className="font-semibold text-[#1E1E1E] font-mono">{product.code}</span>
              </div>
              <div className="grid grid-cols-2 p-3 bg-[#FAF9F6]">
                <span className="text-gray-500">Metal & Finish</span>
                <span className="font-semibold text-[#1E1E1E]">{product.metal}</span>
              </div>
              <div className="grid grid-cols-2 p-3 bg-white">
                <span className="text-gray-500">Purity Standard</span>
                <span className="font-semibold text-[#1E1E1E]">{product.purity} (BIS Hallmarked)</span>
              </div>
              <div className="grid grid-cols-2 p-3 bg-[#FAF9F6]">
                <span className="text-gray-500">Gross Weight</span>
                <span className="font-semibold text-[#1E1E1E] font-mono">{product.grossWeight} grams</span>
              </div>
              <div className="grid grid-cols-2 p-3 bg-white">
                <span className="text-gray-500">Net Gold Weight</span>
                <span className="font-semibold text-[#1E1E1E] font-mono">{product.netWeight} grams</span>
              </div>
              <div className="grid grid-cols-2 p-3 bg-[#FAF9F6]">
                <span className="text-gray-500">Gemstone Details</span>
                <span className="font-semibold text-[#1E1E1E]">{product.gemstoneDetails || "N/A"}</span>
              </div>
            </div>
          </div>

          {/* Description & Story */}
          <div className="space-y-2 pt-2">
            <h4 className="font-serif font-bold text-[#1E1E1E] text-base">Description & Craft Notes</h4>
            <p className="text-xs text-gray-600 leading-relaxed">{product.description}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { Purity, MakingChargeType, PricingRate } from "../types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatINR(amount: number): string {
  if (isNaN(amount) || amount === undefined || amount === null) return "₹0";
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatWeight(grams: number): string {
  if (isNaN(grams) || grams === undefined || grams === null) return "0.00g";
  return `${grams.toFixed(2)}g`;
}

export interface PriceBreakdown {
  goldRatePerGram: number;
  baseGoldCost: number;
  makingChargesAmount: number;
  subtotal: number;
  gstAmount: number;
  estimatedTotal: number;
}

/**
 * Normalizes purity values between API Enums (K24, K22, K18, K14, SILVER_999, SILVER_925)
 * and UI display strings (24K, 22K, 18K, 14K, 999 Fine, 925 Silver).
 */
export function normalizePurityCode(purity: string): string {
  if (!purity) return "K22";
  const p = purity.toString().toUpperCase().trim();
  if (p === "24K" || p === "K24") return "K24";
  if (p === "22K" || p === "K22") return "K22";
  if (p === "18K" || p === "K18") return "K18";
  if (p === "14K" || p === "K14") return "K14";
  if (p === "SILVER_999" || p === "999 FINE" || p === "999FINE" || p === "SILVER") return "SILVER_999";
  if (p === "SILVER_925" || p === "925 SILVER" || p === "925SILVER") return "SILVER_925";
  return p;
}

export function formatPurityDisplay(purity: string): string {
  const code = normalizePurityCode(purity);
  switch (code) {
    case "K24": return "24K Gold";
    case "K22": return "22K Gold";
    case "K18": return "18K Gold";
    case "K14": return "14K Gold";
    case "SILVER_999": return "999 Fine Silver";
    case "SILVER_925": return "925 Sterling Silver";
    default: return purity || "22K Gold";
  }
}

export function calculateJewelleryPriceEstimate(
  netWeightGrams: number,
  purity: Purity,
  rates: PricingRate[] = [],
  makingType: MakingChargeType = "PERCENTAGE",
  makingValue: number = 12,
  gstPercent: number = 3
): PriceBreakdown {
  const normPurity = normalizePurityCode(purity);

  // Find rate by matching normalized purity code or exact string
  const matchingRate = rates.find(
    (r) => normalizePurityCode(r.purity) === normPurity || r.purity === purity
  );

  let ratePerGram = matchingRate ? matchingRate.ratePerGram : 6830;
  if (!ratePerGram || ratePerGram <= 0) {
    if (normPurity === "K24") ratePerGram = 7450;
    else if (normPurity === "K22") ratePerGram = 6830;
    else if (normPurity === "K18") ratePerGram = 5590;
    else if (normPurity === "K14") ratePerGram = 4350;
    else if (normPurity === "SILVER_999") ratePerGram = 92;
    else if (normPurity === "SILVER_925") ratePerGram = 88;
    else ratePerGram = 6830;
  }

  const baseGoldCost = netWeightGrams * ratePerGram;

  let makingChargesAmount = 0;
  const isPercentage = makingType === "PERCENTAGE" || makingType === "percentage";
  if (isPercentage) {
    makingChargesAmount = baseGoldCost * (makingValue / 100);
  } else {
    makingChargesAmount = netWeightGrams * makingValue;
  }

  const subtotal = baseGoldCost + makingChargesAmount;
  const gstAmount = subtotal * (gstPercent / 100);
  const estimatedTotal = Math.round(subtotal + gstAmount);

  return {
    goldRatePerGram: ratePerGram,
    baseGoldCost,
    makingChargesAmount,
    subtotal,
    gstAmount,
    estimatedTotal,
  };
}

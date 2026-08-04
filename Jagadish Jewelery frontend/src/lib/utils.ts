import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { GoldPurity, MakingChargeType, PricingRate } from "../types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatINR(amount: number): string {
  if (isNaN(amount)) return "₹0";
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatWeight(grams: number): string {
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

export function calculateJewelleryPriceEstimate(
  netWeightGrams: number,
  purity: GoldPurity,
  rates: PricingRate[],
  makingType: MakingChargeType,
  makingValue: number,
  gstPercent: number = 3
): PriceBreakdown {
  const matchingRate = rates.find((r) => r.purity === purity);
  const ratePerGram = matchingRate ? matchingRate.ratePerGram : 6830;

  const baseGoldCost = netWeightGrams * ratePerGram;

  let makingChargesAmount = 0;
  if (makingType === "percentage") {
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

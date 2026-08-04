import React from "react";
import { Sparkles, Phone, Clock, ShieldCheck } from "lucide-react";
import { PricingRate } from "../../types";

interface GoldRateTickerProps {
  rates: PricingRate[];
  lastUpdated?: string;
}

export const GoldRateTicker: React.FC<GoldRateTickerProps> = ({ rates, lastUpdated }) => {
  const gold24k = rates.find((r) => r.purity === "24K")?.ratePerGram || 7450;
  const gold22k = rates.find((r) => r.purity === "22K")?.ratePerGram || 6830;
  const gold18k = rates.find((r) => r.purity === "18K")?.ratePerGram || 5590;
  const silver = rates.find((r) => r.purity === "999 Fine")?.ratePerGram || 92;

  return (
    <div className="bg-[#1E1E1E] text-white text-[11px] py-2 border-b border-[#D4AF37]/30 tracking-wider">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-wrap items-center justify-between gap-3">
        {/* Live Rates */}
        <div className="flex items-center gap-4 flex-wrap">
          <div className="flex items-center gap-1.5 text-[#D4AF37] font-semibold uppercase">
            <Sparkles className="w-3.5 h-3.5 animate-pulse" />
            <span>Today's Bullion Rates (10g):</span>
          </div>
          <div className="flex items-center gap-3 text-gray-300 font-mono">
            <span>
              24K: <strong className="text-white">₹{(gold24k * 10).toLocaleString()}</strong>
            </span>
            <span className="text-gray-600">|</span>
            <span>
              22K: <strong className="text-white">₹{(gold22k * 10).toLocaleString()}</strong>
            </span>
            <span className="text-gray-600">|</span>
            <span>
              18K: <strong className="text-white">₹{(gold18k * 10).toLocaleString()}</strong>
            </span>
            <span className="text-gray-600">|</span>
            <span>
              Silver (100g): <strong className="text-white">₹{(silver * 100).toLocaleString()}</strong>
            </span>
          </div>
        </div>

        {/* Guarantees & Concierge Helpline */}
        <div className="hidden md:flex items-center gap-6 text-gray-300">
          <div className="flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>100% BIS Hallmarked 916 Gold</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5 text-gray-400" />
            <span>Daily Rate Sync</span>
          </div>
          <a
            href="tel:+912228479000"
            className="flex items-center gap-1 hover:text-[#D4AF37] transition-colors text-white font-medium"
          >
            <Phone className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Concierge: +91 22 2847 9000</span>
          </a>
        </div>
      </div>
    </div>
  );
};

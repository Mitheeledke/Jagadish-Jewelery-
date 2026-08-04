import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import { Sparkles } from "lucide-react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { GoldRateTicker } from "../common/GoldRateTicker";
import { AiJewelleryConciergeModal } from "../common/AiJewelleryConciergeModal";
import { VisualSearchModal } from "../common/VisualSearchModal";
import { useQuery } from "@tanstack/react-query";
import { api } from "../../lib/axios";
import { PricingConfig } from "../../types";

export const PublicLayout: React.FC = () => {
  const [conciergeOpen, setConciergeOpen] = useState(false);
  const [visualSearchOpen, setVisualSearchOpen] = useState(false);

  // Fetch live pricing for header ticker
  const { data: pricing } = useQuery<PricingConfig>({
    queryKey: ["pricing"],
    queryFn: async () => {
      const res = await api.get("/pricing");
      return res.data;
    },
    staleTime: 60000,
  });

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1E1E1E]">
      {/* Top Gold Rates Ticker */}
      <GoldRateTicker rates={pricing?.rates || []} lastUpdated={pricing?.lastUpdated} />

      {/* Main Header Nav */}
      <Navbar
        onOpenConcierge={() => setConciergeOpen(true)}
        onOpenVisualSearch={() => setVisualSearchOpen(true)}
      />

      {/* Page Content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating AI Concierge FAB */}
      <button
        onClick={() => setConciergeOpen(true)}
        className="fixed bottom-8 right-8 z-40 bg-[#1E1E1E] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-white p-3.5 rounded-full shadow-2xl border-2 border-[#D4AF37] transition-all transform hover:scale-110 flex items-center gap-2 group"
        title="Consult Royal AI Jewellery Stylist"
      >
        <Sparkles className="w-5 h-5 animate-pulse" />
        <span className="text-xs font-semibold uppercase tracking-wider hidden sm:inline pr-1">
          AI Concierge
        </span>
      </button>

      {/* Modals */}
      <AiJewelleryConciergeModal isOpen={conciergeOpen} onClose={() => setConciergeOpen(false)} />
      <VisualSearchModal isOpen={visualSearchOpen} onClose={() => setVisualSearchOpen(false)} />
    </div>
  );
};

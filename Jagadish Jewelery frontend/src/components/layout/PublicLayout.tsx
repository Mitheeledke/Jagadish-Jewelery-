import React from "react";
import { Outlet } from "react-router-dom";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { GoldRateTicker } from "../common/GoldRateTicker";
import { useQuery } from "@tanstack/react-query";
import { api } from "../../lib/axios";
import { PricingConfig } from "../../types";

export const PublicLayout: React.FC = () => {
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
      <Navbar />

      {/* Page Content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Footer */}
      <Footer />

    </div>
  );
};

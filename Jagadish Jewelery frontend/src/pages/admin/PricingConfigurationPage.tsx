import React from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Flame, RefreshCw, Save, CheckCircle, ShieldAlert } from "lucide-react";
import { Button } from "../../components/ui/Button";
import { Input } from "../../components/ui/Input";
import { Alert } from "../../components/ui/Alert";
import { LoadingSpinner } from "../../components/ui/LoadingSpinner";
import { api } from "../../lib/axios";
import { PricingConfig } from "../../types";
import { useToast } from "../../context/ToastContext";

const pricingSchema = z.object({
  rate24k: z.number().min(1000, "24K rate is required"),
  rate22k: z.number().min(1000, "22K rate is required"),
  rate18k: z.number().min(1000, "18K rate is required"),
  rateSilver: z.number().min(10, "Silver rate is required"),
  defaultMakingChargePercent: z.number().min(0),
  gstPercent: z.number().min(0),
});

type PricingFormData = z.infer<typeof pricingSchema>;

export const PricingConfigurationPage: React.FC = () => {
  const queryClient = useQueryClient();
  const toast = useToast();

  const { data: pricing, isLoading } = useQuery<PricingConfig>({
    queryKey: ["pricing"],
    queryFn: async () => {
      const res = await api.get("/pricing");
      return res.data;
    },
  });

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm<PricingFormData>({
    resolver: zodResolver(pricingSchema),
    values: pricing
      ? {
          rate24k: pricing.rates.find((r) => r.purity === "24K")?.ratePerGram || 7450,
          rate22k: pricing.rates.find((r) => r.purity === "22K")?.ratePerGram || 6830,
          rate18k: pricing.rates.find((r) => r.purity === "18K")?.ratePerGram || 5590,
          rateSilver: pricing.rates.find((r) => r.purity === "999 Fine")?.ratePerGram || 92,
          defaultMakingChargePercent: pricing.defaultMakingChargePercent || 12,
          gstPercent: pricing.gstPercent || 3,
        }
      : undefined,
  });

  const updateMutation = useMutation({
    mutationFn: async (data: PricingFormData) => {
      const payload = {
        rates: [
          { id: "pr-24k", metalType: "Gold", purity: "24K", ratePerGram: data.rate24k, currency: "INR", lastUpdated: new Date().toISOString(), updatedBy: "Staff Admin" },
          { id: "pr-22k", metalType: "Gold", purity: "22K", ratePerGram: data.rate22k, currency: "INR", lastUpdated: new Date().toISOString(), updatedBy: "Staff Admin" },
          { id: "pr-18k", metalType: "Gold", purity: "18K", ratePerGram: data.rate18k, currency: "INR", lastUpdated: new Date().toISOString(), updatedBy: "Staff Admin" },
          { id: "pr-silver", metalType: "Silver", purity: "999 Fine", ratePerGram: data.rateSilver, currency: "INR", lastUpdated: new Date().toISOString(), updatedBy: "Staff Admin" },
        ],
        defaultMakingChargePercent: data.defaultMakingChargePercent,
        gstPercent: data.gstPercent,
      };

      const res = await api.put("/pricing", payload);
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["pricing"] });
      queryClient.invalidateQueries({ queryKey: ["products"] });
      toast.success("Bullion Rates Synchronized", "All catalogue price estimates updated instantly.");
    },
  });

  const onSubmit = (data: PricingFormData) => {
    updateMutation.mutate(data);
  };

  if (isLoading) {
    return <LoadingSpinner label="Loading daily pricing configuration..." />;
  }

  const formValues = watch();

  return (
    <div className="max-w-4xl space-y-8">
      {/* Header */}
      <div>
        <span className="text-xs font-semibold text-[#997508] uppercase tracking-widest block">
          Bullion Rate Benchmark
        </span>
        <h1 className="font-serif font-bold text-3xl text-[#1E1E1E]">Daily Gold & Silver Pricing Configuration</h1>
        <p className="text-xs text-gray-500 mt-1">
          Updating rates automatically recalculates all estimated jewellery values across the public website.
        </p>
      </div>

      <Alert type="gold" title="Live Price Synchronization">
        All product prices on the frontend use real-time formulas based on metal purity weight, making charge percentages, and current bullion rates.
      </Alert>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Bullion Rates Table Grid */}
        <div className="bg-white border-2 border-[#D4AF37]/50 p-6 space-y-6">
          <h3 className="font-serif font-bold text-lg text-[#1E1E1E] border-b border-gray-200 pb-3">
            Base Rates Per Gram (₹ INR)
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <Input
              label="24K Gold Rate (₹/g)"
              type="number"
              {...register("rate24k", { valueAsNumber: true })}
              error={errors.rate24k?.message}
              helperText={`₹${((formValues.rate24k || 0) * 10).toLocaleString()} per 10g`}
              required
            />

            <Input
              label="22K Gold Rate (₹/g)"
              type="number"
              {...register("rate22k", { valueAsNumber: true })}
              error={errors.rate22k?.message}
              helperText={`₹${((formValues.rate22k || 0) * 10).toLocaleString()} per 10g`}
              required
            />

            <Input
              label="18K Gold Rate (₹/g)"
              type="number"
              {...register("rate18k", { valueAsNumber: true })}
              error={errors.rate18k?.message}
              helperText={`₹${((formValues.rate18k || 0) * 10).toLocaleString()} per 10g`}
              required
            />

            <Input
              label="Silver 999 Rate (₹/g)"
              type="number"
              {...register("rateSilver", { valueAsNumber: true })}
              error={errors.rateSilver?.message}
              helperText={`₹${((formValues.rateSilver || 0) * 100).toLocaleString()} per 100g`}
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-gray-200">
            <Input
              label="Default Making Charge (%)"
              type="number"
              step="0.5"
              {...register("defaultMakingChargePercent", { valueAsNumber: true })}
              error={errors.defaultMakingChargePercent?.message}
            />

            <Input
              label="GST Standard (%)"
              type="number"
              step="0.1"
              {...register("gstPercent", { valueAsNumber: true })}
              error={errors.gstPercent?.message}
            />
          </div>

          <div className="pt-4 border-t border-gray-200 flex justify-end">
            <Button
              type="submit"
              variant="gold"
              size="lg"
              isLoading={updateMutation.isPending}
              leftIcon={<Save className="w-4 h-4" />}
            >
              Save & Synchronize All Rates
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
};

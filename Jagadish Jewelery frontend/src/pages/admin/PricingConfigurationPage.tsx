import React from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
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
import { normalizePurityCode } from "../../lib/utils";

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
    watch,
    formState: { errors },
  } = useForm<PricingFormData>({
    resolver: zodResolver(pricingSchema),
    values: pricing
      ? {
          rate24k: pricing.rates.find((r) => normalizePurityCode(r.purity) === "K24")?.ratePerGram || 7450,
          rate22k: pricing.rates.find((r) => normalizePurityCode(r.purity) === "K22")?.ratePerGram || 6830,
          rate18k: pricing.rates.find((r) => normalizePurityCode(r.purity) === "K18")?.ratePerGram || 5590,
          rateSilver: pricing.rates.find((r) => normalizePurityCode(r.purity) === "SILVER_999" || r.metalType === "SILVER")?.ratePerGram || 92,
          defaultMakingChargePercent: pricing.defaultMakingChargePercent || 12,
          gstPercent: pricing.gstPercent || 3,
        }
      : undefined,
  });

  const updateMutation = useMutation({
    mutationFn: async (data: PricingFormData) => {
      const payload = {
        currency: "INR",
        defaultMakingChargePercent: data.defaultMakingChargePercent,
        gstPercent: data.gstPercent,
        rates: [
          { id: "pr-24k", metalType: "GOLD", purity: "K24", ratePerGram: data.rate24k, currency: "INR", lastUpdated: new Date().toISOString(), updatedBy: "Staff Admin" },
          { id: "pr-22k", metalType: "GOLD", purity: "K22", ratePerGram: data.rate22k, currency: "INR", lastUpdated: new Date().toISOString(), updatedBy: "Staff Admin" },
          { id: "pr-18k", metalType: "GOLD", purity: "K18", ratePerGram: data.rate18k, currency: "INR", lastUpdated: new Date().toISOString(), updatedBy: "Staff Admin" },
          { id: "pr-silver", metalType: "SILVER", purity: "SILVER_999", ratePerGram: data.rateSilver, currency: "INR", lastUpdated: new Date().toISOString(), updatedBy: "Staff Admin" },
        ],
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

      <Alert type="info" title="Live Bullion Rate Synchronization Active">
        Prices displayed on product cards are dynamically computed from bullion purity rate x net weight + making charges + GST.
      </Alert>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Metal Rates */}
        <div className="bg-white p-6 border border-gray-200 shadow-sm rounded-lg space-y-6">
          <h2 className="font-serif font-bold text-lg text-[#1E1E1E] flex items-center gap-2">
            <Flame className="w-5 h-5 text-amber-600" />
            Standard Metal Rates (₹ / Gram)
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input
              label="24K Fine Gold Rate (99.9% Purity)"
              type="number"
              prefix="₹"
              suffix="/ gram"
              error={errors.rate24k?.message}
              {...register("rate24k", { valueAsNumber: true })}
            />

            <Input
              label="22K Standard Gold Rate (91.6% Purity)"
              type="number"
              prefix="₹"
              suffix="/ gram"
              error={errors.rate22k?.message}
              {...register("rate22k", { valueAsNumber: true })}
            />

            <Input
              label="18K Ornament Gold Rate (75.0% Purity)"
              type="number"
              prefix="₹"
              suffix="/ gram"
              error={errors.rate18k?.message}
              {...register("rate18k", { valueAsNumber: true })}
            />

            <Input
              label="999 Fine Silver Rate"
              type="number"
              prefix="₹"
              suffix="/ gram"
              error={errors.rateSilver?.message}
              {...register("rateSilver", { valueAsNumber: true })}
            />
          </div>
        </div>

        {/* Global Taxes & Making Charges */}
        <div className="bg-white p-6 border border-gray-200 shadow-sm rounded-lg space-y-6">
          <h2 className="font-serif font-bold text-lg text-[#1E1E1E]">
            Default Making Charges & Statutory GST
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input
              label="Default Making Charge (%)"
              type="number"
              suffix="%"
              error={errors.defaultMakingChargePercent?.message}
              {...register("defaultMakingChargePercent", { valueAsNumber: true })}
            />

            <Input
              label="Mandatory Jewellery GST (%)"
              type="number"
              suffix="%"
              error={errors.gstPercent?.message}
              {...register("gstPercent", { valueAsNumber: true })}
            />
          </div>
        </div>

        {/* Live Calculation Example Preview */}
        <div className="bg-[#1E1E1E] text-white p-6 rounded-lg space-y-4 border border-[#D4AF37]/30">
          <div className="flex items-center justify-between border-b border-gray-800 pb-3">
            <span className="text-xs uppercase tracking-widest text-[#D4AF37] font-semibold">
              Sample Live Price Simulation (50g 22K Necklace @ 12% Making + 3% GST)
            </span>
            <span className="text-[10px] text-gray-400">Auto Computed</span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div className="p-3 bg-gray-900 rounded">
              <p className="text-[10px] text-gray-400 uppercase">Base Gold Value</p>
              <p className="font-serif font-bold text-amber-400 text-lg">
                ₹{((formValues.rate22k || 6830) * 50).toLocaleString("en-IN")}
              </p>
            </div>

            <div className="p-3 bg-gray-900 rounded">
              <p className="text-[10px] text-gray-400 uppercase">Making Charges ({formValues.defaultMakingChargePercent || 12}%)</p>
              <p className="font-serif font-bold text-amber-400 text-lg">
                ₹{Math.round(((formValues.rate22k || 6830) * 50) * ((formValues.defaultMakingChargePercent || 12) / 100)).toLocaleString("en-IN")}
              </p>
            </div>

            <div className="p-3 bg-gray-900 rounded">
              <p className="text-[10px] text-gray-400 uppercase">GST ({formValues.gstPercent || 3}%)</p>
              <p className="font-serif font-bold text-amber-400 text-lg">
                ₹{Math.round((((formValues.rate22k || 6830) * 50) * (1 + (formValues.defaultMakingChargePercent || 12) / 100)) * ((formValues.gstPercent || 3) / 100)).toLocaleString("en-IN")}
              </p>
            </div>

            <div className="p-3 bg-amber-500/20 border border-amber-500/40 rounded">
              <p className="text-[10px] text-amber-300 uppercase font-semibold">Total Customer Price</p>
              <p className="font-serif font-bold text-amber-300 text-xl">
                ₹{Math.round((((formValues.rate22k || 6830) * 50) * (1 + (formValues.defaultMakingChargePercent || 12) / 100)) * (1 + (formValues.gstPercent || 3) / 100)).toLocaleString("en-IN")}
              </p>
            </div>
          </div>
        </div>

        {/* Submit */}
        <div className="flex justify-end gap-3">
          <Button
            type="submit"
            isLoading={updateMutation.isPending}
            icon={<Save className="w-4 h-4" />}
          >
            Synchronize & Update All Prices
          </Button>
        </div>
      </form>
    </div>
  );
};

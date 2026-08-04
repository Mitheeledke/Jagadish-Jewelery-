import React from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Store, Save } from "lucide-react";
import { Button } from "../../components/ui/Button";
import { Input } from "../../components/ui/Input";
import { Textarea } from "../../components/ui/Textarea";
import { LoadingSpinner } from "../../components/ui/LoadingSpinner";
import { api } from "../../lib/axios";
import { ShopInfo } from "../../types";
import { useToast } from "../../context/ToastContext";

const shopSchema = z.object({
  name: z.string().min(2),
  tagline: z.string().min(5),
  address: z.string().min(10),
  phone: z.string().min(5),
  altPhone: z.string().optional(),
  email: z.string().email(),
  whatsapp: z.string().min(5),
  workingHours: z.string().min(5),
  googleMapsEmbedUrl: z.string().url(),
  createdYear: z.number(),
});

type ShopFormData = z.infer<typeof shopSchema>;

export const ShopInformationPage: React.FC = () => {
  const queryClient = useQueryClient();
  const toast = useToast();

  const { data: shopInfo, isLoading } = useQuery<ShopInfo>({
    queryKey: ["shop-info"],
    queryFn: async () => {
      const res = await api.get("/shop-info");
      return res.data;
    },
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ShopFormData>({
    resolver: zodResolver(shopSchema),
    values: shopInfo ? {
      name: shopInfo.name,
      tagline: shopInfo.tagline,
      address: shopInfo.address,
      phone: shopInfo.phone,
      altPhone: shopInfo.altPhone,
      email: shopInfo.email,
      whatsapp: shopInfo.whatsapp,
      workingHours: shopInfo.workingHours,
      googleMapsEmbedUrl: shopInfo.googleMapsEmbedUrl,
      createdYear: shopInfo.createdYear,
    } : undefined,
  });

  const updateMutation = useMutation({
    mutationFn: async (data: ShopFormData) => {
      const res = await api.put("/shop-info", data);
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["shop-info"] });
      toast.success("Shop Info Updated", "Flagship showroom details saved.");
    },
  });

  const onSubmit = (data: ShopFormData) => {
    updateMutation.mutate(data);
  };

  if (isLoading) {
    return <LoadingSpinner label="Loading shop information..." />;
  }

  return (
    <div className="max-w-4xl space-y-8">
      <div>
        <span className="text-xs font-semibold text-[#997508] uppercase tracking-widest block">
          Showroom Identity
        </span>
        <h1 className="font-serif font-bold text-3xl text-[#1E1E1E]">Shop & Showroom Information</h1>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="bg-white border-2 border-[#D4AF37]/50 p-6 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input label="Showroom Brand Name" {...register("name")} error={errors.name?.message} required />
          <Input label="Established Year" type="number" {...register("createdYear", { valueAsNumber: true })} error={errors.createdYear?.message} required />
        </div>

        <Input label="Brand Tagline" {...register("tagline")} error={errors.tagline?.message} required />

        <Textarea label="Flagship Showroom Full Address" rows={2} {...register("address")} error={errors.address?.message} required />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input label="Primary Phone" {...register("phone")} error={errors.phone?.message} required />
          <Input label="Secondary Phone" {...register("altPhone")} error={errors.altPhone?.message} />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input label="Concierge Email" type="email" {...register("email")} error={errors.email?.message} required />
          <Input label="WhatsApp Concierge Number" {...register("whatsapp")} error={errors.whatsapp?.message} required />
        </div>

        <Textarea label="Showroom Working Hours" rows={2} {...register("workingHours")} error={errors.workingHours?.message} required />

        <Input label="Google Maps Embed URL" {...register("googleMapsEmbedUrl")} error={errors.googleMapsEmbedUrl?.message} required />

        <div className="pt-4 border-t border-gray-200 flex justify-end">
          <Button
            type="submit"
            variant="gold"
            size="lg"
            isLoading={updateMutation.isPending}
            leftIcon={<Save className="w-4 h-4" />}
          >
            Save Showroom Details
          </Button>
        </div>
      </form>
    </div>
  );
};

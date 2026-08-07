import React, { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Plus,
  Search,
  Edit2,
  Trash2,
  Image as ImageIcon,
  Check,
  X,
  Gem,
  AlertTriangle,
  Star,
} from "lucide-react";
import { Button } from "../../components/ui/Button";
import { Input } from "../../components/ui/Input";
import { Select } from "../../components/ui/Select";
import { Textarea } from "../../components/ui/Textarea";
import { Modal } from "../../components/ui/Modal";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "../../components/ui/Table";
import { Badge } from "../../components/ui/Badge";
import { LoadingSpinner } from "../../components/ui/LoadingSpinner";
import { ImageUploader } from "../../components/ui/ImageUploader";
import { api } from "../../lib/axios";
import { Product, Category, PricingConfig, PaginatedResponse, GoldPurity, MetalType } from "../../types";
import { formatINR, calculateJewelleryPriceEstimate } from "../../lib/utils";
import { useToast } from "../../context/ToastContext";

const productSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters"),
  subtitle: z.string().min(3, "Subtitle is required"),
  code: z.string().min(2, "Product code is required"),
  categoryId: z.string().min(1, "Category is required"),
  categoryName: z.string().optional(),
  purity: z.enum(["24K", "22K", "18K", "14K", "Silver", "Platinum", "999 Fine"]),
  metal: z.enum(["Yellow Gold", "Rose Gold", "White Gold", "Platinum", "Silver"]),
  grossWeight: z.number().min(0.1, "Gross weight must be > 0"),
  netWeight: z.number().min(0.1, "Net weight must be > 0"),
  gemstoneWeight: z.number().min(0),
  gemstoneDetails: z.string().optional(),
  makingChargesType: z.enum(["percentage", "fixed_per_gram"]),
  makingChargeValue: z.number().min(0),
  description: z.string().min(10, "Description must be at least 10 characters"),
  isFeatured: z.boolean(),
  isNewArrival: z.boolean(),
  inStock: z.boolean(),
  tags: z.string().optional(),
});

type ProductFormData = z.infer<typeof productSchema>;

export const ProductManagementPage: React.FC = () => {
  const queryClient = useQueryClient();
  const toast = useToast();

  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [page, setPage] = useState(1);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [deleteProduct, setDeleteProduct] = useState<Product | null>(null);

  // Images state for modal
  const [productImages, setProductImages] = useState<Array<string | File>>([]);
  const [primaryImageIdx, setPrimaryImageIdx] = useState(0);

  // Fetch Products
  const { data: productsData, isLoading } = useQuery<any>({
    queryKey: ["admin-products", search, categoryFilter, page],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (search) params.append("search", search);
      if (categoryFilter !== "all") params.append("categoryId", categoryFilter);
      params.append("page", page.toString());
      params.append("limit", "10");

      const res = await api.get(`/products?${params.toString()}`);
      return res.data;
    },
  });

  // Fetch Categories
  const { data: rawCategories } = useQuery<any>({
    queryKey: ["categories"],
    queryFn: async () => {
      const res = await api.get("/categories");
      return res.data;
    },
  });

  const categoriesList: Category[] = Array.isArray(rawCategories)
    ? rawCategories
    : rawCategories?.content || rawCategories?.items || rawCategories?.data || [];

  const productsList: Product[] = Array.isArray(productsData)
    ? productsData
    : productsData?.items || productsData?.content || productsData?.data || [];

  const totalProducts = typeof productsData === "object" && productsData !== null
    ? productsData.total ?? productsData.totalElements ?? productsList.length
    : productsList.length;

  // Fetch Pricing Rates
  const { data: pricing } = useQuery<PricingConfig>({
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
    setValue,
    control,
    formState: { errors },
  } = useForm<ProductFormData>({
    resolver: zodResolver(productSchema),
    defaultValues: {
      title: "",
      subtitle: "",
      code: `JJ-JW-${Math.floor(100 + Math.random() * 900)}`,
      categoryId: "",
      purity: "22K",
      metal: "Yellow Gold",
      grossWeight: 10,
      netWeight: 9.5,
      gemstoneWeight: 0.5,
      gemstoneDetails: "",
      makingChargesType: "percentage",
      makingChargeValue: 12,
      description: "",
      isFeatured: false,
      isNewArrival: true,
      inStock: true,
      tags: "Bridal, Gold",
    },
  });

  // Mutations
  const createMutation = useMutation({
    mutationFn: async (data: any) => {
      const formData = new FormData();
      formData.append("code", data.code);
      formData.append("title", data.title);
      formData.append("subtitle", data.subtitle);
      formData.append("categoryId", data.categoryId);
      formData.append("purity", data.purity);
      formData.append("metal", data.metal);
      formData.append("grossWeight", String(data.grossWeight));
      formData.append("netWeight", String(data.netWeight));
      formData.append("gemstoneWeight", String(data.gemstoneWeight));
      formData.append("gemstoneDetails", data.gemstoneDetails || "");
      formData.append("makingChargeType", data.makingChargesType === "fixed_per_gram" ? "FIXED" : "PERCENTAGE");
      formData.append("makingChargeValue", String(data.makingChargeValue));
      formData.append("description", data.description);
      formData.append("featured", String(Boolean(data.isFeatured)));
      formData.append("newArrival", String(Boolean(data.isNewArrival)));
      formData.append("inStock", String(Boolean(data.inStock)));
      formData.append("primaryImageIndex", String(data.primaryImageIndex ?? 0));
      formData.append("tags", JSON.stringify(data.tags || []));

      (data.images || []).forEach((image: string | File) => {
        if (!image) return;
        if (image instanceof File) {
          formData.append("images", image);
        }
      });

      const res = await api.post("/products", formData);
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-products"] });
      queryClient.invalidateQueries({ queryKey: ["products"] });
      toast.success("Product Created", "Masterpiece added to catalogue successfully.");
      closeModal();
    },
    onError: (err: any) => {
      toast.error("Creation Failed", err?.response?.data?.message || "Failed to create product");
    },
  });

  const updateMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: any }) => {
      const formData = new FormData();
      formData.append("code", data.code);
      formData.append("title", data.title);
      formData.append("subtitle", data.subtitle);
      formData.append("categoryId", data.categoryId);
      formData.append("purity", data.purity);
      formData.append("metal", data.metal);
      formData.append("grossWeight", String(data.grossWeight));
      formData.append("netWeight", String(data.netWeight));
      formData.append("gemstoneWeight", String(data.gemstoneWeight));
      formData.append("gemstoneDetails", data.gemstoneDetails || "");
      formData.append("makingChargeType", data.makingChargesType === "fixed_per_gram" ? "FIXED" : "PERCENTAGE");
      formData.append("makingChargeValue", String(data.makingChargeValue));
      formData.append("description", data.description);
      formData.append("featured", String(Boolean(data.isFeatured)));
      formData.append("newArrival", String(Boolean(data.isNewArrival)));
      formData.append("inStock", String(Boolean(data.inStock)));
      formData.append("primaryImageIndex", String(data.primaryImageIndex ?? 0));
      formData.append("tags", JSON.stringify(data.tags || []));

      (data.images || []).forEach((image: string | File) => {
        if (!image) return;
        if (image instanceof File) {
          formData.append("images", image);
        }
      });

      const res = await api.put(`/products/${id}`, formData);
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-products"] });
      queryClient.invalidateQueries({ queryKey: ["products"] });
      toast.success("Product Updated", "Catalogue specs updated.");
      closeModal();
    },
    onError: (err: any) => {
      toast.error("Update Failed", err?.response?.data?.message || "Failed to update product");
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      const res = await api.delete(`/products/${id}`);
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-products"] });
      queryClient.invalidateQueries({ queryKey: ["products"] });
      toast.success("Product Deleted", "Removed from catalogue.");
      setDeleteProduct(null);
    },
  });

  const openCreateModal = () => {
    setEditingProduct(null);
    setProductImages([]);
    setPrimaryImageIdx(0);
    reset({
      title: "",
      subtitle: "",
      code: `JJ-JW-${Math.floor(100 + Math.random() * 900)}`,
      categoryId: categoriesList?.[0]?.id || "",
      purity: "22K",
      metal: "Yellow Gold",
      grossWeight: 10,
      netWeight: 9.5,
      gemstoneWeight: 0.5,
      gemstoneDetails: "",
      makingChargesType: "percentage",
      makingChargeValue: 12,
      description: "",
      isFeatured: false,
      isNewArrival: true,
      inStock: true,
      tags: "Bridal, Gold",
    });
    setIsModalOpen(true);
  };

  const openEditModal = (prod: Product) => {
    setEditingProduct(prod);
    const imgs = (prod.imageUrls && prod.imageUrls.length > 0) ? prod.imageUrls : (prod.images && prod.images.length > 0 ? prod.images : [
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80"
    ]);
    setProductImages(imgs);
    setPrimaryImageIdx(prod.primaryImageIndex || 0);

    const mapPurity = (p: string): any => {
      if (p === "K24" || p === "24K") return "24K";
      if (p === "K22" || p === "22K") return "22K";
      if (p === "K18" || p === "18K") return "18K";
      if (p === "K14" || p === "14K") return "14K";
      if (p === "SILVER_999" || p === "999 Fine" || p === "Silver") return "999 Fine";
      if (p === "PLATINUM_950" || p === "Platinum") return "Platinum";
      return "22K";
    };

    const mapMetal = (m: string): any => {
      if (m === "GOLD" || m === "Yellow Gold") return "Yellow Gold";
      if (m === "ROSE_GOLD" || m === "Rose Gold") return "Rose Gold";
      if (m === "WHITE_GOLD" || m === "White Gold") return "White Gold";
      if (m === "PLATINUM" || m === "Platinum") return "Platinum";
      if (m === "SILVER" || m === "Silver") return "Silver";
      return "Yellow Gold";
    };

    const mapMaking = (mk?: string): any => {
      if (mk === "PERCENTAGE" || mk === "percentage") return "percentage";
      return "fixed_per_gram";
    };

    reset({
      title: prod.title,
      subtitle: prod.subtitle,
      code: prod.code,
      categoryId: prod.categoryId,
      purity: mapPurity(prod.purity),
      metal: mapMetal(prod.metal),
      grossWeight: prod.grossWeight,
      netWeight: prod.netWeight,
      gemstoneWeight: prod.gemstoneWeight,
      gemstoneDetails: prod.gemstoneDetails || "",
      makingChargesType: mapMaking(prod.makingChargesType || (prod as any).makingChargeType),
      makingChargeValue: prod.makingChargeValue,
      description: prod.description,
      isFeatured: prod.isFeatured ?? (prod as any).featured ?? false,
      isNewArrival: prod.isNewArrival ?? (prod as any).newArrival ?? true,
      inStock: prod.inStock ?? true,
      tags: prod.tags?.join(", ") || "",
    });
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingProduct(null);
  };

  const onSubmitForm = (data: ProductFormData) => {
    const selectedCategory = categoriesList.find((c) => c.id === data.categoryId);

    if (!editingProduct && !productImages.some((img) => img instanceof File)) {
      toast.error("Image Required", "Please choose at least one image file for the product.");
      return;
    }

    const payload = {
      ...data,
      categoryName: selectedCategory ? selectedCategory.name : "Fine Jewellery",
      images: productImages,
      primaryImageIndex: primaryImageIdx,
      tags: data.tags ? data.tags.split(",").map((t) => t.trim()) : ["Bridal"],
    };

    if (editingProduct) {
      updateMutation.mutate({ id: editingProduct.id, data: payload });
    } else {
      createMutation.mutate(payload);
    }
  };

  return (
    <div className="space-y-8">
      {/* Page Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-semibold text-[#997508] uppercase tracking-widest block">
            Master Catalogue Inventory
          </span>
          <h1 className="font-serif font-bold text-3xl text-[#1E1E1E]">Product Management</h1>
        </div>
        <Button variant="gold" size="md" onClick={openCreateModal} leftIcon={<Plus className="w-4 h-4" />}>
          Add New Jewellery Masterpiece
        </Button>
      </div>

      {/* Filter Bar */}
      <div className="bg-white border border-gray-200 p-4 flex flex-col sm:flex-row gap-4 items-center justify-between">
        <div className="relative w-full sm:w-80">
          <input
            type="text"
            placeholder="Filter by code or title..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-[#FAF9F6] border border-gray-300 text-xs pl-8 pr-3 py-2.5 focus:outline-none focus:border-[#D4AF37]"
          />
          <Search className="w-4 h-4 text-gray-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
        </div>

        <div className="w-full sm:w-60">
          <Select
            options={[
              { label: "All Categories", value: "all" },
              ...(categoriesList.map((c) => ({ label: c.name, value: c.id })) || []),
            ]}
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
          />
        </div>
      </div>

      {/* Product Table */}
      {isLoading ? (
        <LoadingSpinner label="Fetching inventory..." />
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Code & Image</TableHead>
              <TableHead>Title & Category</TableHead>
              <TableHead>Metal / Purity</TableHead>
              <TableHead>Weights (Gross/Net)</TableHead>
              <TableHead>Est. Price Value</TableHead>
              <TableHead>In Stock</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {productsList.map((prod) => {
              const estimate = calculateJewelleryPriceEstimate(
                prod.netWeight,
                prod.purity,
                pricing?.rates || [],
                prod.makingChargeType || prod.makingChargesType || "PERCENTAGE",
                prod.makingChargeValue,
                pricing?.gstPercent || 3
              );

              const prodImages = (prod.imageUrls && prod.imageUrls.length > 0) ? prod.imageUrls : (prod.images && prod.images.length > 0 ? prod.images : [
                "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80"
              ]);
              const coverImg = prod.primaryImageUrl || prodImages[prod.primaryImageIndex || 0] || prodImages[0];

              return (
                <TableRow key={prod.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <img
                        src={coverImg}
                        alt={prod.title}
                        className="w-12 h-12 object-cover border border-gray-200 shrink-0"
                      />
                      <span className="font-mono font-bold text-xs text-[#1E1E1E]">{prod.code}</span>
                    </div>
                  </TableCell>

                  <TableCell>
                    <div>
                      <h4 className="font-serif font-bold text-xs text-[#1E1E1E]">{prod.title}</h4>
                      <span className="text-[10px] text-gray-500">{prod.categoryName}</span>
                    </div>
                  </TableCell>

                  <TableCell>
                    <div className="space-y-1">
                      <Badge variant="gold" size="sm">{prod.purity}</Badge>
                      <p className="text-[10px] text-gray-500">{prod.metal}</p>
                    </div>
                  </TableCell>

                  <TableCell className="font-mono text-xs">
                    <div>Gross: {prod.grossWeight}g</div>
                    <div className="font-bold text-[#1E1E1E]">Net: {prod.netWeight}g</div>
                  </TableCell>

                  <TableCell className="font-mono font-bold text-xs text-[#1E1E1E]">
                    {formatINR(estimate.estimatedTotal)}
                  </TableCell>

                  <TableCell>
                    <span className={`inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 ${prod.inStock ? "bg-emerald-50 text-emerald-700 border border-emerald-300" : "bg-red-50 text-red-700 border border-red-300"}`}>
                      {prod.inStock ? "In Stock" : "Unavailable"}
                    </span>
                  </TableCell>

                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => openEditModal(prod)}
                        className="p-1.5 text-gray-600 hover:text-[#D4AF37] hover:bg-gray-100 transition-colors"
                        title="Edit Specs"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => setDeleteProduct(prod)}
                        className="p-1.5 text-red-600 hover:bg-red-50 transition-colors"
                        title="Delete Product"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      )}

      {/* Add / Edit Product Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={closeModal}
        title={editingProduct ? "Edit Jewellery Specs" : "Add New Masterpiece"}
        subtitle="Manage weights, metal purity, making charges and image gallery"
        maxWidth="4xl"
      >
        <form onSubmit={handleSubmit(onSubmitForm)} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Design Title"
              placeholder="e.g. Royal Temple Lakshmi Necklace"
              {...register("title")}
              error={errors.title?.message}
              required
            />

            <Input
              label="Design Code"
              placeholder="e.g. JJ-NK-892"
              {...register("code")}
              error={errors.code?.message}
              required
            />
          </div>

          <Input
            label="Subtitle"
            placeholder="e.g. 22K Antique Finish Gold with Ruby Accents"
            {...register("subtitle")}
            error={errors.subtitle?.message}
            required
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Select
              label="Category"
              options={categoriesList.map((c) => ({ label: c.name, value: c.id })) || []}
              {...register("categoryId")}
              error={errors.categoryId?.message}
              required
            />

            <Select
              label="Metal Standard"
              options={[
                { label: "Yellow Gold", value: "Yellow Gold" },
                { label: "Rose Gold", value: "Rose Gold" },
                { label: "White Gold", value: "White Gold" },
                { label: "Platinum", value: "Platinum" },
                { label: "Silver", value: "Silver" },
              ]}
              {...register("metal")}
            />

            <Select
              label="Purity Hallmark"
              options={[
                { label: "24K Fine Gold", value: "24K" },
                { label: "22K Antique/Bridal", value: "22K" },
                { label: "18K Diamond Standard", value: "18K" },
                { label: "Platinum 950", value: "Platinum" },
                { label: "Silver 999", value: "Silver" },
              ]}
              {...register("purity")}
            />
          </div>

          {/* Weights & Charges Breakdown */}
          <div className="p-4 bg-[#FAF9F6] border border-gray-200 space-y-4">
            <h4 className="font-serif font-bold text-xs uppercase tracking-wider text-[#1E1E1E]">
              Weights & Making Charges Formula
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Input
                label="Gross Weight (Grams)"
                type="number"
                step="0.01"
                {...register("grossWeight", { valueAsNumber: true })}
                error={errors.grossWeight?.message}
                required
              />

              <Input
                label="Net Gold Weight (Grams)"
                type="number"
                step="0.01"
                {...register("netWeight", { valueAsNumber: true })}
                error={errors.netWeight?.message}
                required
              />

              <Input
                label="Gemstone Weight (Carats/g)"
                type="number"
                step="0.01"
                {...register("gemstoneWeight", { valueAsNumber: true })}
                error={errors.gemstoneWeight?.message}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Select
                label="Making Charges Type"
                options={[
                  { label: "Percentage of Gold Cost (%)", value: "percentage" },
                  { label: "Fixed Rate Per Gram (₹/g)", value: "fixed_per_gram" },
                ]}
                {...register("makingChargesType")}
              />

              <Input
                label="Making Charge Value"
                type="number"
                step="0.1"
                {...register("makingChargeValue", { valueAsNumber: true })}
                error={errors.makingChargeValue?.message}
                required
              />
            </div>

            <Input
              label="Gemstone Specifications"
              placeholder="e.g. Uncut Burmese Rubies (3.2 cts) & Basra Pearls"
              {...register("gemstoneDetails")}
            />
          </div>

          {/* Image Uploader */}
          <ImageUploader
            images={productImages}
            primaryIndex={primaryImageIdx}
            onChange={(imgs, idx) => {
              setProductImages(imgs);
              setPrimaryImageIdx(idx);
            }}
          />

          <Textarea
            label="Product Description & Craft Notes"
            placeholder="Detailed description for showroom patrons..."
            rows={3}
            {...register("description")}
            error={errors.description?.message}
            required
          />

          {/* Toggles */}
          <div className="flex flex-wrap gap-6 pt-2">
            <label className="flex items-center gap-2 text-xs font-semibold text-gray-700 cursor-pointer">
              <input type="checkbox" {...register("isFeatured")} className="w-4 h-4 text-[#D4AF37]" />
              <span>Crown Jewel (Featured on Home)</span>
            </label>

            <label className="flex items-center gap-2 text-xs font-semibold text-gray-700 cursor-pointer">
              <input type="checkbox" {...register("isNewArrival")} className="w-4 h-4 text-[#D4AF37]" />
              <span>New Arrival Badge</span>
            </label>

            <label className="flex items-center gap-2 text-xs font-semibold text-gray-700 cursor-pointer">
              <input type="checkbox" {...register("inStock")} className="w-4 h-4 text-[#D4AF37]" />
              <span>Showroom In-Stock</span>
            </label>
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-gray-200">
            <Button type="button" variant="outline" onClick={closeModal}>
              Cancel
            </Button>
            <Button
              type="submit"
              variant="gold"
              isLoading={createMutation.isPending || updateMutation.isPending}
            >
              {editingProduct ? "Save Changes" : "Create Masterpiece"}
            </Button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={!!deleteProduct}
        onClose={() => setDeleteProduct(null)}
        title="Confirm Deletion"
        maxWidth="md"
      >
        <div className="space-y-4">
          <p className="text-xs text-gray-600 leading-relaxed">
            Are you sure you want to delete <strong>{deleteProduct?.title}</strong> ({deleteProduct?.code})? This will remove it permanently from the public catalogue.
          </p>

          <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
            <Button variant="outline" onClick={() => setDeleteProduct(null)}>
              Cancel
            </Button>
            <Button
              variant="danger"
              isLoading={deleteMutation.isPending}
              onClick={() => deleteProduct && deleteMutation.mutate(deleteProduct.id)}
            >
              Delete Permanently
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

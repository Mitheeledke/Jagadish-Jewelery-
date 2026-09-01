import React, { useState, useEffect } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { Search, Filter, Grid, List, RotateCcw, ChevronLeft, ChevronRight, Gem, Info } from "lucide-react";
import { Button } from "../../components/ui/Button";
import { Input } from "../../components/ui/Input";
import { Select } from "../../components/ui/Select";
import { Card } from "../../components/ui/Card";
import { Breadcrumb } from "../../components/ui/Breadcrumb";
import { ProductCardSkeleton } from "../../components/ui/Skeleton";
import { EmptyState } from "../../components/ui/EmptyState";
import { api } from "../../lib/axios";
import { Product, Category, PricingConfig, PaginatedResponse } from "../../types";
import { formatINR, calculateJewelleryPriceEstimate } from "../../lib/utils";

export const ProductsPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const [search, setSearch] = useState(searchParams.get("search") || "");
  const [category, setCategory] = useState(searchParams.get("categoryId") || searchParams.get("category") || "all");
  const [purity, setPurity] = useState(searchParams.get("purity") || "all");
  const [metal, setMetal] = useState(searchParams.get("metal") || "all");
  const [minWeight, setMinWeight] = useState(searchParams.get("minWeight") || "");
  const [maxWeight, setMaxWeight] = useState(searchParams.get("maxWeight") || "");
  const [sort, setSort] = useState(searchParams.get("sort") || "createdAt,DESC");
  const [page, setPage] = useState(Math.max(0, parseInt(searchParams.get("page") || "0", 10)));
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  // Keep query params synced with URL
  useEffect(() => {
    const params: Record<string, string> = {};
    if (search) params.search = search;
    if (category && category !== "all") params.categoryId = category;
    if (purity && purity !== "all") params.purity = purity;
    if (metal && metal !== "all") params.metal = metal;
    if (minWeight) params.minWeight = minWeight;
    if (maxWeight) params.maxWeight = maxWeight;
    if (sort) params.sort = sort;
    params.page = page.toString();

    setSearchParams(params);
  }, [search, category, purity, metal, minWeight, maxWeight, sort, page, setSearchParams]);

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

  // Fetch Pricing
  const { data: pricing } = useQuery<PricingConfig>({
    queryKey: ["pricing"],
    queryFn: async () => {
      const res = await api.get("/pricing");
      return res.data;
    },
  });

  // Fetch Products with filters
  const { data: productsData, isLoading } = useQuery<any>({
    queryKey: ["products", search, category, purity, metal, minWeight, maxWeight, sort, page],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (search) params.append("search", search);
      if (category && category !== "all") params.append("categoryId", category);
      if (purity && purity !== "all") params.append("purity", purity);
      if (metal && metal !== "all") params.append("metal", metal);
      if (minWeight) params.append("minWeight", minWeight);
      if (maxWeight) params.append("maxWeight", maxWeight);
      if (sort) params.append("sort", sort);
      params.append("page", page.toString());
      params.append("limit", "12");

      const res = await api.get(`/products?${params.toString()}`);
      return res.data;
    },
  });

  const productsList: Product[] = Array.isArray(productsData)
    ? productsData
    : productsData?.items || productsData?.content || productsData?.data || [];

  const totalProducts = typeof productsData === "object" && productsData !== null
    ? productsData.total ?? productsData.totalElements ?? productsList.length
    : productsList.length;

  const handleResetFilters = () => {
    setSearch("");
    setCategory("all");
    setPurity("all");
    setMetal("all");
    setMinWeight("");
    setMaxWeight("");
    setSort("createdAt,DESC");
    setPage(0);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      {/* Header & Breadcrumb */}
      <div>
        <Breadcrumb items={[{ label: "Catalogue & Galleries" }]} />
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mt-2">
          <div>
            <span className="text-xs font-semibold text-[#997508] uppercase tracking-widest block">
              Pure Hallmarked Fine Jewellery
            </span>
            <h1 className="font-serif font-bold text-3xl sm:text-4xl text-[#1E1E1E]">Royal Catalogue Showcase</h1>
          </div>
          <p className="text-xs text-gray-500 max-w-sm">
            Showing {totalProducts} master creations. All prices are daily benchmark estimates inclusive of gold bullion rate, making charges, and 3% GST.
          </p>
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="bg-[#FAF9F6] border border-gray-200 p-6 space-y-4 shadow-xs">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Search Input */}
          <Input
            placeholder="Search by code, title or stone..."
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(0); }}
            leftIcon={<Search className="w-4 h-4 text-gray-400" />}
          />

          {/* Category Dropdown */}
          <Select
            options={[
              { label: "All Categories", value: "all" },
              ...(categoriesList.map((c) => ({ label: c.name, value: c.id })) || []),
            ]}
            value={category}
            onChange={(e) => { setCategory(e.target.value); setPage(0); }}
          />

          {/* Gold Purity Dropdown */}
          <Select
            options={[
              { label: "All Metal Purities", value: "all" },
              { label: "24K Fine Gold", value: "K24" },
              { label: "22K Antique/Bridal Gold", value: "K22" },
              { label: "18K Solitaire Gold", value: "K18" },
              { label: "14K Gold", value: "K14" },
              { label: "999 Fine Silver", value: "SILVER_999" },
              { label: "925 Sterling Silver", value: "SILVER_925" },
            ]}
            value={purity}
            onChange={(e) => { setPurity(e.target.value); setPage(0); }}
          />

          {/* Sort By Dropdown */}
          <Select
            options={[
              { label: "Newest Arrivals First", value: "createdAt,DESC" },
              { label: "Oldest Arrivals First", value: "createdAt,ASC" },
              { label: "Weight: High to Low", value: "netWeight,DESC" },
              { label: "Weight: Low to High", value: "netWeight,ASC" },
              { label: "Product Title (A-Z)", value: "title,ASC" },
            ]}
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          />
        </div>

        {/* Secondary Filter Row */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-gray-200">
          <div className="flex items-center gap-4 flex-wrap">
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-gray-700 uppercase tracking-wider">Weight (g):</span>
              <input
                type="number"
                placeholder="Min"
                value={minWeight}
                onChange={(e) => { setMinWeight(e.target.value); setPage(1); }}
                className="w-20 bg-white border border-gray-300 text-xs px-2 py-1.5 focus:outline-none focus:border-[#D4AF37]"
              />
              <span className="text-gray-400 text-xs">-</span>
              <input
                type="number"
                placeholder="Max"
                value={maxWeight}
                onChange={(e) => { setMaxWeight(e.target.value); setPage(1); }}
                className="w-20 bg-white border border-gray-300 text-xs px-2 py-1.5 focus:outline-none focus:border-[#D4AF37]"
              />
            </div>

            <Button variant="ghost" size="sm" onClick={handleResetFilters} leftIcon={<RotateCcw className="w-3.5 h-3.5" />}>
              Reset Filters
            </Button>
          </div>

          {/* Grid/List Switcher */}
          <div className="flex items-center border border-gray-300 bg-white">
            <button
              onClick={() => setViewMode("grid")}
              className={`p-2 transition-colors ${viewMode === "grid" ? "bg-[#1E1E1E] text-white" : "text-gray-500 hover:text-[#1E1E1E]"}`}
              title="Grid View"
            >
              <Grid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode("list")}
              className={`p-2 transition-colors ${viewMode === "list" ? "bg-[#1E1E1E] text-white" : "text-gray-500 hover:text-[#1E1E1E]"}`}
              title="List View"
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Product List Grid / List */}
      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
            <ProductCardSkeleton key={n} />
          ))}
        </div>
      ) : productsList.length === 0 ? (
        <EmptyState
          title="No Matching Jewellery Found"
          description="We could not find any design matching your selected filter criteria. Try clearing search filters or selecting another category."
          actionLabel="Clear All Filters"
          onAction={handleResetFilters}
          icon={<Gem className="w-8 h-8 text-[#D4AF37]" />}
        />
      ) : viewMode === "grid" ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 lg:grid-cols-4 gap-6">
          {productsList.map((product) => {
            const estimate = calculateJewelleryPriceEstimate(
              product.netWeight,
              product.purity,
              pricing?.rates || [],
              product.makingChargeType || product.makingChargesType || "PERCENTAGE",
              product.makingChargeValue,
              pricing?.gstPercent || 3
            );

            const prodImages = (product.imageUrls && product.imageUrls.length > 0) ? product.imageUrls : (product.images && product.images.length > 0 ? product.images : [
              "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1200&q=80"
            ]);
            const coverImg = product.primaryImageUrl || prodImages[product.primaryImageIndex || 0] || prodImages[0];

            return (
              <Card key={product.id} className="group flex flex-col justify-between">
                <div>
                  <div className="relative h-64 bg-gray-100 overflow-hidden">
                    <img
                      src={coverImg}
                      alt={product.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-3 left-3 bg-[#1E1E1E] text-white text-[10px] font-bold px-2 py-1 uppercase tracking-wider border border-[#D4AF37]/50">
                      {product.purity}
                    </span>
                  </div>

                  <div className="p-5 space-y-2">
                    <span className="text-[10px] text-gray-500 uppercase tracking-widest font-semibold block">
                      {product.categoryName} • {product.code}
                    </span>
                    <h3 className="font-serif font-bold text-base text-[#1E1E1E] group-hover:text-[#D4AF37] transition-colors line-clamp-1">
                      {product.title}
                    </h3>
                    <p className="text-xs text-gray-500 line-clamp-2">{product.subtitle}</p>

                    <div className="pt-2 flex items-center justify-between text-xs text-gray-700 font-mono">
                      <span>Net: <strong>{product.netWeight}g</strong></span>
                      <span>Gross: <strong>{product.grossWeight}g</strong></span>
                    </div>
                  </div>
                </div>

                <div className="p-5 pt-0 border-t border-gray-100 mt-2 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-gray-400 block font-semibold uppercase">Est. Value</span>
                    <span className="font-mono font-bold text-base text-[#1E1E1E]">
                      {formatINR(estimate.estimatedTotal)}
                    </span>
                  </div>
                  <Link to={`/products/${product.id}`}>
                    <Button variant="gold" size="sm">
                      View Details
                    </Button>
                  </Link>
                </div>
              </Card>
            );
          })}
        </div>
      ) : (
        /* List View */
        <div className="space-y-4">
          {productsList.map((product) => {
            const estimate = calculateJewelleryPriceEstimate(
              product.netWeight,
              product.purity,
              pricing?.rates || [],
              product.makingChargeType || product.makingChargesType || "PERCENTAGE",
              product.makingChargeValue,
              pricing?.gstPercent || 3
            );

            const prodImages = (product.imageUrls && product.imageUrls.length > 0) ? product.imageUrls : (product.images && product.images.length > 0 ? product.images : [
              "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1200&q=80"
            ]);
            const coverImg = product.primaryImageUrl || prodImages[product.primaryImageIndex || 0] || prodImages[0];

            return (
              <div
                key={product.id}
                className="bg-white border border-gray-200 hover:border-[#D4AF37] p-5 flex flex-col md:flex-row gap-6 items-center justify-between transition-all"
              >
                <div className="flex flex-col sm:flex-row items-center gap-6 w-full md:w-auto">
                  <img
                    src={coverImg}
                    alt={product.title}
                    className="w-32 h-32 object-cover border border-gray-200 shrink-0"
                  />
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2">
                      <span className="bg-[#1E1E1E] text-white text-[10px] px-2 py-0.5 font-bold uppercase">
                        {product.purity}
                      </span>
                      <span className="text-xs text-gray-500 font-mono">{product.code}</span>
                    </div>
                    <h3 className="font-serif font-bold text-lg text-[#1E1E1E]">{product.title}</h3>
                    <p className="text-xs text-gray-600 max-w-xl">{product.description}</p>
                    <div className="text-xs text-gray-500 font-mono pt-1">
                      Gross Weight: <strong>{product.grossWeight}g</strong> | Net Gold Weight: <strong>{product.netWeight}g</strong>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col items-end gap-3 shrink-0 border-t md:border-t-0 pt-4 md:pt-0 w-full md:w-auto">
                  <div className="text-right">
                    <span className="text-[10px] text-gray-400 uppercase font-semibold block">Est. Jewellery Price</span>
                    <span className="font-mono font-bold text-xl text-[#1E1E1E]">{formatINR(estimate.estimatedTotal)}</span>
                  </div>
                  <Link to={`/products/${product.id}`}>
                    <Button variant="gold" size="sm">
                      Inspect Masterpiece
                    </Button>
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Pagination Controls */}
      {productsData && productsData.totalPages > 1 && (
        <div className="flex items-center justify-between pt-8 border-t border-gray-200">
          <p className="text-xs text-gray-500">
            Page <strong>{productsData.page}</strong> of <strong>{productsData.totalPages}</strong> ({productsData.total} items)
          </p>

          <div className="flex items-center gap-2">
            <Button
              variant="secondary"
              size="sm"
              disabled={page <= 1}
              onClick={() => setPage((p) => Math.max(p - 1, 1))}
              leftIcon={<ChevronLeft className="w-4 h-4" />}
            >
              Previous
            </Button>
            <Button
              variant="secondary"
              size="sm"
              disabled={page >= productsData.totalPages}
              onClick={() => setPage((p) => Math.min(p + 1, productsData.totalPages))}
              rightIcon={<ChevronRight className="w-4 h-4" />}
            >
              Next Page
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

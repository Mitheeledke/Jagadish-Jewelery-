import React from "react";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { Gem, Sparkles, ArrowRight, ShieldCheck, Award, Flame, CheckCircle } from "lucide-react";
import { Button } from "../../components/ui/Button";
import { Card } from "../../components/ui/Card";
import { ProductCardSkeleton } from "../../components/ui/Skeleton";
import { api } from "../../lib/axios";
import { Product, Category, PricingConfig } from "../../types";
import { formatINR, calculateJewelleryPriceEstimate } from "../../lib/utils";

export const HomePage: React.FC = () => {
  // Fetch Featured Masterpieces
  const { data: rawFeaturedData, isLoading: isProductsLoading } = useQuery<any>({
    queryKey: ["products", "featured"],
    queryFn: async () => {
      const res = await api.get("/products?featured=true&limit=4");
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

  const featuredList: Product[] = Array.isArray(rawFeaturedData)
    ? rawFeaturedData
    : rawFeaturedData?.items || rawFeaturedData?.content || rawFeaturedData?.data || [];

  // Fetch Pricing
  const { data: pricing } = useQuery<PricingConfig>({
    queryKey: ["pricing"],
    queryFn: async () => {
      const res = await api.get("/pricing");
      return res.data;
    },
  });

  return (
    <div className="space-y-20 pb-16">
      {/* 1. Hero Section */}
      <section className="relative bg-[#1E1E1E] text-white py-24 md:py-32 overflow-hidden border-b-2 border-[#D4AF37]">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1920&q=80')] bg-cover bg-center opacity-25" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1E1E1E] via-[#1E1E1E]/90 to-transparent" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 flex flex-col items-start gap-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#D4AF37]/20 border border-[#D4AF37]/50 text-[#D4AF37] text-xs font-semibold uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Legacy of Royal Craftsmanship Since 1982</span>
          </div>

          <h1 className="font-serif font-bold text-4xl sm:text-6xl lg:text-7xl leading-tight max-w-3xl">
            Timeless Heritage <br />
            <span className="gold-gradient-text">Pure Gold & Solitaires</span>
          </h1>

          <p className="text-sm sm:text-base text-gray-300 max-w-xl leading-relaxed">
            Discover India’s finest collection of 22K temple harams, Nizam Kundan chokers, and GIA-certified solitaire diamonds. Every creation is hand-engraved with ancestral passion.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-4">
            <Link to="/products">
              <Button variant="gold" size="lg" rightIcon={<ArrowRight className="w-4 h-4" />}>
                Explore Royal Catalogue
              </Button>
            </Link>
            <Link to="/contact">
              <Button variant="outline" size="lg">
                Book Showroom Appointment
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Live Gold Rates Summary Card Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 -mt-12 relative z-20">
        <div className="bg-white border-2 border-[#D4AF37] p-6 shadow-2xl grid grid-cols-1 md:grid-cols-4 gap-6 items-center">
          <div className="md:border-r border-gray-200 md:pr-6">
            <div className="flex items-center gap-2 text-[#D4AF37] font-serif font-bold text-lg mb-1">
              <Flame className="w-5 h-5" />
              <span>Today’s Gold Rate</span>
            </div>
            <p className="text-xs text-gray-500">Live synchronized benchmark for 10g hallmarked bullion</p>
          </div>

          <div className="flex justify-between items-center bg-[#FAF9F6] p-3 border border-gray-100">
            <div>
              <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider block">24K Fine Gold</span>
              <span className="font-mono font-bold text-lg text-[#1E1E1E]">
                ₹{((pricing?.rates.find((r) => r.purity === "24K")?.ratePerGram || 7450) * 10).toLocaleString()}
              </span>
            </div>
            <span className="text-[10px] text-[#997508] bg-[#F9F5E8] px-2 py-1 font-semibold">/ 10 Grams</span>
          </div>

          <div className="flex justify-between items-center bg-[#FAF9F6] p-3 border border-gray-100">
            <div>
              <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider block">22K Ornamental Gold</span>
              <span className="font-mono font-bold text-lg text-[#1E1E1E]">
                ₹{((pricing?.rates.find((r) => r.purity === "22K")?.ratePerGram || 6830) * 10).toLocaleString()}
              </span>
            </div>
            <span className="text-[10px] text-[#997508] bg-[#F9F5E8] px-2 py-1 font-semibold">/ 10 Grams</span>
          </div>

          <div className="flex justify-between items-center bg-[#FAF9F6] p-3 border border-gray-100">
            <div>
              <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider block">18K Diamond Standard</span>
              <span className="font-mono font-bold text-lg text-[#1E1E1E]">
                ₹{((pricing?.rates.find((r) => r.purity === "18K")?.ratePerGram || 5590) * 10).toLocaleString()}
              </span>
            </div>
            <span className="text-[10px] text-[#997508] bg-[#F9F5E8] px-2 py-1 font-semibold">/ 10 Grams</span>
          </div>
        </div>
      </section>

      {/* 3. Shop By Category Bento Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-semibold text-[#997508] uppercase tracking-widest block mb-2">Curated Galleries</span>
          <h2 className="font-serif font-bold text-3xl sm:text-4xl text-[#1E1E1E]">Browse By Jewellery Category</h2>
          <p className="text-xs text-gray-500 mt-2">Explore handcrafted designs categorized by tradition and grandeur</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categoriesList.slice(0, 6).map((cat) => {
            const catImage = cat.imageUrl || cat.image || "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80";

            return (
              <Link key={cat.id} to={`/products?category=${cat.id}`} className="group block">
                <div className="relative h-72 overflow-hidden border border-gray-200 group-hover:border-[#D4AF37] transition-all">
                  <img
                    src={catImage}
                    alt={cat.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white space-y-1">
                    <span className="text-[10px] text-[#D4AF37] uppercase tracking-widest font-bold">
                      {cat.productCount || 0} Designs
                    </span>
                    <h3 className="font-serif font-bold text-xl text-white group-hover:text-[#D4AF37] transition-colors">
                      {cat.name}
                    </h3>
                    <p className="text-xs text-gray-300 line-clamp-1">{cat.description}</p>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 4. Featured Masterpiece Collection */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-xs font-semibold text-[#997508] uppercase tracking-widest block mb-1">
              Crown Jewels
            </span>
            <h2 className="font-serif font-bold text-3xl text-[#1E1E1E]">Featured Masterpieces</h2>
          </div>
          <Link to="/products?featured=true">
            <Button variant="outline" size="sm" rightIcon={<ArrowRight className="w-3.5 h-3.5" />}>
              View All Masterpieces
            </Button>
          </Link>
        </div>

        {isProductsLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((n) => (
              <ProductCardSkeleton key={n} />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredList.map((product) => {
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
              const isNew = product.newArrival ?? product.isNewArrival;

              return (
                <Card key={product.id} className="group flex flex-col justify-between">
                  <div>
                    {/* Image Banner */}
                    <div className="relative h-64 bg-gray-100 overflow-hidden">
                      <img
                        src={coverImg}
                        alt={product.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <span className="absolute top-3 left-3 bg-[#1E1E1E] text-white text-[10px] font-bold px-2 py-1 uppercase tracking-wider border border-[#D4AF37]/50">
                        {product.purity}
                      </span>
                      {isNew && (
                        <span className="absolute top-3 right-3 bg-[#D4AF37] text-white text-[10px] font-bold px-2 py-1 uppercase tracking-wider">
                          New Arrival
                        </span>
                      )}
                    </div>

                    {/* Content Details */}
                    <div className="p-5 space-y-2">
                      <span className="text-[10px] text-gray-500 uppercase tracking-widest font-semibold block">
                        {product.categoryName} • {product.code}
                      </span>
                      <h3 className="font-serif font-bold text-base text-[#1E1E1E] group-hover:text-[#D4AF37] transition-colors line-clamp-1">
                        {product.title}
                      </h3>
                      <p className="text-xs text-gray-500 line-clamp-2">{product.subtitle}</p>

                      <div className="pt-2 flex items-center justify-between text-xs text-gray-700 font-mono">
                        <span>Net Weight: <strong>{product.netWeight}g</strong></span>
                        <span>Gross: <strong>{product.grossWeight}g</strong></span>
                      </div>
                    </div>
                  </div>

                  {/* Pricing Estimate & Action */}
                  <div className="p-5 pt-0 border-t border-gray-100 mt-2 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-gray-400 block font-semibold uppercase">Est. Jewellery Value</span>
                      <span className="font-mono font-bold text-base text-[#1E1E1E]">
                        {formatINR(estimate.estimatedTotal)}
                      </span>
                    </div>
                    <Link to={`/products/${product.id}`}>
                      <Button variant="gold" size="sm">
                        Details
                      </Button>
                    </Link>
                  </div>
                </Card>
              );
            })}
          </div>
        )}
      </section>

      {/* 5. Craftsmanship & Heritage Highlight */}
      <section className="bg-[#FAF9F6] border-y border-gray-200 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <span className="text-xs font-semibold text-[#997508] uppercase tracking-widest block">
              Ancestral Technique
            </span>
            <h2 className="font-serif font-bold text-3xl sm:text-4xl text-[#1E1E1E] leading-tight">
              Four Decades of Unmatched Purity & Royal Nakashi Work
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
              Founded in 1982 by master craftsman Rajesh Jagadish, our atelier preserves age-old goldsmithing traditions. From intricate Nakashi relief carving to hand-set Syndicate Polki, each master jewel requires over 120 hours of delicate human precision.
            </p>

            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-3 text-xs text-gray-800 font-medium">
                <CheckCircle className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span>100% Computerized Karatometer Purity Testing in Every Showroom</span>
              </div>
              <div className="flex items-center gap-3 text-xs text-gray-800 font-medium">
                <CheckCircle className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span>GIA & IGI International Certification for All Solitaires</span>
              </div>
              <div className="flex items-center gap-3 text-xs text-gray-800 font-medium">
                <CheckCircle className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span>100% Transparent Price Breakdown: Metal Weight, Making Charges & GST</span>
              </div>
            </div>

            <div className="pt-4">
              <Link to="/about">
                <Button variant="gold" rightIcon={<ArrowRight className="w-4 h-4" />}>
                  Read Heritage Story
                </Button>
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <img
              src="https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80"
              alt="Goldsmith Craft"
              className="w-full h-64 object-cover border border-[#D4AF37]"
            />
            <img
              src="https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80"
              alt="Diamond Setting"
              className="w-full h-64 object-cover border border-[#D4AF37] mt-8"
            />
          </div>
        </div>
      </section>
    </div>
  );
};

import React from "react";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import {
  Gem,
  Layers,
  CircleDollarSign,
  Users,
  Plus,
  ArrowRight,
  History,
  TrendingUp,
  Clock,
} from "lucide-react";
import { Button } from "../../components/ui/Button";
import { Card } from "../../components/ui/Card";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "../../components/ui/Table";
import { Badge } from "../../components/ui/Badge";
import { LoadingSpinner } from "../../components/ui/LoadingSpinner";
import { api } from "../../lib/axios";
import { Product, Category, PricingConfig, ActivityLog, PaginatedResponse } from "../../types";
import { formatINR, calculateJewelleryPriceEstimate } from "../../lib/utils";

export const AdminDashboardPage: React.FC = () => {
  // Products
  const { data: productsData, isLoading: isProdLoading } = useQuery<any>({
    queryKey: ["products", "dashboard"],
    queryFn: async () => {
      const res = await api.get("/products?limit=5");
      return res.data;
    },
  });

  // Categories
  const { data: rawCategories } = useQuery<any>({
    queryKey: ["categories"],
    queryFn: async () => {
      const res = await api.get("/categories");
      return res.data;
    },
  });

  // Pricing
  const { data: pricing } = useQuery<PricingConfig>({
    queryKey: ["pricing"],
    queryFn: async () => {
      const res = await api.get("/pricing");
      return res.data;
    },
  });

  // Activity Logs
  const { data: rawActivityLogs } = useQuery<any>({
    queryKey: ["activity-logs"],
    queryFn: async () => {
      const res = await api.get("/activity-logs");
      return res.data;
    },
  });

  const categoriesList: Category[] = Array.isArray(rawCategories)
    ? rawCategories
    : rawCategories?.content || rawCategories?.items || rawCategories?.data || [];

  const productsList: Product[] = Array.isArray(productsData)
    ? productsData
    : productsData?.items || productsData?.content || productsData?.data || [];

  const logsList: ActivityLog[] = Array.isArray(rawActivityLogs)
    ? rawActivityLogs
    : rawActivityLogs?.content || rawActivityLogs?.items || rawActivityLogs?.data || [];

  if (isProdLoading) {
    return <LoadingSpinner label="Loading Staff Operations Dashboard..." />;
  }

  const rate22k = pricing?.rates.find((r) => r.purity === "22K")?.ratePerGram || 6830;

  return (
    <div className="space-y-8">
      {/* Top Welcome Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-semibold text-[#997508] uppercase tracking-widest block">
            Executive Summary
          </span>
          <h1 className="font-serif font-bold text-3xl text-[#1E1E1E]">Operations Dashboard</h1>
        </div>
        <div className="flex gap-3">
          <Link to="/admin/products?action=new">
            <Button variant="gold" size="sm" leftIcon={<Plus className="w-4 h-4" />}>
              Add Product
            </Button>
          </Link>
          <Link to="/admin/pricing">
            <Button variant="dark" size="sm" leftIcon={<CircleDollarSign className="w-4 h-4" />}>
              Update Bullion Rates
            </Button>
          </Link>
        </div>
      </div>

      {/* Metric Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="p-5 border-l-4 border-l-[#D4AF37]">
          <div className="flex items-center justify-between">
            <span className="text-xs text-gray-500 font-bold uppercase tracking-wider">Catalogue Items</span>
            <div className="p-2 bg-[#F9F5E8] text-[#997508]">
              <Gem className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3">
            <span className="font-mono font-bold text-3xl text-[#1E1E1E]">
              {productsData?.total || 0}
            </span>
            <p className="text-[11px] text-gray-400 mt-1">Live active catalogue designs</p>
          </div>
        </Card>

        <Card className="p-5 border-l-4 border-l-emerald-600">
          <div className="flex items-center justify-between">
            <span className="text-xs text-gray-500 font-bold uppercase tracking-wider">Today 22K Gold Rate</span>
            <div className="p-2 bg-emerald-50 text-emerald-600">
              <TrendingUp className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3">
            <span className="font-mono font-bold text-3xl text-[#1E1E1E]">
              ₹{rate22k.toLocaleString()}
            </span>
            <p className="text-[11px] text-emerald-600 mt-1 font-semibold">/ gram (₹{(rate22k * 10).toLocaleString()} per 10g)</p>
          </div>
        </Card>

        <Card className="p-5 border-l-4 border-l-blue-600">
          <div className="flex items-center justify-between">
            <span className="text-xs text-gray-500 font-bold uppercase tracking-wider">Active Galleries</span>
            <div className="p-2 bg-blue-50 text-blue-600">
              <Layers className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3">
            <span className="font-mono font-bold text-3xl text-[#1E1E1E]">
              {categoriesList.length}
            </span>
            <p className="text-[11px] text-gray-400 mt-1">Product category collections</p>
          </div>
        </Card>

        <Card className="p-5 border-l-4 border-l-purple-600">
          <div className="flex items-center justify-between">
            <span className="text-xs text-gray-500 font-bold uppercase tracking-wider">Staff Admins</span>
            <div className="p-2 bg-purple-50 text-purple-600">
              <Users className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3">
            <span className="font-mono font-bold text-3xl text-[#1E1E1E]">2</span>
            <p className="text-[11px] text-gray-400 mt-1">Authenticated staff accounts</p>
          </div>
        </Card>
      </div>

      {/* Main Grid: Recent Products + Activity Logs */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Products (2 cols) */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-serif font-bold text-xl text-[#1E1E1E]">Recent Catalogue Creations</h3>
            <Link to="/admin/products" className="text-xs text-[#997508] font-bold hover:underline flex items-center gap-1">
              <span>View Full Management</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Design Code</TableHead>
                <TableHead>Title</TableHead>
                <TableHead>Purity</TableHead>
                <TableHead>Net Wt.</TableHead>
                <TableHead>Est. Price</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {productsList.map((prod) => {
                const est = calculateJewelleryPriceEstimate(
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
                    <TableCell className="font-mono font-bold text-[#1E1E1E]">{prod.code}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <img src={coverImg} alt={prod.title} className="w-9 h-9 object-cover border border-gray-200" />
                        <div>
                          <p className="font-semibold text-xs text-[#1E1E1E]">{prod.title}</p>
                          <span className="text-[10px] text-gray-400">{prod.categoryName}</span>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="gold" size="sm">{prod.purity}</Badge>
                    </TableCell>
                    <TableCell className="font-mono">{prod.netWeight}g</TableCell>
                    <TableCell className="font-mono font-bold text-[#1E1E1E]">
                      {formatINR(est.estimatedTotal)}
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>

        {/* Activity Feed (1 col) */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-serif font-bold text-xl text-[#1E1E1E]">Recent Audit Feed</h3>
            <Link to="/admin/activity-logs" className="text-xs text-[#997508] font-bold hover:underline">
              Logs →
            </Link>
          </div>

          <div className="bg-white border border-gray-200 divide-y divide-gray-100 p-2">
            {logsList.slice(0, 5).map((log) => (
              <div key={log.id} className="p-3 space-y-1">
                <div className="flex items-center justify-between text-[10px] text-gray-500">
                  <span className="font-semibold text-[#1E1E1E]">{log.adminName}</span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3 text-gray-400" />
                    {new Date(log.timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                  </span>
                </div>
                <p className="text-xs text-gray-800 font-medium">{log.details}</p>
                <Badge variant="outline" size="sm" className="text-[9px] text-gray-500">
                  {log.action}
                </Badge>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

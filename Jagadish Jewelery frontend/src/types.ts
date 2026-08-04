export type GoldPurity = "24K" | "22K" | "18K" | "14K" | "Silver" | "Platinum" | "999 Fine";
export type MetalType = "Yellow Gold" | "Rose Gold" | "White Gold" | "Platinum" | "Silver";
export type MakingChargeType = "percentage" | "fixed_per_gram";
export type AdminRole = "SUPER_ADMIN" | "CATALOGUE_MANAGER" | "VIEWER";

export interface Product {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  categoryId: string;
  categoryName: string;
  purity: GoldPurity;
  metal: MetalType;
  grossWeight: number; // in grams
  netWeight: number; // in grams
  gemstoneWeight: number; // in grams/carats
  gemstoneDetails: string;
  makingChargesType: MakingChargeType;
  makingChargeValue: number;
  isFeatured: boolean;
  isNewArrival: boolean;
  inStock: boolean;
  images: string[];
  primaryImageIndex: number;
  description: string;
  tags: string[];
  createdAt: string;
  updatedAt: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  productCount: number;
  displayOrder: number;
}

export interface PricingRate {
  id: string;
  metalType: string;
  purity: GoldPurity;
  ratePerGram: number;
  currency: string;
  lastUpdated: string;
  updatedBy: string;
}

export interface PricingConfig {
  rates: PricingRate[];
  defaultMakingChargePercent: number;
  gstPercent: number;
  lastUpdated: string;
}

export interface ShopInfo {
  name: string;
  tagline: string;
  address: string;
  phone: string;
  altPhone: string;
  email: string;
  whatsapp: string;
  workingHours: string;
  googleMapsEmbedUrl: string;
  showroomFeatures: string[];
  instagramUrl: string;
  facebookUrl: string;
  createdYear: number;
}

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: AdminRole;
  avatar: string;
  status: "active" | "inactive";
  lastLogin: string;
}

export interface ActivityLog {
  id: string;
  adminId: string;
  adminName: string;
  action: string;
  entityType?: string;
  details: string;
  timestamp: string;
  ipAddress: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface AuthResponse {
  user: AdminUser;
  accessToken: string;
  refreshToken: string;
}

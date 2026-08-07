export type Purity = "K24" | "K22" | "K18" | "K14" | "SILVER_999" | "SILVER_925" | "24K" | "22K" | "18K" | "14K" | "Silver" | "Platinum" | "999 Fine";
export type GoldPurity = Purity; // Alias for backward compatibility

export type MetalType = "GOLD" | "SILVER" | "PLATINUM" | "DIAMOND" | "Yellow Gold" | "Rose Gold" | "White Gold" | "Platinum" | "Silver";

export type MakingChargeType = "PERCENTAGE" | "FIXED" | "percentage" | "fixed_per_gram";

export type Role = "SUPER_ADMIN" | "CATALOGUE_MANAGER" | "VIEWER";
export type AdminRole = Role; // Alias for backward compatibility

export type AdminStatus = "ACTIVE" | "INACTIVE" | "DELETED" | "active" | "inactive";

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  imageUrl?: string;
  image?: string; // Compatibility alias
  productCount?: number;
  displayOrder: number;
  active?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface Product {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  categoryId: string;
  categoryName?: string;
  purity: Purity;
  metal: MetalType;
  grossWeight: number; // in grams
  netWeight: number; // in grams
  gemstoneWeight: number; // in grams/carats
  gemstoneDetails: string;
  makingChargeType?: MakingChargeType;
  makingChargesType?: MakingChargeType; // Compatibility alias
  makingChargeValue: number;
  featured?: boolean;
  isFeatured?: boolean; // Compatibility alias
  newArrival?: boolean;
  isNewArrival?: boolean; // Compatibility alias
  inStock: boolean;
  imageUrls?: string[];
  images?: string[]; // Compatibility alias
  primaryImageUrl?: string;
  primaryImageIndex: number;
  description: string;
  tags: string[];
  createdAt: string;
  updatedAt: string;
}

export interface PricingRate {
  id?: string;
  metalType: MetalType;
  purity: Purity;
  ratePerGram: number;
  currency: string;
  lastUpdated?: string;
  updatedBy?: string;
}

export interface PricingConfig {
  rates: PricingRate[];
  defaultMakingChargePercent: number;
  gstPercent: number;
  currency?: string;
  lastUpdated: string;
}

export interface ShopInfo {
  id?: string;
  name: string;
  tagline: string;
  address: string;
  phone: string;
  altPhone?: string | null;
  email: string;
  whatsapp: string;
  workingHours: string;
  googleMapsEmbedUrl: string;
  showroomFeatures: string[];
  instagramUrl: string;
  facebookUrl: string;
  createdYear: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatarUrl?: string | null;
  avatar?: string; // Compatibility alias
  status: AdminStatus;
  lastLoginAt?: string | null;
  lastLogin?: string; // Compatibility alias
}

export interface ActivityLog {
  id: string;
  performedById?: string;
  performedByName?: string;
  adminId?: string; // Compatibility alias
  adminName?: string; // Compatibility alias
  action: string;
  entityType?: string;
  targetEntityId?: string;
  title?: string;
  details?: string;
  description?: string;
  timestamp?: string; // Compatibility alias
  ipAddress: string;
  createdAt?: string;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface SpringPaginatedResponse<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  size: number;
  number: number;
}

export interface AuthResponse {
  user: AdminUser;
  accessToken: string;
  refreshToken: string;
}

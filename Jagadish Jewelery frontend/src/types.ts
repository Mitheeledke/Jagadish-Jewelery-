export type Purity = "K24" | "K22" | "K18" | "K14" | "SILVER_999" | "SILVER_925";

export type MetalType = "GOLD" | "SILVER" | "PLATINUM" | "DIAMOND";

export type MakingChargeType = "PERCENTAGE" | "FIXED";

export type Role = "SUPER_ADMIN" | "CATALOGUE_MANAGER" | "VIEWER";
export type AdminRole = Role; // Alias for backward compatibility

export type AdminStatus = "ACTIVE" | "INACTIVE" | "DELETED";
export type EntityType = "AUTH" | "ADMIN" | "CATEGORY" | "PRODUCT" | "PRICING" | "SHOP_INFO";
export type ActivityAction =
  | "LOGIN"
  | "LOGOUT"
  | "REFRESH_TOKEN"
  | "CREATE_ADMIN"
  | "UPDATE_ADMIN"
  | "DELETE_ADMIN"
  | "CREATE_CATEGORY"
  | "UPDATE_CATEGORY"
  | "DELETE_CATEGORY"
  | "CREATE_PRODUCT"
  | "UPDATE_PRODUCT"
  | "DELETE_PRODUCT"
  | "UPDATE_PRICING"
  | "UPDATE_SHOP_INFO";

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  imageUrl?: string;
  image?: string; // alias from mock API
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
  makingChargesType?: MakingChargeType; // alias from mock API
  makingChargeValue: number;
  featured: boolean;
  isFeatured?: boolean; // alias from mock API
  newArrival: boolean;
  isNewArrival?: boolean; // alias from mock API
  inStock: boolean;
  imageUrls?: string[];
  images?: string[]; // alias from mock API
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
  status: AdminStatus;
  lastLoginAt?: string | null;
}

export interface ActivityLog {
  id: string;
  performedById?: string;
  performedByName?: string;
  adminName?: string; // alias from mock API
  action: ActivityAction;
  entityType?: EntityType;
  targetEntityId?: string;
  title?: string;
  details?: string;
  description?: string;
  ipAddress: string;
  createdAt?: string;
  timestamp?: string; // alias from mock API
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

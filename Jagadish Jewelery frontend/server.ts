import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));

// Standard API Response Helper
function sendSuccess(res: express.Response, data: any = null, message: string = "Success", status: number = 200) {
  return res.status(status).json({
    success: true,
    message,
    data,
  });
}

function sendError(res: express.Response, message: string = "Error occurred", status: number = 400, data: any = null) {
  return res.status(status).json({
    success: false,
    message,
    data,
  });
}

// In-Memory Data Store compliant with Jagadish Jewellers Backend API Spec
let pricingData = {
  rates: [
    { id: "11111111-1111-1111-1111-111111111101", metalType: "GOLD", purity: "K24", ratePerGram: 7450, currency: "INR", updatedBy: "admin@jagadishjewellers.com", lastUpdated: new Date().toISOString() },
    { id: "11111111-1111-1111-1111-111111111102", metalType: "GOLD", purity: "K22", ratePerGram: 6830, currency: "INR", updatedBy: "admin@jagadishjewellers.com", lastUpdated: new Date().toISOString() },
    { id: "11111111-1111-1111-1111-111111111103", metalType: "GOLD", purity: "K18", ratePerGram: 5590, currency: "INR", updatedBy: "admin@jagadishjewellers.com", lastUpdated: new Date().toISOString() },
    { id: "11111111-1111-1111-1111-111111111104", metalType: "GOLD", purity: "K14", ratePerGram: 4350, currency: "INR", updatedBy: "admin@jagadishjewellers.com", lastUpdated: new Date().toISOString() },
    { id: "11111111-1111-1111-1111-111111111105", metalType: "SILVER", purity: "SILVER_999", ratePerGram: 92, currency: "INR", updatedBy: "admin@jagadishjewellers.com", lastUpdated: new Date().toISOString() },
    { id: "11111111-1111-1111-1111-111111111106", metalType: "SILVER", purity: "SILVER_925", ratePerGram: 88, currency: "INR", updatedBy: "admin@jagadishjewellers.com", lastUpdated: new Date().toISOString() }
  ],
  defaultMakingChargePercent: 12,
  gstPercent: 3,
  currency: "INR",
  lastUpdated: new Date().toISOString()
};

let shopInfoData = {
  id: "shop-001",
  name: "Jagadish Jewellers",
  tagline: "Legacy of Royal Craftsmanship & Purity Since 1982",
  address: "Flagship Showroom: 104 Heritage Jewel Plaza, M.G. Road, Fort, Mumbai - 400001",
  phone: "+91 22 2847 9000",
  altPhone: "+91 22 2847 9001",
  email: "info@jagadishjewellers.com",
  whatsapp: "+91 98200 12345",
  workingHours: "10:00 AM - 8:00 PM",
  googleMapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3773.9142!2d72.8310!3d18.9280!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTjCsDU1JzQwLjgiTiA3MsKwNDknNTEuNiJF!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin",
  showroomFeatures: [
    "Private VIP Bridal Suite",
    "Live Computerized Karatometer Testing",
    "Certified Diamond Gemologists On-Site",
    "Custom Heritage Bespoke Orders",
    "Valet Parking & Secure Vault Access"
  ],
  instagramUrl: "https://instagram.com/jagadishjewellers",
  facebookUrl: "https://facebook.com/jagadishjewellers",
  createdYear: 1982,
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString()
};

let categoriesData = [
  {
    id: "22222222-2222-2222-2222-222222222201",
    name: "Wedding Collections",
    slug: "wedding-collections",
    description: "Royal temple creations, Kundan chokers, and bridal sets.",
    imageUrl: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80",
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80",
    displayOrder: 1,
    active: true,
    productCount: 12,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: "22222222-2222-2222-2222-222222222202",
    name: "Bangles & Kadas",
    slug: "bangles-kadas",
    description: "Exquisite 22K gold bangles, handcrafted bridal kadas, and diamond bracelets.",
    imageUrl: "https://images.unsplash.com/photo-1611591475193-4330590c29bc?auto=format&fit=crop&w=800&q=80",
    image: "https://images.unsplash.com/photo-1611591475193-4330590c29bc?auto=format&fit=crop&w=800&q=80",
    displayOrder: 2,
    active: true,
    productCount: 8,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: "22222222-2222-2222-2222-222222222203",
    name: "Rings & Solitaires",
    slug: "rings-solitaires",
    description: "Certified solitaire engagement rings, antique gold cocktail rings, and band rings.",
    imageUrl: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80",
    image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80",
    displayOrder: 3,
    active: true,
    productCount: 15,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: "22222222-2222-2222-2222-222222222204",
    name: "Earrings & Jhumkas",
    slug: "earrings-jhumkas",
    description: "Traditional antique jhumkas, chandelier drops, and everyday diamond studs.",
    imageUrl: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80",
    image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80",
    displayOrder: 4,
    active: true,
    productCount: 10,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: "22222222-2222-2222-2222-222222222205",
    name: "Bridal Sets",
    slug: "bridal-sets",
    description: "Complete royal bridal jewellery sets designed for timeless wedding splendor.",
    imageUrl: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=800&q=80",
    image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=800&q=80",
    displayOrder: 5,
    active: true,
    productCount: 6,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: "22222222-2222-2222-2222-222222222206",
    name: "Mangalsutras",
    slug: "mangalsutras",
    description: "Modern minimalist and heritage traditional gold and diamond mangalsutras.",
    imageUrl: "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=800&q=80",
    image: "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=800&q=80",
    displayOrder: 6,
    active: true,
    productCount: 7,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
];

let productsData = [
  {
    id: "33333333-3333-3333-3333-333333333301",
    code: "P-1001",
    title: "Royal Temple Lakshmi Antique Gold Necklace",
    subtitle: "22K Antique Finish Gold with Ruby & Emerald Stones",
    categoryId: "22222222-2222-2222-2222-222222222201",
    categoryName: "Wedding Collections",
    purity: "K22",
    metal: "GOLD",
    grossWeight: 58.4,
    netWeight: 52.1,
    gemstoneWeight: 6.3,
    gemstoneDetails: "Uncut Burmese Rubies (3.2 cts) & Emerald Accents (3.1 cts)",
    makingChargeType: "PERCENTAGE",
    makingChargesType: "percentage",
    makingChargeValue: 14,
    featured: true,
    isFeatured: true,
    newArrival: true,
    isNewArrival: true,
    inStock: true,
    primaryImageIndex: 0,
    primaryImageUrl: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1200&q=80",
    imageUrls: [
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1200&q=80"
    ],
    images: [
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "An awe-inspiring heritage temple necklace depicting Goddess Lakshmi nestled among hand-engraved peacock motifs. Crafted in hallmarked 22K antique gold finish with authentic gemstone embellishments.",
    tags: ["Bridal", "Temple Jewellery", "Antique", "22K", "Lakshmi"],
    createdAt: new Date(Date.now() - 86400000 * 5).toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: "33333333-3333-3333-3333-333333333302",
    code: "P-1002",
    title: "Empress Solitaire Diamond Ring",
    subtitle: "18K White Gold with 1.5 Carat Certified VVS1 Solitaire",
    categoryId: "22222222-2222-2222-2222-222222222203",
    categoryName: "Rings & Solitaires",
    purity: "K18",
    metal: "DIAMOND",
    grossWeight: 6.8,
    netWeight: 6.5,
    gemstoneWeight: 0.3,
    gemstoneDetails: "GIA Certified 1.50 Ct Solitaire Diamond (E Color, VVS1 Clarity, Excellent Cut)",
    makingChargeType: "FIXED",
    makingChargesType: "fixed_per_gram",
    makingChargeValue: 850,
    featured: true,
    isFeatured: true,
    newArrival: false,
    isNewArrival: false,
    inStock: true,
    primaryImageIndex: 0,
    primaryImageUrl: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=1200&q=80",
    imageUrls: [
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=1200&q=80"
    ],
    images: [
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "Exquisite 18K white gold engagement ring showcasing a brilliant round solitaire held by a sleek four-prong crown setting with delicate pavé side stones.",
    tags: ["Solitaire", "Engagement Ring", "18K White Gold", "GIA Certified"],
    createdAt: new Date(Date.now() - 86400000 * 12).toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: "33333333-3333-3333-3333-333333333303",
    code: "P-1003",
    title: "Heritage Elephant Motif Antique Kadas (Pair)",
    subtitle: "Handcrafted 22K Gold Bangle Pair with Nakashi Work",
    categoryId: "22222222-2222-2222-2222-222222222202",
    categoryName: "Bangles & Kadas",
    purity: "K22",
    metal: "GOLD",
    grossWeight: 72.0,
    netWeight: 72.0,
    gemstoneWeight: 0,
    gemstoneDetails: "Pure 22K Solid Gold - No Synthetic Stones",
    makingChargeType: "PERCENTAGE",
    makingChargesType: "percentage",
    makingChargeValue: 12,
    featured: true,
    isFeatured: true,
    newArrival: true,
    isNewArrival: true,
    inStock: true,
    primaryImageIndex: 0,
    primaryImageUrl: "https://images.unsplash.com/photo-1611591475193-4330590c29bc?auto=format&fit=crop&w=1200&q=80",
    imageUrls: [
      "https://images.unsplash.com/photo-1611591475193-4330590c29bc?auto=format&fit=crop&w=1200&q=80"
    ],
    images: [
      "https://images.unsplash.com/photo-1611591475193-4330590c29bc?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "A pair of heavy bridal kadas featuring detailed elephant head finials and intricate floral Nakashi relief work. Designed with a secure screw lock mechanism.",
    tags: ["Bangles", "Kada", "22K Gold", "Bridal", "Nakashi"],
    createdAt: new Date(Date.now() - 86400000 * 3).toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: "33333333-3333-3333-3333-333333333304",
    code: "P-1004",
    title: "Maharani Kundan & Pearl Jhumkas",
    subtitle: "22K Gold Jhumka Earrings with Uncut Diamonds & Pearls",
    categoryId: "22222222-2222-2222-2222-222222222204",
    categoryName: "Earrings & Jhumkas",
    purity: "K22",
    metal: "GOLD",
    grossWeight: 34.2,
    netWeight: 29.8,
    gemstoneWeight: 4.4,
    gemstoneDetails: "Kundan Polki Stones & Natural South Sea Pearl Droplets",
    makingChargeType: "PERCENTAGE",
    makingChargesType: "percentage",
    makingChargeValue: 15,
    featured: false,
    isFeatured: false,
    newArrival: true,
    isNewArrival: true,
    inStock: true,
    primaryImageIndex: 0,
    primaryImageUrl: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=1200&q=80",
    imageUrls: [
      "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=1200&q=80"
    ],
    images: [
      "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "Graceful three-tier heritage jhumka earrings featuring traditional Kundan settings surrounded by delicate South Sea pearl tassels.",
    tags: ["Jhumka", "Kundan", "Pearl", "22K Gold", "Traditional"],
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: "33333333-3333-3333-3333-333333333305",
    code: "P-1005",
    title: "Grand Royal Nizam Polki Bridal Jewellery Set",
    subtitle: "Complete Bridal Suite: Choker, Long Haram, Earrings & Maang Tikka",
    categoryId: "22222222-2222-2222-2222-222222222205",
    categoryName: "Bridal Sets",
    purity: "K22",
    metal: "GOLD",
    grossWeight: 210.5,
    netWeight: 178.0,
    gemstoneWeight: 32.5,
    gemstoneDetails: "Syndicate Polki Uncut Diamonds, Colombian Emeralds & Basra Pearls",
    makingChargeType: "PERCENTAGE",
    makingChargesType: "percentage",
    makingChargeValue: 16,
    featured: true,
    isFeatured: true,
    newArrival: false,
    isNewArrival: false,
    inStock: true,
    primaryImageIndex: 0,
    primaryImageUrl: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1200&q=80",
    imageUrls: [
      "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1200&q=80"
    ],
    images: [
      "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "The crown jewel of our bridal gallery. A grand Nizam heirloom polki set comprising a choker necklace, a long emerald-beaded haram, matching chandelier jhumkas, and a delicate maang tikka.",
    tags: ["Bridal Set", "Polki", "Emerald", "Royal", "Nizam"],
    createdAt: new Date(Date.now() - 86400000 * 20).toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: "33333333-3333-3333-3333-333333333306",
    code: "P-1006",
    title: "Contemporary Diamond Pendant Mangalsutra",
    subtitle: "18K Rose Gold with Black Bead Chain & VVS Diamond Motif",
    categoryId: "22222222-2222-2222-2222-222222222206",
    categoryName: "Mangalsutras",
    purity: "K18",
    metal: "GOLD",
    grossWeight: 14.2,
    netWeight: 13.5,
    gemstoneWeight: 0.7,
    gemstoneDetails: "0.85 Ct VVS-EF Diamond Accents in Floral Infinity Cluster",
    makingChargeType: "FIXED",
    makingChargesType: "fixed_per_gram",
    makingChargeValue: 700,
    featured: false,
    isFeatured: false,
    newArrival: true,
    isNewArrival: true,
    inStock: true,
    primaryImageIndex: 0,
    primaryImageUrl: "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=1200&q=80",
    imageUrls: [
      "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=1200&q=80"
    ],
    images: [
      "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "Designed for the modern woman who cherishes tradition with elegance. Features a refined infinity diamond pendant attached to a sleek dual-strand black bead chain.",
    tags: ["Mangalsutra", "Diamond", "Rose Gold", "Modern"],
    createdAt: new Date(Date.now() - 86400000 * 1).toISOString(),
    updatedAt: new Date().toISOString()
  }
];

let adminsData = [
  {
    id: "44444444-4444-4444-4444-444444444401",
    name: "Rajesh Jagadish",
    email: "admin@jagadishjewellers.com",
    role: "SUPER_ADMIN",
    status: "ACTIVE",
    avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
    lastLoginAt: new Date().toISOString(),
    lastLogin: new Date().toISOString()
  },
  {
    id: "44444444-4444-4444-4444-444444444402",
    name: "Priya Sharma",
    email: "catalogue@jagadishjewellers.com",
    role: "CATALOGUE_MANAGER",
    status: "ACTIVE",
    avatarUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80",
    lastLoginAt: new Date(Date.now() - 3600000 * 4).toISOString(),
    lastLogin: new Date(Date.now() - 3600000 * 4).toISOString()
  }
];

let activityLogsData = [
  {
    id: "55555555-5555-5555-5555-555555555501",
    performedById: "44444444-4444-4444-4444-444444444401",
    performedByName: "Rajesh Jagadish",
    adminId: "44444444-4444-4444-4444-444444444401",
    adminName: "Rajesh Jagadish",
    action: "UPDATE_GOLD_RATE",
    entityType: "PRICING",
    targetEntityId: "pricing-001",
    title: "Gold Rate Updated",
    description: "Updated 22K Gold Rate to ₹6,830/g and 24K to ₹7,450/g",
    details: "Updated 22K Gold Rate to ₹6,830/g and 24K to ₹7,450/g",
    ipAddress: "103.21.124.8",
    createdAt: new Date(Date.now() - 1800000).toISOString(),
    timestamp: new Date(Date.now() - 1800000).toISOString()
  },
  {
    id: "55555555-5555-5555-5555-555555555502",
    performedById: "44444444-4444-4444-4444-444444444402",
    performedByName: "Priya Sharma",
    adminId: "44444444-4444-4444-4444-444444444402",
    adminName: "Priya Sharma",
    action: "CREATE_PRODUCT",
    entityType: "PRODUCT",
    targetEntityId: "33333333-3333-3333-3333-333333333306",
    title: "Product Created",
    description: "Added new product 'Contemporary Diamond Pendant Mangalsutra' (P-1006)",
    details: "Added new product 'Contemporary Diamond Pendant Mangalsutra' (P-1006)",
    ipAddress: "103.21.124.12",
    createdAt: new Date(Date.now() - 7200000).toISOString(),
    timestamp: new Date(Date.now() - 7200000).toISOString()
  },
  {
    id: "55555555-5555-5555-5555-555555555503",
    performedById: "44444444-4444-4444-4444-444444444401",
    performedByName: "Rajesh Jagadish",
    adminId: "44444444-4444-4444-4444-444444444401",
    adminName: "Rajesh Jagadish",
    action: "LOGIN",
    entityType: "AUTH",
    targetEntityId: "44444444-4444-4444-4444-444444444401",
    title: "Admin Login",
    description: "Admin session authenticated successfully via JWT",
    details: "Admin session authenticated successfully via JWT",
    ipAddress: "103.21.124.8",
    createdAt: new Date(Date.now() - 86400000).toISOString(),
    timestamp: new Date(Date.now() - 86400000).toISOString()
  }
];

// Gemini Client Setup
function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is required in environment");
  }
  return new GoogleGenAI({ apiKey });
}

// REST API Router under /api/v1
const api = express.Router();

function logActivity(performedByName: string, action: string, description: string, entityType: string = "GENERAL", ip: string = "127.0.0.1") {
  activityLogsData.unshift({
    id: `55555555-5555-5555-5555-${Date.now().toString().slice(-12)}`,
    performedById: "44444444-4444-4444-4444-444444444401",
    performedByName,
    adminId: "44444444-4444-4444-4444-444444444401",
    adminName: performedByName,
    action,
    entityType,
    targetEntityId: "sys-001",
    title: `${action.replace(/_/g, " ")}`,
    description,
    details: description,
    ipAddress: ip,
    createdAt: new Date().toISOString(),
    timestamp: new Date().toISOString()
  });
}

// -------------------------------------------------------------
// 1) Auth APIs
// -------------------------------------------------------------
api.post("/auth/login", (req, res) => {
  const { email, password } = req.body;
  const admin = adminsData.find(a => a.email.toLowerCase() === email?.toLowerCase());
  
  if (!admin || (password !== "secret123" && password !== "admin123" && password !== "yourPassword")) {
    // Demo fallback for default credentials
    if ((email === "admin@example.com" || email === "admin@jagadishjewellers.com" || email === "catalogue@jagadishjewellers.com") && (password === "secret123" || password === "admin123" || password === "yourPassword")) {
      // Allowed
    } else {
      return sendError(res, "Invalid email or password", 401);
    }
  }

  const selectedUser = admin || adminsData[0];
  selectedUser.lastLoginAt = new Date().toISOString();
  selectedUser.lastLogin = selectedUser.lastLoginAt;

  logActivity(selectedUser.name, "LOGIN", "Authenticated successfully", "AUTH", req.ip);

  return sendSuccess(res, {
    user: selectedUser,
    accessToken: `jj_jwt_access_${Date.now()}_${selectedUser.id}`,
    refreshToken: `jj_jwt_refresh_${Date.now()}_${selectedUser.id}`
  }, "Login successful");
});

api.post("/auth/refresh", (req, res) => {
  const { refreshToken } = req.body;
  if (!refreshToken) {
    return sendError(res, "Refresh token is required", 400);
  }

  return sendSuccess(res, {
    user: adminsData[0],
    accessToken: `new-jwt-access-token-${Date.now()}`,
    refreshToken: `new-jwt-refresh-token-${Date.now()}`
  }, "Token refreshed successfully");
});

api.post("/auth/logout", (req, res) => {
  return sendSuccess(res, null, "Logged out successfully");
});

api.get("/auth/me", (req, res) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return sendError(res, "Unauthorized token", 401);
  }
  return sendSuccess(res, { user: adminsData[0] }, "User profile fetched");
});

// -------------------------------------------------------------
// 2) Admins APIs
// -------------------------------------------------------------
api.get("/admins", (req, res) => {
  return sendSuccess(res, adminsData, "Admins fetched successfully");
});

api.get("/admins/:id", (req, res) => {
  const admin = adminsData.find(a => a.id === req.params.id);
  if (!admin) return sendError(res, "Admin not found", 404);
  return sendSuccess(res, admin, "Admin fetched successfully");
});

api.post("/admins", (req, res) => {
  const { name, email, password, role } = req.body;
  if (!name || !email) {
    return sendError(res, "Name and email are required", 400);
  }

  const newAdmin = {
    id: `44444444-4444-4444-4444-${Date.now().toString().slice(-12)}`,
    name,
    email,
    role: role || "CATALOGUE_MANAGER",
    status: "ACTIVE",
    avatarUrl: req.body.avatarUrl || req.body.avatar || null,
    avatar: req.body.avatarUrl || req.body.avatar || null,
    lastLoginAt: null,
    lastLogin: null
  };

  adminsData.push(newAdmin);
  logActivity("Rajesh Jagadish", "CREATE_ADMIN", `Created admin ${newAdmin.name}`, "ADMIN", req.ip);
  return sendSuccess(res, newAdmin, "Admin created successfully", 201);
});

api.put("/admins/:id", (req, res) => {
  const index = adminsData.findIndex(a => a.id === req.params.id);
  if (index === -1) return sendError(res, "Admin not found", 404);

  adminsData[index] = {
    ...adminsData[index],
    ...req.body,
    avatarUrl: req.body.avatarUrl || req.body.avatar || adminsData[index].avatarUrl,
    avatar: req.body.avatarUrl || req.body.avatar || adminsData[index].avatar
  };

  logActivity("Rajesh Jagadish", "UPDATE_ADMIN", `Updated admin ${adminsData[index].name}`, "ADMIN", req.ip);
  return sendSuccess(res, adminsData[index], "Admin updated successfully");
});

api.delete("/admins/:id", (req, res) => {
  const index = adminsData.findIndex(a => a.id === req.params.id);
  if (index === -1) return sendError(res, "Admin not found", 404);

  const deleted = adminsData.splice(index, 1)[0];
  logActivity("Rajesh Jagadish", "DELETE_ADMIN", `Deleted admin ${deleted.name}`, "ADMIN", req.ip);
  return sendSuccess(res, null, "Admin deleted successfully");
});

// -------------------------------------------------------------
// 3) Categories APIs
// -------------------------------------------------------------
api.get("/categories", (req, res) => {
  return sendSuccess(res, categoriesData, "Categories fetched successfully");
});

api.get("/categories/active", (req, res) => {
  const activeCategories = categoriesData.filter(c => c.active !== false);
  return sendSuccess(res, activeCategories, "Active categories fetched successfully");
});

api.get("/categories/slug/:slug", (req, res) => {
  const category = categoriesData.find(c => c.slug.toLowerCase() === req.params.slug.toLowerCase());
  if (!category) return sendError(res, "Category not found", 404);
  return sendSuccess(res, category, "Category fetched successfully");
});

api.get("/categories/:categoryId", (req, res) => {
  const category = categoriesData.find(c => c.id === req.params.categoryId);
  if (!category) return sendError(res, "Category not found", 404);
  return sendSuccess(res, category, "Category fetched successfully");
});

api.post("/categories", (req, res) => {
  const { name, description, imageUrl, image, displayOrder, active } = req.body;
  if (!name) return sendError(res, "Category name is required", 400);

  const img = imageUrl || image || "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80";
  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-");

  const newCat = {
    id: `22222222-2222-2222-2222-${Date.now().toString().slice(-12)}`,
    name,
    slug,
    description: description || "",
    imageUrl: img,
    image: img,
    displayOrder: displayOrder !== undefined ? Number(displayOrder) : categoriesData.length + 1,
    active: active !== undefined ? Boolean(active) : true,
    productCount: 0,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  categoriesData.push(newCat);
  logActivity("Priya Sharma", "CREATE_CATEGORY", `Created category ${newCat.name}`, "CATEGORY", req.ip);
  return sendSuccess(res, newCat, "Category created successfully", 201);
});

api.put("/categories/:categoryId", (req, res) => {
  const index = categoriesData.findIndex(c => c.id === req.params.categoryId);
  if (index === -1) return sendError(res, "Category not found", 404);

  const img = req.body.imageUrl || req.body.image || categoriesData[index].imageUrl;

  categoriesData[index] = {
    ...categoriesData[index],
    ...req.body,
    imageUrl: img,
    image: img,
    slug: req.body.name ? req.body.name.toLowerCase().replace(/[^a-z0-9]+/g, "-") : categoriesData[index].slug,
    updatedAt: new Date().toISOString()
  };

  logActivity("Priya Sharma", "UPDATE_CATEGORY", `Updated category ${categoriesData[index].name}`, "CATEGORY", req.ip);
  return sendSuccess(res, categoriesData[index], "Category updated successfully");
});

api.patch("/categories/:categoryId/status", (req, res) => {
  const index = categoriesData.findIndex(c => c.id === req.params.categoryId);
  if (index === -1) return sendError(res, "Category not found", 404);

  const active = req.query.active === "true" || req.body.active === true;
  categoriesData[index].active = active;
  categoriesData[index].updatedAt = new Date().toISOString();

  logActivity("Priya Sharma", "UPDATE_CATEGORY_STATUS", `Updated status for category ${categoriesData[index].name}`, "CATEGORY", req.ip);
  return sendSuccess(res, categoriesData[index], "Category status updated");
});

api.delete("/categories/:categoryId", (req, res) => {
  const index = categoriesData.findIndex(c => c.id === req.params.categoryId);
  if (index === -1) return sendError(res, "Category not found", 404);

  const deleted = categoriesData.splice(index, 1)[0];
  logActivity("Priya Sharma", "DELETE_CATEGORY", `Deleted category ${deleted.name}`, "CATEGORY", req.ip);
  return sendSuccess(res, null, "Category deleted successfully");
});

// -------------------------------------------------------------
// 4) Products APIs
// -------------------------------------------------------------
api.get("/products", (req, res) => {
  let filtered = [...productsData];
  const { search, categoryId, category, purity, metal, minWeight, maxWeight, featured, newArrival, inStock, page = "0", limit = "10", sort } = req.query as Record<string, string>;

  if (search) {
    const q = search.toLowerCase();
    filtered = filtered.filter(p =>
      p.title.toLowerCase().includes(q) ||
      p.code.toLowerCase().includes(q) ||
      (p.subtitle && p.subtitle.toLowerCase().includes(q)) ||
      (p.description && p.description.toLowerCase().includes(q)) ||
      p.tags.some(t => t.toLowerCase().includes(q))
    );
  }

  const selectedCat = categoryId || category;
  if (selectedCat && selectedCat !== "all") {
    filtered = filtered.filter(p => p.categoryId === selectedCat || (p.categoryName && p.categoryName.toLowerCase() === selectedCat.toLowerCase()));
  }

  if (purity && purity !== "all") {
    filtered = filtered.filter(p => p.purity === purity || p.purity.toUpperCase().includes(purity.toUpperCase()));
  }

  if (metal && metal !== "all") {
    filtered = filtered.filter(p => p.metal.toUpperCase() === metal.toUpperCase() || p.metal.toLowerCase().includes(metal.toLowerCase()));
  }

  if (featured === "true") {
    filtered = filtered.filter(p => p.featured || p.isFeatured);
  }

  if (newArrival === "true") {
    filtered = filtered.filter(p => p.newArrival || p.isNewArrival);
  }

  if (inStock === "true") {
    filtered = filtered.filter(p => p.inStock);
  }

  if (minWeight) {
    filtered = filtered.filter(p => p.netWeight >= parseFloat(minWeight));
  }

  if (maxWeight) {
    filtered = filtered.filter(p => p.netWeight <= parseFloat(maxWeight));
  }

  // Sorting
  if (sort === "newest" || sort === "createdAt,DESC") {
    filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  } else if (sort === "weight_desc") {
    filtered.sort((a, b) => b.netWeight - a.netWeight);
  } else if (sort === "weight_asc") {
    filtered.sort((a, b) => a.netWeight - b.netWeight);
  } else if (sort === "title") {
    filtered.sort((a, b) => a.title.localeCompare(b.title));
  }

  const p = Math.max(0, parseInt(page, 10) || 0);
  const l = Math.max(1, parseInt(limit, 10) || 10);
  const total = filtered.length;
  
  // Support both 0-indexed and 1-indexed pagination query params
  const pageStr = String(req.query.page || "");
  const actualPageIndex = (parseInt(pageStr, 10) > 0 && !pageStr.startsWith("0")) ? p - 1 : p;
  const startIndex = actualPageIndex * l;
  const items = filtered.slice(startIndex, startIndex + l);

  return sendSuccess(res, {
    items,
    total,
    page: actualPageIndex,
    limit: l,
    totalPages: Math.ceil(total / l) || 1
  }, "Products fetched successfully");
});

api.get("/products/:productId", (req, res) => {
  const prod = productsData.find(p => p.id === req.params.productId || p.code === req.params.productId);
  if (!prod) return sendError(res, "Product not found", 404);
  return sendSuccess(res, prod, "Product fetched successfully");
});

api.post("/products", (req, res) => {
  const { title, code, categoryId, purity, metal, grossWeight, netWeight } = req.body;
  if (!title || !categoryId) {
    return sendError(res, "Product title and categoryId are required", 400);
  }

  const category = categoriesData.find(c => c.id === categoryId);
  const images = req.body.imageUrls || req.body.images || ["https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1200&q=80"];

  const newProd = {
    id: `33333333-3333-3333-3333-${Date.now().toString().slice(-12)}`,
    code: code || `P-${Math.floor(1000 + Math.random() * 9000)}`,
    title,
    subtitle: req.body.subtitle || "",
    categoryId,
    categoryName: category ? category.name : "Jewellery",
    purity: purity || "K22",
    metal: metal || "GOLD",
    grossWeight: Number(grossWeight) || 10,
    netWeight: Number(netWeight) || 9,
    gemstoneWeight: Number(req.body.gemstoneWeight) || 0,
    gemstoneDetails: req.body.gemstoneDetails || "",
    makingChargeType: req.body.makingChargeType || req.body.makingChargesType || "PERCENTAGE",
    makingChargesType: req.body.makingChargeType || req.body.makingChargesType || "PERCENTAGE",
    makingChargeValue: Number(req.body.makingChargeValue) || 12,
    description: req.body.description || "",
    featured: Boolean(req.body.featured ?? req.body.isFeatured),
    isFeatured: Boolean(req.body.featured ?? req.body.isFeatured),
    newArrival: Boolean(req.body.newArrival ?? req.body.isNewArrival),
    isNewArrival: Boolean(req.body.newArrival ?? req.body.isNewArrival),
    inStock: req.body.inStock !== undefined ? Boolean(req.body.inStock) : true,
    primaryImageIndex: req.body.primaryImageIndex || 0,
    primaryImageUrl: images[0] || "",
    imageUrls: images,
    images: images,
    tags: Array.isArray(req.body.tags) ? req.body.tags : (typeof req.body.tags === "string" ? req.body.tags.split(",").map((t: string) => t.trim()) : []),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  productsData.unshift(newProd);

  if (category) {
    category.productCount = (category.productCount || 0) + 1;
  }

  logActivity("Priya Sharma", "CREATE_PRODUCT", `Created product ${newProd.title} (${newProd.code})`, "PRODUCT", req.ip);
  return sendSuccess(res, newProd, "Product created successfully", 201);
});

api.put("/products/:productId", (req, res) => {
  const index = productsData.findIndex(p => p.id === req.params.productId);
  if (index === -1) return sendError(res, "Product not found", 404);

  const images = req.body.imageUrls || req.body.images || productsData[index].imageUrls;

  productsData[index] = {
    ...productsData[index],
    ...req.body,
    imageUrls: images,
    images: images,
    primaryImageUrl: images[req.body.primaryImageIndex || 0] || images[0],
    updatedAt: new Date().toISOString()
  };

  logActivity("Priya Sharma", "UPDATE_PRODUCT", `Updated product ${productsData[index].title}`, "PRODUCT", req.ip);
  return sendSuccess(res, productsData[index], "Product updated successfully");
});

api.delete("/products/:productId", (req, res) => {
  const index = productsData.findIndex(p => p.id === req.params.productId);
  if (index === -1) return sendError(res, "Product not found", 404);

  const deleted = productsData.splice(index, 1)[0];
  logActivity("Priya Sharma", "DELETE_PRODUCT", `Deleted product ${deleted.title}`, "PRODUCT", req.ip);
  return sendSuccess(res, null, "Product deleted successfully");
});

// -------------------------------------------------------------
// 5) Shop Info APIs
// -------------------------------------------------------------
api.get("/shop-info", (req, res) => {
  return sendSuccess(res, shopInfoData, "Shop info fetched successfully");
});

api.put("/shop-info", (req, res) => {
  shopInfoData = {
    ...shopInfoData,
    ...req.body,
    updatedAt: new Date().toISOString()
  };
  logActivity("Rajesh Jagadish", "UPDATE_SHOP_INFO", "Updated showroom contact & operating hours", "SHOP_INFO", req.ip);
  return sendSuccess(res, shopInfoData, "Shop info updated successfully");
});

// -------------------------------------------------------------
// 6) Pricing APIs
// -------------------------------------------------------------
api.get("/pricing", (req, res) => {
  return sendSuccess(res, pricingData, "Pricing config fetched successfully");
});

api.put("/pricing", (req, res) => {
  const { rates, defaultMakingChargePercent, gstPercent, currency } = req.body;
  if (rates) pricingData.rates = rates;
  if (defaultMakingChargePercent !== undefined) pricingData.defaultMakingChargePercent = defaultMakingChargePercent;
  if (gstPercent !== undefined) pricingData.gstPercent = gstPercent;
  if (currency) pricingData.currency = currency;
  pricingData.lastUpdated = new Date().toISOString();

  logActivity("Rajesh Jagadish", "UPDATE_PRICING", "Updated gold & silver bullion rates", "PRICING", req.ip);
  return sendSuccess(res, pricingData, "Pricing updated successfully");
});

// -------------------------------------------------------------
// 7) Activity Logs APIs
// -------------------------------------------------------------
api.get("/activity-logs", (req, res) => {
  return sendSuccess(res, {
    content: activityLogsData,
    totalElements: activityLogsData.length,
    totalPages: 1,
    size: 20,
    number: 0
  }, "Activity logs fetched successfully");
});

// -------------------------------------------------------------
// 8) Gemini AI endpoints for Jewellery Concierge & Visual Style Finder
// -------------------------------------------------------------
api.post("/ai/chat", async (req, res) => {
  try {
    const { messages } = req.body;
    const ai = getGeminiClient();

    const systemPrompt = `You are "Saraswati", the Head Jewellery Concierge & Master Stylist for Jagadish Jewellers - a legendary Indian luxury heritage house since 1982.
    Tone: Warm, highly respectful, cultured, expert, and regal.
    Product knowledge: We offer 22K/24K antique gold temple necklaces, Kundan/Polki bridal sets, GIA/IGI certified solitaire diamond rings, handcrafted bangles, and bespoke wedding jewels.
    Daily Rates Context: 24K Gold is ₹7,450/g, 22K Gold is ₹6,830/g, 18K Gold is ₹5,590/g.
    Provide elegant, helpful jewellery styling advice, gold purity guidance, investment tips, bridal pairing recommendations, or custom design answers. Keep responses concise, regal, and structured with elegant markdown.`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: [
        { role: "user", parts: [{ text: `${systemPrompt}\n\nUser Question: ${messages[messages.length - 1]?.content || "Tell me about your bridal collection"}` }] }
      ]
    });

    const replyText = response.text || "Welcome to Jagadish Jewellers. How may I assist your jewellery selection today?";
    return sendSuccess(res, { reply: replyText }, "AI response generated");
  } catch (err: any) {
    console.error("Gemini AI Chat Error:", err);
    return sendError(res, "Failed to consult AI Concierge: " + err?.message, 500);
  }
});

api.post("/ai/analyze-image", async (req, res) => {
  try {
    const { imageBase64, mimeType = "image/jpeg" } = req.body;
    if (!imageBase64) {
      return sendError(res, "imageBase64 is required", 400);
    }

    const ai = getGeminiClient();
    const cleanBase64 = imageBase64.replace(/^data:image\/\w+;base64,/, "");

    const prompt = `You are the Lead Gemologist & Senior Jewellery Appraiser at Jagadish Jewellers.
    Analyze this uploaded jewellery photo carefully:
    1. Identify the type of jewellery (Necklace, Ring, Jhumka, Bangle, Pendant, Choker).
    2. Metal & Purity estimation (Yellow Gold 22K/24K, White Gold 18K, Rose Gold, Platinum).
    3. Gemstone & Craftsmanship analysis (Polki, Kundan, Solitaire Diamond, Ruby, Emerald, Pearl, Nakashi Temple Work).
    4. Style Classification (Heritage Antique, Royal Nizam, Modern Minimalist, Contemporary Cocktail).
    5. Styling & Occasion Recommendations (Bridal Trousseau, Festive Celebration, Cocktail Gala, Everyday Luxury).
    Provide a luxurious, beautifully formatted report in markdown with clear bullet points.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.1-pro-preview",
      contents: [
        {
          parts: [
            { text: prompt },
            {
              inlineData: {
                data: cleanBase64,
                mimeType: mimeType
              }
            }
          ]
        }
      ]
    });

    return sendSuccess(res, { analysis: response.text }, "Image analysis completed");
  } catch (err: any) {
    console.error("Gemini Image Analysis Error:", err);
    return sendError(res, "Failed to analyze jewellery image: " + err?.message, 500);
  }
});

api.post("/ai/tts", async (req, res) => {
  try {
    const { text } = req.body;
    if (!text) return sendError(res, "Text required", 400);

    const ai = getGeminiClient();
    const response = await ai.models.generateContent({
      model: "gemini-3.1-flash-tts-preview",
      contents: [
        {
          parts: [
            { text: `Read this message warmly and gracefully as the Jagadish Jewellers royal concierge: ${text.slice(0, 300)}` }
          ]
        }
      ],
      config: {
        responseMimeType: "audio/mp3"
      }
    });

    const candidates = response.candidates;
    if (candidates && candidates[0]?.content?.parts?.[0]?.inlineData) {
      const audioData = candidates[0].content.parts[0].inlineData.data;
      return sendSuccess(res, { audioBase64: audioData, mimeType: "audio/mp3" }, "TTS generated");
    } else {
      return sendSuccess(res, { audioBase64: null, note: "Audio synthesis fallback" }, "TTS fallback");
    }
  } catch (err: any) {
    console.error("TTS Error:", err);
    return sendError(res, "TTS generation failed", 500);
  }
});

// Mount /api/v1 router
app.use("/api/v1", api);

// Vite middleware for dev / static for prod
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Jagadish Jewellers API Server running on http://localhost:${PORT}`);
  });
}

startServer();

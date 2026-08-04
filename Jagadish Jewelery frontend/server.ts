import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "10mb" }));

// In-Memory Data Store for Mock Spring Boot / Supabase API
let pricingData = {
  rates: [
    { id: "pr-24k", metalType: "Gold", purity: "24K", ratePerGram: 7450, currency: "INR", lastUpdated: new Date().toISOString(), updatedBy: "System Auto-Sync" },
    { id: "pr-22k", metalType: "Gold", purity: "22K", ratePerGram: 6830, currency: "INR", lastUpdated: new Date().toISOString(), updatedBy: "System Auto-Sync" },
    { id: "pr-18k", metalType: "Gold", purity: "18K", ratePerGram: 5590, currency: "INR", lastUpdated: new Date().toISOString(), updatedBy: "System Auto-Sync" },
    { id: "pr-silver", metalType: "Silver", purity: "999 Fine", ratePerGram: 92, currency: "INR", lastUpdated: new Date().toISOString(), updatedBy: "System Auto-Sync" }
  ],
  defaultMakingChargePercent: 12,
  gstPercent: 3,
  lastUpdated: new Date().toISOString()
};

let shopInfoData = {
  name: "Jagadish Jewellers",
  tagline: "Legacy of Royal Craftsmanship & Purity Since 1982",
  address: "Flagship Showroom: 104 Heritage Jewel Plaza, M.G. Road, Fort, Mumbai - 400001",
  phone: "+91 22 2847 9000",
  altPhone: "+91 22 2847 9001",
  email: "concierge@jagadishjewellers.com",
  whatsapp: "+91 98200 12345",
  workingHours: "Monday - Saturday: 10:30 AM - 8:30 PM | Sunday: 11:00 AM - 6:00 PM",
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
  createdYear: 1982
};

let categoriesData = [
  {
    id: "cat-necklaces",
    name: "Necklaces & Harams",
    slug: "necklaces-harams",
    description: "Royal temple creations, Kundan chokers, and contemporary diamond necklaces.",
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80",
    productCount: 12,
    displayOrder: 1
  },
  {
    id: "cat-bangles",
    name: "Bangles & Kadas",
    slug: "bangles-kadas",
    description: "Exquisite 22K gold bangles, handcrafted bridal kadas, and diamond bracelets.",
    image: "https://images.unsplash.com/photo-1611591475193-4330590c29bc?auto=format&fit=crop&w=800&q=80",
    productCount: 8,
    displayOrder: 2
  },
  {
    id: "cat-rings",
    name: "Rings & Solitaires",
    slug: "rings-solitaires",
    description: "Certified solitaire engagement rings, antique gold cocktail rings, and band rings.",
    image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80",
    productCount: 15,
    displayOrder: 3
  },
  {
    id: "cat-earrings",
    name: "Earrings & Jhumkas",
    slug: "earrings-jhumkas",
    description: "Traditional antique jhumkas, chandelier drops, and everyday diamond studs.",
    image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80",
    productCount: 10,
    displayOrder: 4
  },
  {
    id: "cat-bridal",
    name: "Bridal Sets",
    slug: "bridal-sets",
    description: "Complete royal bridal jewellery sets designed for timeless wedding splendor.",
    image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=800&q=80",
    productCount: 6,
    displayOrder: 5
  },
  {
    id: "cat-mangalsutra",
    name: "Mangalsutras",
    slug: "mangalsutras",
    description: "Modern minimalist and heritage traditional gold and diamond mangalsutras.",
    image: "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=800&q=80",
    productCount: 7,
    displayOrder: 6
  }
];

let productsData = [
  {
    id: "prod-101",
    code: "JJ-NK-892",
    title: "Royal Temple Lakshmi Antique Gold Necklace",
    subtitle: "22K Antique Finish Gold with Ruby & Emerald Stones",
    categoryId: "cat-necklaces",
    categoryName: "Necklaces & Harams",
    purity: "22K",
    metal: "Yellow Gold",
    grossWeight: 58.4,
    netWeight: 52.1,
    gemstoneWeight: 6.3,
    gemstoneDetails: "Uncut Burmese Rubies (3.2 cts) & Emerald Accents (3.1 cts)",
    makingChargesType: "percentage",
    makingChargeValue: 14,
    isFeatured: true,
    isNewArrival: true,
    inStock: true,
    images: [
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1200&q=80"
    ],
    primaryImageIndex: 0,
    description: "An awe-inspiring heritage temple necklace depicting Goddess Lakshmi nestled among hand-engraved peacock motifs. Crafted in hallmarked 22K antique gold finish with authentic gemstone embellishments.",
    tags: ["Bridal", "Temple Jewellery", "Antique", "22K", "Lakshmi"],
    createdAt: new Date(Date.now() - 86400000 * 5).toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: "prod-102",
    code: "JJ-RG-410",
    title: "Empress Solitaire Diamond Ring",
    subtitle: "18K White Gold with 1.5 Carat Certified VVS1 Solitaire",
    categoryId: "cat-rings",
    categoryName: "Rings & Solitaires",
    purity: "18K",
    metal: "White Gold",
    grossWeight: 6.8,
    netWeight: 6.5,
    gemstoneWeight: 0.3,
    gemstoneDetails: "GIA Certified 1.50 Ct Solitaire Diamond (E Color, VVS1 Clarity, Excellent Cut)",
    makingChargesType: "fixed_per_gram",
    makingChargeValue: 850,
    isFeatured: true,
    isNewArrival: false,
    inStock: true,
    images: [
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=1200&q=80"
    ],
    primaryImageIndex: 0,
    description: "Exquisite 18K white gold engagement ring showcasing a brilliant round solitaire held by a sleek four-prong crown setting with delicate pavé side stones.",
    tags: ["Solitaire", "Engagement Ring", "18K White Gold", "GIA Certified"],
    createdAt: new Date(Date.now() - 86400000 * 12).toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: "prod-103",
    code: "JJ-BG-305",
    title: "Heritage Elephant Motif Antique Kadas (Pair)",
    subtitle: "Handcrafted 22K Gold Bangle Pair with Nakashi Work",
    categoryId: "cat-bangles",
    categoryName: "Bangles & Kadas",
    purity: "22K",
    metal: "Yellow Gold",
    grossWeight: 72.0,
    netWeight: 72.0,
    gemstoneWeight: 0,
    gemstoneDetails: "Pure 22K Solid Gold - No Synthetic Stones",
    makingChargesType: "percentage",
    makingChargeValue: 12,
    isFeatured: true,
    isNewArrival: true,
    inStock: true,
    images: [
      "https://images.unsplash.com/photo-1611591475193-4330590c29bc?auto=format&fit=crop&w=1200&q=80"
    ],
    primaryImageIndex: 0,
    description: "A pair of heavy bridal kadas featuring detailed elephant head finials and intricate floral Nakashi relief work. Designed with a secure screw lock mechanism.",
    tags: ["Bangles", "Kada", "22K Gold", "Bridal", "Nakashi"],
    createdAt: new Date(Date.now() - 86400000 * 3).toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: "prod-104",
    code: "JJ-ER-112",
    title: "Maharani Kundan & Pearl Jhumkas",
    subtitle: "22K Gold Jhumka Earrings with Uncut Diamonds & Pearls",
    categoryId: "cat-earrings",
    categoryName: "Earrings & Jhumkas",
    purity: "22K",
    metal: "Yellow Gold",
    grossWeight: 34.2,
    netWeight: 29.8,
    gemstoneWeight: 4.4,
    gemstoneDetails: "Kundan Polki Stones & Natural South Sea Pearl Droplets",
    makingChargesType: "percentage",
    makingChargeValue: 15,
    isFeatured: false,
    isNewArrival: true,
    inStock: true,
    images: [
      "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=1200&q=80"
    ],
    primaryImageIndex: 0,
    description: "Graceful three-tier heritage jhumka earrings featuring traditional Kundan settings surrounded by delicate South Sea pearl tassels.",
    tags: ["Jhumka", "Kundan", "Pearl", "22K Gold", "Traditional"],
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: "prod-105",
    code: "JJ-BS-001",
    title: "Grand Royal Nizam Polki Bridal Jewellery Set",
    subtitle: "Complete Bridal Suite: Choker, Long Haram, Earrings & Maang Tikka",
    categoryId: "cat-bridal",
    categoryName: "Bridal Sets",
    purity: "22K",
    metal: "Yellow Gold",
    grossWeight: 210.5,
    netWeight: 178.0,
    gemstoneWeight: 32.5,
    gemstoneDetails: "Syndicate Polki Uncut Diamonds, Colombian Emeralds & Basra Pearls",
    makingChargesType: "percentage",
    makingChargeValue: 16,
    isFeatured: true,
    isNewArrival: false,
    inStock: true,
    images: [
      "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1200&q=80"
    ],
    primaryImageIndex: 0,
    description: "The crown jewel of our bridal gallery. A grand Nizam heirloom polki set comprising a choker necklace, a long emerald-beaded haram, matching chandelier jhumkas, and a delicate maang tikka.",
    tags: ["Bridal Set", "Polki", "Emerald", "Royal", "Nizam"],
    createdAt: new Date(Date.now() - 86400000 * 20).toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: "prod-106",
    code: "JJ-MS-502",
    title: "Contemporary Diamond Pendant Mangalsutra",
    subtitle: "18K Rose Gold with Black Bead Chain & VVS Diamond Motif",
    categoryId: "cat-mangalsutra",
    categoryName: "Mangalsutras",
    purity: "18K",
    metal: "Rose Gold",
    grossWeight: 14.2,
    netWeight: 13.5,
    gemstoneWeight: 0.7,
    gemstoneDetails: "0.85 Ct VVS-EF Diamond Accents in Floral Infinity Cluster",
    makingChargesType: "fixed_per_gram",
    makingChargeValue: 700,
    isFeatured: false,
    isNewArrival: true,
    inStock: true,
    images: [
      "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=1200&q=80"
    ],
    primaryImageIndex: 0,
    description: "Designed for the modern woman who cherishes tradition with elegance. Features a refined infinity diamond pendant attached to a sleek dual-strand black bead chain.",
    tags: ["Mangalsutra", "Diamond", "Rose Gold", "Modern"],
    createdAt: new Date(Date.now() - 86400000 * 1).toISOString(),
    updatedAt: new Date().toISOString()
  }
];

let adminsData = [
  {
    id: "adm-1",
    name: "Rajesh Jagadish",
    email: "admin@jagadishjewellers.com",
    role: "SUPER_ADMIN",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
    status: "active",
    lastLogin: new Date().toISOString()
  },
  {
    id: "adm-2",
    name: "Priya Sharma",
    email: "catalogue@jagadishjewellers.com",
    role: "CATALOGUE_MANAGER",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80",
    status: "active",
    lastLogin: new Date(Date.now() - 3600000 * 4).toISOString()
  }
];

let activityLogsData = [
  {
    id: "log-101",
    adminId: "adm-1",
    adminName: "Rajesh Jagadish",
    action: "UPDATE_GOLD_RATE",
    details: "Updated 22K Gold Rate to ₹6,830/g and 24K to ₹7,450/g",
    timestamp: new Date(Date.now() - 1800000).toISOString(),
    ipAddress: "103.21.124.8"
  },
  {
    id: "log-102",
    adminId: "adm-2",
    adminName: "Priya Sharma",
    action: "CREATE_PRODUCT",
    details: "Added new product 'Contemporary Diamond Pendant Mangalsutra' (JJ-MS-502)",
    timestamp: new Date(Date.now() - 7200000).toISOString(),
    ipAddress: "103.21.124.12"
  },
  {
    id: "log-103",
    adminId: "adm-1",
    adminName: "Rajesh Jagadish",
    action: "LOGIN",
    details: "Admin session authenticated successfully via JWT",
    timestamp: new Date(Date.now() - 86400000).toISOString(),
    ipAddress: "103.21.124.8"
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

// Helper to log action
function logActivity(adminName: string, action: string, details: string, ip: string = "127.0.0.1") {
  activityLogsData.unshift({
    id: `log-${Date.now()}`,
    adminId: "adm-1",
    adminName,
    action,
    details,
    timestamp: new Date().toISOString(),
    ipAddress: ip
  });
}

// 1. Auth APIs
api.post("/auth/login", (req, res) => {
  const { email, password } = req.body;
  const admin = adminsData.find(a => a.email.toLowerCase() === email?.toLowerCase());
  
  if (!admin || password !== "admin123") {
    // Also accept default login for demo if email matches or password is admin123
    if ((email === "admin@jagadishjewellers.com" || email === "catalogue@jagadishjewellers.com") && password === "admin123") {
      // Valid
    } else {
      return res.status(401).json({ message: "Invalid email or password. Demo password is: admin123" });
    }
  }

  const selectedUser = admin || adminsData[0];
  selectedUser.lastLogin = new Date().toISOString();

  logActivity(selectedUser.name, "LOGIN", "Authenticated to Admin Portal", req.ip);

  res.json({
    user: selectedUser,
    accessToken: `jj_jwt_access_${Date.now()}_${selectedUser.id}`,
    refreshToken: `jj_jwt_refresh_${Date.now()}_${selectedUser.id}`
  });
});

api.get("/auth/me", (req, res) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Unauthorized token" });
  }
  res.json({ user: adminsData[0] });
});

api.post("/auth/refresh", (req, res) => {
  res.json({
    accessToken: `jj_jwt_access_refreshed_${Date.now()}`,
    refreshToken: `jj_jwt_refresh_refreshed_${Date.now()}`
  });
});

// 2. Pricing APIs
api.get("/pricing", (req, res) => {
  res.json(pricingData);
});

api.put("/pricing", (req, res) => {
  const { rates, defaultMakingChargePercent, gstPercent } = req.body;
  if (rates) pricingData.rates = rates;
  if (defaultMakingChargePercent !== undefined) pricingData.defaultMakingChargePercent = defaultMakingChargePercent;
  if (gstPercent !== undefined) pricingData.gstPercent = gstPercent;
  pricingData.lastUpdated = new Date().toISOString();

  logActivity("Rajesh Jagadish", "UPDATE_PRICING", "Updated Gold & Silver bullion rates", req.ip);
  res.json(pricingData);
});

// 3. Shop Info APIs
api.get("/shop-info", (req, res) => {
  res.json(shopInfoData);
});

api.put("/shop-info", (req, res) => {
  shopInfoData = { ...shopInfoData, ...req.body };
  logActivity("Rajesh Jagadish", "UPDATE_SHOP_INFO", "Updated showroom contact & operating hours", req.ip);
  res.json(shopInfoData);
});

// 4. Categories APIs
api.get("/categories", (req, res) => {
  res.json(categoriesData);
});

api.post("/categories", (req, res) => {
  const newCat = {
    id: `cat-${Date.now()}`,
    slug: req.body.name?.toLowerCase().replace(/[^a-z0-9]+/g, '-') || `cat-${Date.now()}`,
    productCount: 0,
    displayOrder: categoriesData.length + 1,
    ...req.body
  };
  categoriesData.push(newCat);
  logActivity("Priya Sharma", "CREATE_CATEGORY", `Created category ${newCat.name}`, req.ip);
  res.status(201).json(newCat);
});

api.put("/categories/:id", (req, res) => {
  const index = categoriesData.findIndex(c => c.id === req.params.id);
  if (index === -1) return res.status(404).json({ message: "Category not found" });
  categoriesData[index] = { ...categoriesData[index], ...req.body };
  logActivity("Priya Sharma", "UPDATE_CATEGORY", `Updated category ${categoriesData[index].name}`, req.ip);
  res.json(categoriesData[index]);
});

api.delete("/categories/:id", (req, res) => {
  const index = categoriesData.findIndex(c => c.id === req.params.id);
  if (index === -1) return res.status(404).json({ message: "Category not found" });
  const deleted = categoriesData.splice(index, 1)[0];
  logActivity("Priya Sharma", "DELETE_CATEGORY", `Deleted category ${deleted.name}`, req.ip);
  res.json({ message: "Category deleted", category: deleted });
});

// 5. Products APIs (With Filtering, Pagination, Search)
api.get("/products", (req, res) => {
  let filtered = [...productsData];
  const { search, category, purity, metal, featured, minWeight, maxWeight, sort, page = "1", limit = "12" } = req.query as Record<string, string>;

  if (search) {
    const q = search.toLowerCase();
    filtered = filtered.filter(p => 
      p.title.toLowerCase().includes(q) || 
      p.code.toLowerCase().includes(q) || 
      p.description.toLowerCase().includes(q) ||
      p.tags.some(t => t.toLowerCase().includes(q))
    );
  }

  if (category && category !== "all") {
    filtered = filtered.filter(p => p.categoryId === category || p.categoryName.toLowerCase() === category.toLowerCase());
  }

  if (purity && purity !== "all") {
    filtered = filtered.filter(p => p.purity === purity);
  }

  if (metal && metal !== "all") {
    filtered = filtered.filter(p => p.metal.toLowerCase() === metal.toLowerCase());
  }

  if (featured === "true") {
    filtered = filtered.filter(p => p.isFeatured);
  }

  if (minWeight) {
    filtered = filtered.filter(p => p.netWeight >= parseFloat(minWeight));
  }

  if (maxWeight) {
    filtered = filtered.filter(p => p.netWeight <= parseFloat(maxWeight));
  }

  // Sorting
  if (sort === "newest") {
    filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  } else if (sort === "weight_desc") {
    filtered.sort((a, b) => b.netWeight - a.netWeight);
  } else if (sort === "weight_asc") {
    filtered.sort((a, b) => a.netWeight - b.netWeight);
  } else if (sort === "title") {
    filtered.sort((a, b) => a.title.localeCompare(b.title));
  }

  const p = parseInt(page, 10) || 1;
  const l = parseInt(limit, 10) || 12;
  const total = filtered.length;
  const startIndex = (p - 1) * l;
  const items = filtered.slice(startIndex, startIndex + l);

  res.json({
    items,
    total,
    page: p,
    limit: l,
    totalPages: Math.ceil(total / l)
  });
});

api.get("/products/:id", (req, res) => {
  const prod = productsData.find(p => p.id === req.params.id || p.code === req.params.id);
  if (!prod) return res.status(404).json({ message: "Product not found" });
  res.json(prod);
});

api.post("/products", (req, res) => {
  const newProd = {
    id: `prod-${Date.now()}`,
    code: req.body.code || `JJ-JW-${Math.floor(100 + Math.random() * 900)}`,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    ...req.body
  };
  productsData.unshift(newProd);

  // Update category product count
  const cat = categoriesData.find(c => c.id === newProd.categoryId);
  if (cat) cat.productCount++;

  logActivity("Priya Sharma", "CREATE_PRODUCT", `Added product ${newProd.title} (${newProd.code})`, req.ip);
  res.status(201).json(newProd);
});

api.put("/products/:id", (req, res) => {
  const index = productsData.findIndex(p => p.id === req.params.id);
  if (index === -1) return res.status(404).json({ message: "Product not found" });

  productsData[index] = {
    ...productsData[index],
    ...req.body,
    updatedAt: new Date().toISOString()
  };

  logActivity("Priya Sharma", "UPDATE_PRODUCT", `Updated product ${productsData[index].title}`, req.ip);
  res.json(productsData[index]);
});

api.delete("/products/:id", (req, res) => {
  const index = productsData.findIndex(p => p.id === req.params.id);
  if (index === -1) return res.status(404).json({ message: "Product not found" });

  const deleted = productsData.splice(index, 1)[0];
  logActivity("Priya Sharma", "DELETE_PRODUCT", `Deleted product ${deleted.title}`, req.ip);
  res.json({ message: "Product deleted", product: deleted });
});

// 6. Admins API
api.get("/admins", (req, res) => {
  res.json(adminsData);
});

api.post("/admins", (req, res) => {
  const newAdmin = {
    id: `adm-${Date.now()}`,
    status: "active",
    lastLogin: "-",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
    ...req.body
  };
  adminsData.push(newAdmin);
  logActivity("Rajesh Jagadish", "CREATE_ADMIN", `Added new admin user ${newAdmin.name}`, req.ip);
  res.status(201).json(newAdmin);
});

api.put("/admins/:id", (req, res) => {
  const index = adminsData.findIndex(a => a.id === req.params.id);
  if (index === -1) return res.status(404).json({ message: "Admin user not found" });
  adminsData[index] = { ...adminsData[index], ...req.body };
  logActivity("Rajesh Jagadish", "UPDATE_ADMIN", `Updated admin user ${adminsData[index].name}`, req.ip);
  res.json(adminsData[index]);
});

// 7. Activity Logs API
api.get("/activity-logs", (req, res) => {
  res.json(activityLogsData);
});

// 8. Gemini AI endpoints for Jewellery Concierge & Visual Style Finder
api.post("/ai/chat", async (req, res) => {
  try {
    const { messages, userContext } = req.body;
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
    res.json({ reply: replyText });
  } catch (err: any) {
    console.error("Gemini AI Chat Error:", err);
    res.status(500).json({ error: "Failed to consult AI Concierge", details: err?.message });
  }
});

api.post("/ai/analyze-image", async (req, res) => {
  try {
    const { imageBase64, mimeType = "image/jpeg" } = req.body;
    if (!imageBase64) {
      return res.status(400).json({ error: "imageBase64 is required" });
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

    res.json({ analysis: response.text });
  } catch (err: any) {
    console.error("Gemini Image Analysis Error:", err);
    res.status(500).json({ error: "Failed to analyze jewellery image", details: err?.message });
  }
});

api.post("/ai/tts", async (req, res) => {
  try {
    const { text } = req.body;
    if (!text) return res.status(400).json({ error: "Text required" });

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

    // If audio bytes returned
    const candidates = response.candidates;
    if (candidates && candidates[0]?.content?.parts?.[0]?.inlineData) {
      const audioData = candidates[0].content.parts[0].inlineData.data;
      res.json({ audioBase64: audioData, mimeType: "audio/mp3" });
    } else {
      res.json({ audioBase64: null, note: "Audio synthesis non-binary fallback" });
    }
  } catch (err: any) {
    console.error("TTS Error:", err);
    res.status(500).json({ error: "TTS generation failed" });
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
    console.log(`Jagadish Jewellers Server running on http://localhost:${PORT}`);
  });
}

startServer();

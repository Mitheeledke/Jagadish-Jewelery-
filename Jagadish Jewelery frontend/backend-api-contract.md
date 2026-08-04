# Jagadish Jewellery Backend API Contract

This document is a backend blueprint based on the frontend usage in this project. It is designed for a Java Spring Boot backend with Spring Security + JWT, Spring Data JPA, and REST controllers.

## 1. Base Configuration

- Base path: `/api/v1`
- Authentication: JWT Bearer token
- Refresh token endpoint: `/api/v1/auth/refresh`
- Frontend storage keys:
  - `jj_access_token`
  - `jj_refresh_token`
  - `jj_user`
- Admin roles:
  - `SUPER_ADMIN`
  - `CATALOGUE_MANAGER`
  - `VIEWER`

## 2. Recommended Controllers

### 2.1 AuthController

Purpose: login, refresh token, logout.

Endpoints:

- `POST /api/v1/auth/login`
- `POST /api/v1/auth/refresh`
- `POST /api/v1/auth/logout` (optional)

Request example:

```json
{
  "email": "admin@example.com",
  "password": "secret123"
}
```

Response example:

```json
{
  "user": {
    "id": "adm_001",
    "name": "Super Admin",
    "email": "admin@example.com",
    "role": "SUPER_ADMIN",
    "avatar": "https://...",
    "status": "active",
    "lastLogin": "2026-07-27T10:30:00Z"
  },
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refreshToken": "refresh-token-here"
}
```

### 2.2 AdminController

Purpose: manage admin staff accounts.

Endpoints:

- `GET /api/v1/admins`
- `POST /api/v1/admins`
- `PUT /api/v1/admins/{id}`
- `DELETE /api/v1/admins/{id}` (optional)

Create/update request:

```json
{
  "name": "Suresh Kumar",
  "email": "suresh@example.com",
  "role": "CATALOGUE_MANAGER",
  "status": "active"
}
```

### 2.3 CategoryController

Purpose: manage jewellery categories shown on public pages and admin management page.

Endpoints:

- `GET /api/v1/categories`
- `POST /api/v1/categories`
- `PUT /api/v1/categories/{id}`
- `DELETE /api/v1/categories/{id}`

Create/update request:

```json
{
  "name": "Bridal Harams",
  "description": "Royal bridal collections with antique detailing",
  "image": "https://images.unsplash.com/...",
  "displayOrder": 1
}
```

Response example:

```json
{
  "id": "cat_001",
  "name": "Bridal Harams",
  "slug": "bridal-harams",
  "description": "Royal bridal collections with antique detailing",
  "image": "https://images.unsplash.com/...",
  "productCount": 18,
  "displayOrder": 1
}
```

### 2.4 ProductController

Purpose: manage and retrieve jewellery products for public pages and admin inventory.

Endpoints:

- `GET /api/v1/products`
- `GET /api/v1/products/{id}`
- `POST /api/v1/products`
- `PUT /api/v1/products/{id}`
- `DELETE /api/v1/products/{id}`

Query parameters supported by frontend:

- `search`
- `category`
- `purity`
- `metal`
- `minWeight`
- `maxWeight`
- `sort`
- `page`
- `limit`
- `featured=true`

Example request:

```http
GET /api/v1/products?search=diamond&category=cat_001&purity=22K&sort=newest&page=1&limit=12
```

Create/update request:

```json
{
  "title": "Royal Wedding Necklace",
  "subtitle": "Handcrafted bridal masterpiece",
  "code": "JJ-JW-123",
  "categoryId": "cat_001",
  "categoryName": "Bridal Harams",
  "purity": "22K",
  "metal": "Yellow Gold",
  "grossWeight": 12.5,
  "netWeight": 11.2,
  "gemstoneWeight": 0.8,
  "gemstoneDetails": "Diamond and emerald",
  "makingChargesType": "percentage",
  "makingChargeValue": 12,
  "description": "A luxurious bridal necklace with detailed craftsmanship.",
  "isFeatured": true,
  "isNewArrival": true,
  "inStock": true,
  "images": ["https://.../img1.jpg"],
  "primaryImageIndex": 0,
  "tags": ["Bridal", "Gold"]
}
```

Paginated response example:

```json
{
  "items": [
    {
      "id": "prod_001",
      "code": "JJ-JW-123",
      "title": "Royal Wedding Necklace",
      "subtitle": "Handcrafted bridal masterpiece",
      "categoryId": "cat_001",
      "categoryName": "Bridal Harams",
      "purity": "22K",
      "metal": "Yellow Gold",
      "grossWeight": 12.5,
      "netWeight": 11.2,
      "gemstoneWeight": 0.8,
      "gemstoneDetails": "Diamond and emerald",
      "makingChargesType": "percentage",
      "makingChargeValue": 12,
      "isFeatured": true,
      "isNewArrival": true,
      "inStock": true,
      "images": ["https://.../img1.jpg"],
      "primaryImageIndex": 0,
      "description": "A luxurious bridal necklace with detailed craftsmanship.",
      "tags": ["Bridal", "Gold"],
      "createdAt": "2026-07-27T10:30:00Z",
      "updatedAt": "2026-07-27T10:30:00Z"
    }
  ],
  "total": 1,
  "page": 1,
  "limit": 12,
  "totalPages": 1
}
```

### 2.5 PricingController

Purpose: retrieve and update gold/silver rates and pricing configuration.

Endpoints:

- `GET /api/v1/pricing`
- `PUT /api/v1/pricing`

Response example:

```json
{
  "rates": [
    {
      "id": "pr-24k",
      "metalType": "Gold",
      "purity": "24K",
      "ratePerGram": 7450,
      "currency": "INR",
      "lastUpdated": "2026-07-27T10:30:00Z",
      "updatedBy": "Staff Admin"
    },
    {
      "id": "pr-22k",
      "metalType": "Gold",
      "purity": "22K",
      "ratePerGram": 6830,
      "currency": "INR",
      "lastUpdated": "2026-07-27T10:30:00Z",
      "updatedBy": "Staff Admin"
    }
  ],
  "defaultMakingChargePercent": 12,
  "gstPercent": 3,
  "lastUpdated": "2026-07-27T10:30:00Z"
}
```

Update request example:

```json
{
  "rates": [
    { "id": "pr-24k", "metalType": "Gold", "purity": "24K", "ratePerGram": 7450, "currency": "INR", "lastUpdated": "2026-07-27T10:30:00Z", "updatedBy": "Staff Admin" },
    { "id": "pr-22k", "metalType": "Gold", "purity": "22K", "ratePerGram": 6830, "currency": "INR", "lastUpdated": "2026-07-27T10:30:00Z", "updatedBy": "Staff Admin" },
    { "id": "pr-18k", "metalType": "Gold", "purity": "18K", "ratePerGram": 5590, "currency": "INR", "lastUpdated": "2026-07-27T10:30:00Z", "updatedBy": "Staff Admin" },
    { "id": "pr-silver", "metalType": "Silver", "purity": "999 Fine", "ratePerGram": 92, "currency": "INR", "lastUpdated": "2026-07-27T10:30:00Z", "updatedBy": "Staff Admin" }
  ],
  "defaultMakingChargePercent": 12,
  "gstPercent": 3
}
```

### 2.6 ShopInfoController

Purpose: manage showroom identity and contact details.

Endpoints:

- `GET /api/v1/shop-info`
- `PUT /api/v1/shop-info`

Request example:

```json
{
  "name": "Jagadish Jewellers",
  "tagline": "Legacy of Royal Craftsmanship Since 1982",
  "address": "123, Main Street, Hyderabad",
  "phone": "+91 98765 43210",
  "altPhone": "+91 99887 66554",
  "email": "contact@jagadishjewellers.com",
  "whatsapp": "+91 98765 43210",
  "workingHours": "10:00 AM - 8:00 PM",
  "googleMapsEmbedUrl": "https://maps.google.com/....",
  "showroomFeatures": ["Hallmarked Jewellery", "Custom Designs"],
  "instagramUrl": "https://instagram.com/jagadishjewellers",
  "facebookUrl": "https://facebook.com/jagadishjewellers",
  "createdYear": 1982
}
```

### 2.7 ActivityLogController

Purpose: read admin action history.

Endpoints:

- `GET /api/v1/activity-logs`

Response example:

```json
[
  {
    "id": "log_001",
    "adminId": "adm_001",
    "adminName": "Super Admin",
    "action": "UPDATED_PRODUCT",
    "entityType": "PRODUCT",
    "details": "Updated product JJ-JW-123",
    "timestamp": "2026-07-27T10:30:00Z",
    "ipAddress": "192.168.1.10"
  }
]
```

## 3. Suggested Entity Model (Supabase + PostgreSQL)

This backend should treat Supabase as the database and storage platform. In PostgreSQL, the entities below should be modeled as tables. For images, store the files in Supabase Storage and save the public URL or storage path in the database.

### 3.1 Common Rules

- Use `uuid` as the primary key where possible.
- Use `timestamptz` for all date/time fields.
- Use `boolean` for flags like `is_active`, `is_featured`, `is_deleted`.
- Use `numeric(10,2)` for weight and money values.
- Use `text[]` for simple arrays like tags and showroom features in PostgreSQL.
- Add `created_at` and `updated_at` to most tables.

### 3.2 Core Entities

#### AdminUser

Table name: `admin_users`

Fields:

- `id` (`uuid`, primary key)
- `name` (`varchar(255)`)
- `email` (`varchar(255)`, unique)
- `password_hash` (`text`)
- `role` (`varchar(50)`, values: `SUPER_ADMIN`, `CATALOGUE_MANAGER`, `VIEWER`)
- `avatar_url` (`text`, nullable)
- `status` (`varchar(20)`, values: `active`, `inactive`, `deleted`)
- `last_login_at` (`timestamptz`, nullable)
- `created_at` (`timestamptz`)
- `updated_at` (`timestamptz`)

Relationship:

- One admin user can have many activity logs.

#### Category

Table name: `categories`

Fields:

- `id` (`uuid`, primary key)
- `name` (`varchar(255)`)
- `slug` (`varchar(255)`, unique)
- `description` (`text`, nullable)
- `image_url` (`text`, nullable)
- `display_order` (`integer`, default `0`)
- `is_active` (`boolean`, default `true`)
- `product_count` (`integer`, nullable, cached or derived)
- `created_at` (`timestamptz`)
- `updated_at` (`timestamptz`)

Relationship:

- One category can have many products.

#### Product

Table name: `products`

Fields:

- `id` (`uuid`, primary key)
- `code` (`varchar(100)`, unique)
- `title` (`varchar(255)`)
- `subtitle` (`varchar(255)`, nullable)
- `category_id` (`uuid`, foreign key to `categories.id`)
- `category_name` (`varchar(255)`)
- `purity` (`varchar(50)`)
- `metal` (`varchar(100)`)
- `gross_weight` (`numeric(10,2)`)
- `net_weight` (`numeric(10,2)`)
- `gemstone_weight` (`numeric(10,2)`, nullable)
- `gemstone_details` (`text`, nullable)
- `making_charges_type` (`varchar(20)`, values: `percentage`, `fixed`)
- `making_charge_value` (`numeric(10,2)`)
- `description` (`text`, nullable)
- `is_featured` (`boolean`, default `false`)
- `is_new_arrival` (`boolean`, default `false`)
- `in_stock` (`boolean`, default `true`)
- `primary_image_index` (`integer`, nullable)
- `tags` (`text[]`, nullable)
- `is_deleted` (`boolean`, default `false`)
- `created_at` (`timestamptz`)
- `updated_at` (`timestamptz`)

Relationship:

- Many products belong to one category.

#### ProductImage (recommended)

Table name: `product_images`

Fields:

- `id` (`uuid`, primary key)
- `product_id` (`uuid`, foreign key to `products.id`)
- `image_url` (`text`, not null)
- `storage_path` (`text`, nullable)
- `alt_text` (`varchar(255)`, nullable)
- `display_order` (`integer`, default `0`)
- `is_primary` (`boolean`, default `false`)
- `created_at` (`timestamptz`)

Why this table is useful:

- Keeps image records normalized.
- Makes it easy to manage multiple images per product.
- Works well with Supabase Storage bucket uploads.

> If you want a simpler first version, you can store the image URLs directly in `products.image_urls` as `text[]`, but the separate `product_images` table is the cleaner design.

#### PricingConfig

Table name: `pricing_configs`

Fields:

- `id` (`uuid`, primary key)
- `default_making_charge_percent` (`numeric(5,2)`)
- `gst_percent` (`numeric(5,2)`)
- `currency` (`varchar(10)`, default `INR`)
- `last_updated_at` (`timestamptz`)
- `updated_by` (`uuid`, nullable)

Relationship:

- One pricing configuration can have many pricing rates.

#### PricingRate

Table name: `pricing_rates`

Fields:

- `id` (`uuid`, primary key)
- `pricing_config_id` (`uuid`, foreign key to `pricing_configs.id`)
- `metal_type` (`varchar(50)`)
- `purity` (`varchar(50)`)
- `rate_per_gram` (`numeric(12,2)`)
- `currency` (`varchar(10)`)
- `last_updated_at` (`timestamptz`)
- `updated_by` (`varchar(255)`, nullable)

#### ShopInfo

Table name: `shop_info`

Fields:

- `id` (`uuid`, primary key)
- `name` (`varchar(255)`)
- `tagline` (`varchar(255)`, nullable)
- `address` (`text`)
- `phone` (`varchar(50)`)
- `alt_phone` (`varchar(50)`, nullable)
- `email` (`varchar(255)`)
- `whatsapp` (`varchar(50)`, nullable)
- `working_hours` (`varchar(255)`)
- `google_maps_embed_url` (`text`, nullable)
- `showroom_features` (`text[]`, nullable)
- `instagram_url` (`text`, nullable)
- `facebook_url` (`text`, nullable)
- `created_year` (`integer`)
- `created_at` (`timestamptz`)
- `updated_at` (`timestamptz`)

#### ActivityLog

Table name: `activity_logs`

Fields:

- `id` (`uuid`, primary key)
- `admin_id` (`uuid`, foreign key to `admin_users.id`)
- `admin_name` (`varchar(255)`)
- `action` (`varchar(100)`)
- `entity_type` (`varchar(100)`)
- `details` (`text`, nullable)
- `ip_address` (`varchar(45)`, nullable)
- `created_at` (`timestamptz`)

#### RefreshToken (optional but recommended)

Table name: `refresh_tokens`

Fields:

- `id` (`uuid`, primary key)
- `user_id` (`uuid`)
- `token_hash` (`text`)
- `expires_at` (`timestamptz`)
- `revoked` (`boolean`, default `false`)
- `created_at` (`timestamptz`)

### 3.3 Supabase Image Strategy

For image handling:

- Upload files to a Supabase Storage bucket such as `jewellery-images`.
- Store the uploaded file URL in the database.
- For products, prefer storing one record per image in `product_images`.
- Keep `avatar_url` and `image_url` as public URLs or signed URLs depending on your access policy.

### 3.4 Recommended Java Entity Names

- `AdminUser`
- `Category`
- `Product`
- `ProductImage`
- `PricingConfig`
- `PricingRate`
- `ShopInfo`
- `ActivityLog`
- `RefreshToken` (optional)

## 4. Recommended Spring Structure

```text
src/main/java/com/jagadish/jewellery/
  config/
    SecurityConfig.java
    JwtFilter.java
  controller/
    AuthController.java
    AdminController.java
    CategoryController.java
    ProductController.java
    PricingController.java
    ShopInfoController.java
    ActivityLogController.java
  dto/
    request/
    response/
  entity/
  repository/
  service/
  util/
```

## 5. Implementation Notes

- Use `Page<Product>` or a custom paginated DTO for product listing.
- Use `Specification<Product>` for flexible product filtering.
- Use `@PreAuthorize` for role-based access.
- Keep public endpoints open for product/category/pricing/shop info read access.
- Protect admin-only modifications with `SUPER_ADMIN` or `CATALOGUE_MANAGER` rules.
- Use soft delete for categories/products if you want safer admin behavior.

## 6. Minimum First Sprint

If you want to start quickly, implement in this order:

1. Auth + JWT
2. Categories
3. Products
4. Pricing
5. Shop info
6. Admin staff and activity logs

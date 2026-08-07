# Jagadish Jewellers Backend API Reference

Base URL prefix: `/api/v1`

## Common response wrapper
All endpoints return a response in this structure:

```json
{
  "success": true,
  "message": "Success",
  "data": {}
}
```

### Common headers
- `Authorization: Bearer <accessToken>` for protected routes

### Common enums
- `Role`: `SUPER_ADMIN`, `CATALOGUE_MANAGER`, `VIEWER`
- `AdminStatus`: `ACTIVE`, `INACTIVE`, `DELETED`
- `Purity`: `K24`, `K22`, `K18`, `K14`, `SILVER_999`, `SILVER_925`
- `MetalType`: `GOLD`, `SILVER`, `PLATINUM`, `DIAMOND`
- `MakingChargeType`: `PERCENTAGE`, `FIXED`

---

## 1) Authentication

### POST /api/v1/auth/login
Login the admin user.

Request body:
```json
{
  "email": "admin@example.com",
  "password": "yourPassword"
}
```

Response `data`:
```json
{
  "user": {
    "id": "uuid",
    "name": "Admin Name",
    "email": "admin@example.com",
    "role": "SUPER_ADMIN",
    "status": "ACTIVE",
    "avatarUrl": "https://example.com/avatar.jpg",
    "lastLoginAt": "2026-08-07T10:30:00"
  },
  "accessToken": "jwt-access-token",
  "refreshToken": "jwt-refresh-token"
}
```

### POST /api/v1/auth/refresh
Refresh an expired access token.

Request body:
```json
{
  "refreshToken": "jwt-refresh-token"
}
```

Response `data`:
```json
{
  "user": {
    "id": "uuid",
    "name": "Admin Name",
    "email": "admin@example.com",
    "role": "SUPER_ADMIN",
    "status": "ACTIVE",
    "avatarUrl": null,
    "lastLoginAt": "2026-08-07T10:30:00"
  },
  "accessToken": "new-jwt-access-token",
  "refreshToken": "new-jwt-refresh-token"
}
```

### POST /api/v1/auth/logout
Logout the current session.

Request body:
```json
{
  "refreshToken": "jwt-refresh-token"
}
```

Response `data`:
```json
null
```

---

## 2) Admins

### GET /api/v1/admins
Get all admins.

Response `data`:
```json
[
  {
    "id": "uuid",
    "name": "Admin Name",
    "email": "admin@example.com",
    "role": "SUPER_ADMIN",
    "status": "ACTIVE",
    "avatarUrl": null,
    "lastLoginAt": "2026-08-07T10:30:00"
  }
]
```

### GET /api/v1/admins/{id}
Get one admin by UUID.

Response `data`:
```json
{
  "id": "uuid",
  "name": "Admin Name",
  "email": "admin@example.com",
  "role": "SUPER_ADMIN",
  "status": "ACTIVE",
  "avatarUrl": null,
  "lastLoginAt": "2026-08-07T10:30:00"
}
```

### POST /api/v1/admins
Create a new admin.

Request body:
```json
{
  "name": "New Admin",
  "email": "newadmin@example.com",
  "password": "secret123",
  "role": "CATALOGUE_MANAGER"
}
```

Response `data`:
```json
{
  "id": "uuid",
  "name": "New Admin",
  "email": "newadmin@example.com",
  "role": "CATALOGUE_MANAGER",
  "status": "ACTIVE",
  "avatarUrl": null,
  "lastLoginAt": null
}
```

### PUT /api/v1/admins/{id}
Update an existing admin.

Request body:
```json
{
  "name": "Updated Name",
  "role": "VIEWER",
  "status": "ACTIVE",
  "avatarUrl": "https://example.com/avatar.png"
}
```

Response `data`:
```json
{
  "id": "uuid",
  "name": "Updated Name",
  "email": "admin@example.com",
  "role": "VIEWER",
  "status": "ACTIVE",
  "avatarUrl": "https://example.com/avatar.png",
  "lastLoginAt": "2026-08-07T10:30:00"
}
```

### DELETE /api/v1/admins/{id}
Delete an admin.

Response `data`:
```json
null
```

---

## 3) Categories

### POST /api/v1/categories
Create a category.

Content type: `multipart/form-data`

Form fields:
- `name` (string)
- `description` (string)
- `image` (file)
- `displayOrder` (number)
- `active` (boolean)

Sample request:
```text
name: Wedding Collections
description: Bridal jewelry collection
image: <file>
displayOrder: 1
active: true
```

Response `data`:
```json
{
  "id": "uuid",
  "name": "Wedding Collections",
  "slug": "wedding-collections",
  "description": "Bridal jewelry collection",
  "imageUrl": "https://example.com/uploads/category.jpg",
  "displayOrder": 1,
  "active": true,
  "createdAt": "2026-08-07T10:30:00",
  "updatedAt": "2026-08-07T10:30:00"
}
```

### PUT /api/v1/categories/{categoryId}
Update a category.

Same form fields as create.

Response `data`:
```json
{
  "id": "uuid",
  "name": "Updated Category",
  "slug": "updated-category",
  "description": "Updated description",
  "imageUrl": "https://example.com/uploads/category-updated.jpg",
  "displayOrder": 2,
  "active": false,
  "createdAt": "2026-08-07T10:30:00",
  "updatedAt": "2026-08-07T10:35:00"
}
```

### GET /api/v1/categories/{categoryId}
Get category by UUID.

Response `data`:
```json
{
  "id": "uuid",
  "name": "Wedding Collections",
  "slug": "wedding-collections",
  "description": "Bridal jewelry collection",
  "imageUrl": "https://example.com/uploads/category.jpg",
  "displayOrder": 1,
  "active": true,
  "createdAt": "2026-08-07T10:30:00",
  "updatedAt": "2026-08-07T10:30:00"
}
```

### GET /api/v1/categories/slug/{slug}
Get category by slug.

### GET /api/v1/categories
Get all categories.

Response `data`:
```json
[
  {
    "id": "uuid",
    "name": "Wedding Collections",
    "slug": "wedding-collections",
    "description": "Bridal jewelry collection",
    "imageUrl": "https://example.com/uploads/category.jpg",
    "displayOrder": 1,
    "active": true,
    "createdAt": "2026-08-07T10:30:00",
    "updatedAt": "2026-08-07T10:30:00"
  }
]
```

### GET /api/v1/categories/active
Get only active categories.

### PATCH /api/v1/categories/{categoryId}/status?active=true|false
Update category active status.

Query parameter:
- `active=true` or `active=false`

Response `data`:
```json
{
  "id": "uuid",
  "name": "Wedding Collections",
  "slug": "wedding-collections",
  "description": "Bridal jewelry collection",
  "imageUrl": "https://example.com/uploads/category.jpg",
  "displayOrder": 1,
  "active": false,
  "createdAt": "2026-08-07T10:30:00",
  "updatedAt": "2026-08-07T10:40:00"
}
```

### DELETE /api/v1/categories/{categoryId}
Delete a category.

Response `data`:
```json
null
```

---

## 4) Products

### POST /api/v1/products
Create a product.

Content type: `multipart/form-data`

Form fields:
- `code` (string)
- `title` (string)
- `subtitle` (string)
- `categoryId` (UUID)
- `purity` (enum)
- `metal` (enum)
- `grossWeight` (number)
- `netWeight` (number)
- `gemstoneWeight` (number)
- `gemstoneDetails` (string)
- `makingChargeType` (enum)
- `makingChargeValue` (number)
- `description` (string)
- `featured` (boolean)
- `newArrival` (boolean)
- `inStock` (boolean)
- `primaryImageIndex` (number)
- `tags` (array of strings)
- `images` (files)

Sample request:
```text
code: P-1001
title: Diamond Ring
title: Diamond Ring
subtitle: Premium Wedding Ring
categoryId: 11111111-1111-1111-1111-111111111111
purity: K18
metal: GOLD
grossWeight: 10.5
netWeight: 9.2
gemstoneWeight: 1.3
gemstoneDetails: Diamond stone
makingChargeType: PERCENTAGE
makingChargeValue: 5
featured: true
newArrival: true
inStock: true
primaryImageIndex: 0
tags: ["ring","wedding"]
images: <file1>, <file2>
```

Response `data`:
```json
{
  "id": "uuid",
  "code": "P-1001",
  "title": "Diamond Ring",
  "subtitle": "Premium Wedding Ring",
  "categoryId": "uuid",
  "categoryName": "Wedding Collections",
  "purity": "K18",
  "metal": "GOLD",
  "grossWeight": 10.5,
  "netWeight": 9.2,
  "gemstoneWeight": 1.3,
  "gemstoneDetails": "Diamond stone",
  "makingChargeType": "PERCENTAGE",
  "makingChargeValue": 5,
  "description": "Premium product",
  "featured": true,
  "newArrival": true,
  "inStock": true,
  "primaryImageIndex": 0,
  "tags": ["ring", "wedding"],
  "imageUrls": ["https://example.com/uploads/1.jpg"],
  "createdAt": "2026-08-07T10:30:00",
  "updatedAt": "2026-08-07T10:30:00"
}
```

### PUT /api/v1/products/{productId}
Update a product.

Same form fields as create.

### GET /api/v1/products/{productId}
Get one product by UUID.

Response `data`:
```json
{
  "id": "uuid",
  "code": "P-1001",
  "title": "Diamond Ring",
  "subtitle": "Premium Wedding Ring",
  "categoryId": "uuid",
  "categoryName": "Wedding Collections",
  "purity": "K18",
  "metal": "GOLD",
  "grossWeight": 10.5,
  "netWeight": 9.2,
  "gemstoneWeight": 1.3,
  "gemstoneDetails": "Diamond stone",
  "makingChargeType": "PERCENTAGE",
  "makingChargeValue": 5,
  "description": "Premium product",
  "featured": true,
  "newArrival": true,
  "inStock": true,
  "primaryImageIndex": 0,
  "tags": ["ring", "wedding"],
  "imageUrls": ["https://example.com/uploads/1.jpg"],
  "createdAt": "2026-08-07T10:30:00",
  "updatedAt": "2026-08-07T10:30:00"
}
```

### GET /api/v1/products
Get a paginated and filterable list of products.

Query params:
- `search`
- `categoryId`
- `purity`
- `metal`
- `minWeight`
- `maxWeight`
- `featured`
- `newArrival`
- `inStock`
- `page` (default `0`)
- `limit` (default `10`)
- `sort` (default `createdAt,DESC`)

Response `data`:
```json
{
  "items": [
    {
      "id": "uuid",
      "code": "P-1001",
      "title": "Diamond Ring",
      "categoryName": "Wedding Collections",
      "primaryImageUrl": "https://example.com/uploads/1.jpg",
      "featured": true,
      "newArrival": true,
      "inStock": true
    }
  ],
  "total": 1,
  "page": 0,
  "limit": 10,
  "totalPages": 1
}
```

### DELETE /api/v1/products/{productId}
Delete a product.

Response `data`:
```json
null
```

---

## 5) Shop Info

### GET /api/v1/shop-info
Get shop information.

Response `data`:
```json
{
  "id": "uuid",
  "name": "Jagadish Jewellers",
  "tagline": "Trusted jewelry store",
  "address": "Main Street, City",
  "phone": "+91-9876543210",
  "altPhone": null,
  "email": "info@jagadishjewellers.com",
  "whatsapp": "+91-9876543210",
  "workingHours": "10:00 AM - 8:00 PM",
  "googleMapsEmbedUrl": "https://maps.google.com/..",
  "showroomFeatures": ["Home delivery", "Certified jewelry"],
  "instagramUrl": "https://instagram.com/..",
  "facebookUrl": "https://facebook.com/..",
  "createdYear": 2020,
  "createdAt": "2026-08-07T10:30:00",
  "updatedAt": "2026-08-07T10:30:00"
}
```

### PUT /api/v1/shop-info
Update shop information.

Request body:
```json
{
  "name": "Jagadish Jewellers",
  "tagline": "Trusted jewelry store",
  "address": "Main Street, City",
  "phone": "+91-9876543210",
  "altPhone": null,
  "email": "info@jagadishjewellers.com",
  "whatsapp": "+91-9876543210",
  "workingHours": "10:00 AM - 8:00 PM",
  "googleMapsEmbedUrl": "https://maps.google.com/..",
  "showroomFeatures": ["Home delivery", "Certified jewelry"],
  "instagramUrl": "https://instagram.com/..",
  "facebookUrl": "https://facebook.com/..",
  "createdYear": 2020
}
```

Response `data`:
```json
{
  "id": "uuid",
  "name": "Jagadish Jewellers",
  "tagline": "Trusted jewelry store",
  "address": "Main Street, City",
  "phone": "+91-9876543210",
  "altPhone": null,
  "email": "info@jagadishjewellers.com",
  "whatsapp": "+91-9876543210",
  "workingHours": "10:00 AM - 8:00 PM",
  "googleMapsEmbedUrl": "https://maps.google.com/..",
  "showroomFeatures": ["Home delivery", "Certified jewelry"],
  "instagramUrl": "https://instagram.com/..",
  "facebookUrl": "https://facebook.com/..",
  "createdYear": 2020,
  "createdAt": "2026-08-07T10:30:00",
  "updatedAt": "2026-08-07T10:35:00"
}
```

---

## 6) Pricing

### GET /api/v1/pricing
Get pricing configuration.

Response `data`:
```json
{
  "rates": [
    {
      "id": "uuid",
      "metalType": "GOLD",
      "purity": "K18",
      "ratePerGram": 4500,
      "currency": "INR",
      "updatedBy": "admin@example.com",
      "lastUpdated": "2026-08-07T10:30:00"
    }
  ],
  "defaultMakingChargePercent": 5,
  "gstPercent": 3,
  "currency": "INR",
  "lastUpdated": "2026-08-07T10:30:00"
}
```

### PUT /api/v1/pricing
Update pricing configuration.

Request body:
```json
{
  "defaultMakingChargePercent": 5,
  "gstPercent": 3,
  "currency": "INR",
  "rates": [
    {
      "metalType": "GOLD",
      "purity": "K18",
      "ratePerGram": 4500
    }
  ]
}
```

Response `data`:
```json
{
  "rates": [
    {
      "id": "uuid",
      "metalType": "GOLD",
      "purity": "K18",
      "ratePerGram": 4500,
      "currency": "INR",
      "updatedBy": "admin@example.com",
      "lastUpdated": "2026-08-07T10:35:00"
    }
  ],
  "defaultMakingChargePercent": 5,
  "gstPercent": 3,
  "currency": "INR",
  "lastUpdated": "2026-08-07T10:35:00"
}
```

---

## 7) Activity Logs

### GET /api/v1/activity-logs
Get paginated activity logs.

Query params / filter fields:
- `performedById`
- `action`
- `entityType`
- `from` (date)
- `to` (date)
- page and size parameters from Spring pagination

Response `data`:
```json
{
  "content": [
    {
      "id": "uuid",
      "performedById": "uuid",
      "performedByName": "Admin Name",
      "action": "CREATE",
      "entityType": "PRODUCT",
      "targetEntityId": "uuid",
      "title": "Product created",
      "description": "Product created successfully",
      "ipAddress": "127.0.0.1",
      "createdAt": "2026-08-07T10:30:00"
    }
  ],
  "pageable": {},
  "totalElements": 1,
  "totalPages": 1,
  "size": 20,
  "number": 0
}
```

---

## Suggested frontend usage
- Use the response wrapper as the standard contract for every UI call.
- For forms, send multipart data for category and product create/update endpoints.
- For the product list, use the `items`, `total`, `page`, `limit`, and `totalPages` fields for pagination UI.
- If you want, I can also turn this into a frontend-ready TypeScript interface file next.

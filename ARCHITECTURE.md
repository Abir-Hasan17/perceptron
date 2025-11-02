# 📊 Project Architecture Diagram

## System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        CLIENT (Browser)                         │
│                                                                 │
│  ┌─────────────────────────────────────────────────────────┐  │
│  │              Next.js 14 Frontend                        │  │
│  │                                                         │  │
│  │  ├── App Router (Page-based routing)                   │  │
│  │  ├── TypeScript (Type safety)                          │  │
│  │  ├── TailwindCSS (Styling)                            │  │
│  │  └── Redux Toolkit (State management)                  │  │
│  │      ├── Auth State (user, session)                    │  │
│  │      ├── Cart State (shopping cart)                    │  │
│  │      └── RTK Query (API calls)                         │  │
│  └─────────────────────────────────────────────────────────┘  │
└────────────────────────┬────────────────────────────────────────┘
                         │
                         │ HTTP/HTTPS + Cookies
                         │ (Access Token + Refresh Token)
                         │
┌────────────────────────▼────────────────────────────────────────┐
│                      API GATEWAY                                │
│                                                                 │
│  ┌─────────────────────────────────────────────────────────┐  │
│  │             Express.js Backend                          │  │
│  │                                                         │  │
│  │  ├── Middleware Layer                                   │  │
│  │  │   ├── CORS (Cross-origin)                          │  │
│  │  │   ├── Cookie Parser                                 │  │
│  │  │   ├── Authentication (JWT)                          │  │
│  │  │   ├── Authorization (Role-based)                    │  │
│  │  │   ├── File Upload (Multer)                          │  │
│  │  │   └── Error Handler                                 │  │
│  │  │                                                      │  │
│  │  ├── Routes Layer                                       │  │
│  │  │   ├── /api/auth/*                                   │  │
│  │  │   ├── /api/products/*                               │  │
│  │  │   ├── /api/orders/*                                 │  │
│  │  │   └── /api/users/*                                  │  │
│  │  │                                                      │  │
│  │  ├── Controllers Layer                                  │  │
│  │  │   ├── authController (login, register, refresh)     │  │
│  │  │   ├── productController (CRUD operations)           │  │
│  │  │   ├── orderController (lifecycle management)        │  │
│  │  │   └── userController (admin operations)             │  │
│  │  │                                                      │  │
│  │  ├── Validators Layer                                   │  │
│  │  │   └── Zod Schemas (input validation)                │  │
│  │  │                                                      │  │
│  │  └── Models Layer                                       │  │
│  │      ├── User (roles, auth)                            │  │
│  │      ├── Product (inventory)                           │  │
│  │      ├── Order (transactions)                          │  │
│  │      └── Review (feedback)                             │  │
│  └─────────────────────────────────────────────────────────┘  │
└────────────────────────┬────────────────────────────────────────┘
                         │
                         │ Mongoose ODM
                         │
┌────────────────────────▼────────────────────────────────────────┐
│                     DATABASE LAYER                              │
│                                                                 │
│  ┌─────────────────────────────────────────────────────────┐  │
│  │                MongoDB Database                         │  │
│  │                                                         │  │
│  │  Collections:                                           │  │
│  │  ├── users (authentication, roles, profiles)           │  │
│  │  ├── products (catalog, pricing, media)                │  │
│  │  ├── orders (transactions, status, history)            │  │
│  │  └── reviews (ratings, comments)                       │  │
│  │                                                         │  │
│  │  Indexes:                                               │  │
│  │  ├── email (unique, for fast lookup)                   │  │
│  │  ├── category + price (for filtering)                  │  │
│  │  ├── seller + createdAt (for seller queries)           │  │
│  │  └── text search (product titles/descriptions)         │  │
│  └─────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘

                               │
                               │ (Optional)
                               │
                   ┌───────────▼────────────┐
                   │   Cloudinary CDN       │
                   │   (Image/Video Storage)│
                   └────────────────────────┘
```

## Data Flow

### 1. User Authentication Flow

```
User Input → Frontend Form → Validation (Zod) → API Request
    ↓
Backend receives → Zod validation → Controller → Model
    ↓
Database query → Password check (bcrypt) → JWT generation
    ↓
Response with tokens → Set HTTP-only cookies → Frontend updates state
    ↓
User logged in → Access token in cookie → Protected routes accessible
```

### 2. Product Browse Flow

```
User visits shop → Frontend requests products → API call via RTK Query
    ↓
Backend receives → Apply filters (category, price, search)
    ↓
MongoDB query with indexes → Results with pagination
    ↓
Response to frontend → Redux state update → UI renders products
```

### 3. Order Creation Flow

```
User adds to cart → Cart state (Redux) → Proceeds to checkout
    ↓
Checkout form → Shipping details → Payment method
    ↓
API request with order data → Backend validation
    ↓
Verify products & stock → Calculate total → Create order
    ↓
Update product stock → Save order → Status: Pending Approval
    ↓
Response to user → Clear cart → Redirect to order tracking
```

### 4. Order Lifecycle Flow

```
Buyer places order → Status: PENDING_APPROVAL
    ↓
Seller reviews → Approves → Status: PROCESSING
    ↓
Seller prepares → Ships → Status: OUT_FOR_DELIVERY
    ↓
Buyer receives → Confirms → Status: COMPLETED
    │
    └─> Each status change recorded in statusHistory with timestamp
```

## Technology Stack

### Frontend Stack

```
┌─────────────────────────────────────┐
│         Next.js 14                  │
│         (App Router)                │
├─────────────────────────────────────┤
│         TypeScript                  │
│      (Type Safety Layer)            │
├─────────────────────────────────────┤
│       Redux Toolkit                 │
│      (State Management)             │
│  ┌──────────────────────────────┐  │
│  │    RTK Query (API Layer)     │  │
│  └──────────────────────────────┘  │
├─────────────────────────────────────┤
│       React Hook Form               │
│    (Form State Management)          │
├─────────────────────────────────────┤
│           Zod                       │
│    (Schema Validation)              │
├─────────────────────────────────────┤
│       TailwindCSS                   │
│      (Utility Styling)              │
└─────────────────────────────────────┘
```

### Backend Stack

```
┌─────────────────────────────────────┐
│         Express.js                  │
│       (Web Framework)               │
├─────────────────────────────────────┤
│         TypeScript                  │
│      (Type Safety Layer)            │
├─────────────────────────────────────┤
│         Mongoose                    │
│         (MongoDB ODM)               │
├─────────────────────────────────────┤
│      JSON Web Tokens                │
│      (Authentication)               │
│  ┌──────────────────────────────┐  │
│  │  Access Token (15 min)       │  │
│  │  Refresh Token (7 days)      │  │
│  └──────────────────────────────┘  │
├─────────────────────────────────────┤
│           Zod                       │
│    (Input Validation)               │
├─────────────────────────────────────┤
│         Bcrypt.js                   │
│    (Password Hashing)               │
├─────────────────────────────────────┤
│         Multer                      │
│      (File Uploads)                 │
└─────────────────────────────────────┘
```

## User Roles & Permissions

```
┌──────────────────────────────────────────────────────────────┐
│                        ADMIN                                 │
├──────────────────────────────────────────────────────────────┤
│ ✓ View all users (buyers, sellers)                          │
│ ✓ Ban/suspend user accounts                                 │
│ ✓ View all orders across platform                           │
│ ✓ Access analytics (optional)                               │
│ ✓ Platform-wide settings                                    │
└──────────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────────┐
│                       SELLER                                 │
├──────────────────────────────────────────────────────────────┤
│ Sub-roles:                                                   │
│  ┌─────────────────────────────────────────────────────┐   │
│  │ MANAGER: Full access to products & orders           │   │
│  └─────────────────────────────────────────────────────┘   │
│  ┌─────────────────────────────────────────────────────┐   │
│  │ ACCOUNTANT: View orders & payment info              │   │
│  └─────────────────────────────────────────────────────┘   │
│  ┌─────────────────────────────────────────────────────┐   │
│  │ INVENTORY: Add/edit products only                   │   │
│  └─────────────────────────────────────────────────────┘   │
├──────────────────────────────────────────────────────────────┤
│ ✓ Add/edit/delete own products                              │
│ ✓ Upload product images (up to 5)                           │
│ ✓ Upload product video (1 per product)                      │
│ ✓ Set prices and discounts                                  │
│ ✓ Manage stock levels                                       │
│ ✓ View own orders                                           │
│ ✓ Approve/reject orders                                     │
│ ✓ Update order status                                       │
└──────────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────────┐
│                        BUYER                                 │
├──────────────────────────────────────────────────────────────┤
│ ✓ Browse all products                                       │
│ ✓ Search & filter products                                  │
│ ✓ View product details                                      │
│ ✓ Add products to cart                                      │
│ ✓ Place orders (COD)                                        │
│ ✓ Track order status                                        │
│ ✓ View order history                                        │
│ ✓ Leave reviews (optional)                                  │
└──────────────────────────────────────────────────────────────┘
```

## File Structure Tree

```
Perceptron/
│
├── README.md                    ← Main documentation
├── PROJECT_SUMMARY.md          ← Technical details
├── QUICKSTART.md               ← 5-minute setup
├── IMPLEMENTATION_STATUS.md    ← Current state
├── CHECKLIST.md                ← Feature checklist
├── ARCHITECTURE.md             ← This file
├── .gitignore                  ← Git ignore rules
│
├── backend/                    ← Backend application
│   ├── .env                    ← Environment variables (local)
│   ├── .env.example            ← Environment template
│   ├── .gitignore
│   ├── package.json            ← Dependencies
│   ├── tsconfig.json           ← TypeScript config
│   ├── nodemon.json            ← Dev server config
│   │
│   └── src/
│       ├── server.ts           ← Entry point
│       │
│       ├── config/
│       │   └── database.ts     ← MongoDB connection
│       │
│       ├── models/
│       │   ├── user.model.ts
│       │   ├── product.model.ts
│       │   ├── order.model.ts
│       │   └── review.model.ts
│       │
│       ├── controllers/
│       │   ├── auth.controller.ts
│       │   ├── user.controller.ts
│       │   ├── product.controller.ts
│       │   └── order.controller.ts
│       │
│       ├── routes/
│       │   ├── auth.routes.ts
│       │   ├── user.routes.ts
│       │   ├── product.routes.ts
│       │   └── order.routes.ts
│       │
│       ├── middleware/
│       │   ├── auth.middleware.ts
│       │   ├── error.middleware.ts
│       │   └── upload.middleware.ts
│       │
│       ├── validators/
│       │   └── index.ts
│       │
│       └── utils/
│           ├── jwt.utils.ts
│           └── seed.ts
│
└── frontend/                   ← Frontend application
    ├── .env.local              ← Environment variables (local)
    ├── .env.example            ← Environment template
    ├── .gitignore
    ├── package.json            ← Dependencies
    ├── tsconfig.json           ← TypeScript config
    ├── next.config.js          ← Next.js config
    ├── tailwind.config.js      ← TailwindCSS config
    ├── postcss.config.js       ← PostCSS config
    │
    └── src/
        ├── app/
        │   ├── layout.tsx      ← Root layout
        │   ├── page.tsx        ← Home page
        │   ├── globals.css     ← Global styles
        │   │
        │   └── auth/
        │       └── login/
        │           └── page.tsx
        │
        ├── components/
        │   └── Providers.tsx   ← Redux Provider
        │
        └── store/
            ├── index.ts        ← Store config
            │
            ├── api/
            │   ├── apiSlice.ts
            │   ├── authApi.ts
            │   ├── productApi.ts
            │   ├── orderApi.ts
            │   └── userApi.ts
            │
            └── slices/
                ├── authSlice.ts
                └── cartSlice.ts
```

## Database Schema

### Users Collection

```javascript
{
  _id: ObjectId,
  name: String,
  email: String (unique),
  password: String (hashed),
  role: "admin" | "seller" | "buyer",
  sellerRole: "manager" | "accountant" | "inventory_staff" (if seller),
  status: "active" | "suspended" | "banned",
  phone: String,
  address: String,
  createdAt: Date,
  updatedAt: Date
}
```

### Products Collection

```javascript
{
  _id: ObjectId,
  title: String,
  description: String,
  category: String,
  price: Number,
  discountedPrice: Number,
  discountEndDate: Date,
  images: [String], // up to 5 URLs
  previewVideo: String,
  seller: ObjectId (ref: User),
  stock: Number,
  isActive: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

### Orders Collection

```javascript
{
  _id: ObjectId,
  orderNumber: String (unique),
  buyer: ObjectId (ref: User),
  seller: ObjectId (ref: User),
  items: [{
    product: ObjectId (ref: Product),
    title: String,
    price: Number,
    quantity: Number,
    image: String
  }],
  totalAmount: Number,
  shippingAddress: {
    name: String,
    phone: String,
    address: String
  },
  paymentMethod: "cash_on_delivery" | "bkash",
  paymentStatus: "pending" | "paid" | "failed",
  status: "pending_approval" | "processing" | "out_for_delivery" | "completed" | "cancelled" | "rejected",
  statusHistory: [{
    status: String,
    timestamp: Date,
    note: String
  }],
  createdAt: Date,
  updatedAt: Date
}
```

### Reviews Collection

```javascript
{
  _id: ObjectId,
  product: ObjectId (ref: Product),
  buyer: ObjectId (ref: User),
  order: ObjectId (ref: Order),
  rating: Number (1-5),
  comment: String,
  createdAt: Date,
  updatedAt: Date
}
```

---

**This architecture is:**

- ✅ Scalable (can handle growth)
- ✅ Secure (JWT, bcrypt, validation)
- ✅ Maintainable (modular design)
- ✅ Performant (indexed queries)
- ✅ Production-ready (error handling, logging)

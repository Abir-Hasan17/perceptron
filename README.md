# E-Commerce Platform

A full-stack e-commerce web application built with Next.js 14+, Express.js, and MongoDB. The platform supports three user types: Admin, Seller, and Buyer, with comprehensive product management, order processing, and user administration features.

## 🚀 Features

### For Buyers

- Browse and search products by category, name, and price
- View detailed product information with images and videos
- Add products to cart and manage quantities
- Checkout with Cash on Delivery (COD)
- Track order status in real-time
- View order history
- Leave product reviews and ratings (optional)

### For Sellers

- Add, edit, and delete products
- Upload multiple product images and preview videos
- Manage product inventory and pricing
- Set discounted prices with countdown timers
- View and manage orders
- Update order status (Processing, Out for Delivery, Completed)
- Role-based access control (Manager, Accountant, Inventory Staff)

### For Admins

- View all registered users (buyers and sellers)
- Ban or suspend user accounts
- Manage platform-wide settings
- Role-based access control
- View analytics dashboard (optional)

## 🛠️ Tech Stack

### Frontend

- **Framework:** Next.js 14+ with App Router
- **Language:** TypeScript
- **State Management:** Redux Toolkit with RTK Query
- **Styling:** TailwindCSS
- **Form Handling:** React Hook Form + Zod
- **Authentication:** Cookie-based with refresh token mechanism

### Backend

- **Framework:** Express.js
- **Language:** TypeScript
- **Database:** MongoDB with Mongoose
- **Authentication:** JWT (access and refresh tokens)
- **Validation:** Zod
- **File Upload:** Multer with Cloudinary support
- **Architecture:** Modular service-based separation

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- Node.js (v18 or higher)
- npm or yarn
- MongoDB (local or MongoDB Atlas account)
- Git

## ⚙️ Installation & Setup

### 1. Clone the Repository

```bash
git clone <your-repository-url>
cd Perceptron
```

### 2. Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Create .env file from example
copy .env.example .env

# Edit .env file with your configuration
# MONGODB_URI=your_mongodb_connection_string
# JWT_ACCESS_SECRET=your_secret_key
# JWT_REFRESH_SECRET=your_refresh_secret_key
# (Optional) CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET

# Seed the database with initial data
npm run seed

# Start development server
npm run dev
```

The backend server will start at `http://localhost:5000`

### 3. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Create .env.local file from example
copy .env.example .env.local

# Edit .env.local file
# NEXT_PUBLIC_API_URL=http://localhost:5000/api

# Start development server
npm run dev
```

The frontend application will start at `http://localhost:3000`

## 🗄️ Database Seeding

The seed script creates the following test accounts:

**Admin Account:**

- Email: admin@example.com
- Password: admin123

**Seller Accounts:**

- Email: seller1@example.com / Password: seller123
- Email: seller2@example.com / Password: seller123

**Buyer Accounts:**

- Email: buyer1@example.com / Password: buyer123
- Email: buyer2@example.com / Password: buyer123

The seed script also creates 6 sample products across different categories.

## 📁 Project Structure

```
Perceptron/
├── backend/
│   ├── src/
│   │   ├── config/          # Database configuration
│   │   ├── controllers/     # Request handlers
│   │   ├── middleware/      # Auth, error handling, uploads
│   │   ├── models/          # Mongoose schemas
│   │   ├── routes/          # API routes
│   │   ├── utils/           # Helper functions, seed data
│   │   ├── validators/      # Zod schemas
│   │   └── server.ts        # Entry point
│   ├── package.json
│   ├── tsconfig.json
│   └── .env.example
│
└── frontend/
    ├── src/
    │   ├── app/             # Next.js app router pages
    │   ├── components/      # Reusable components
    │   ├── store/           # Redux store, slices, API
    │   │   ├── api/         # RTK Query API slices
    │   │   └── slices/      # Redux slices
    │   └── types/           # TypeScript types
    ├── package.json
    ├── tsconfig.json
    ├── tailwind.config.js
    └── .env.example
```

## 🔐 Authentication Flow

1. User registers or logs in
2. Backend generates access token (15min) and refresh token (7 days)
3. Tokens are stored in HTTP-only cookies
4. Access token is used for API authentication
5. Refresh token automatically renews expired access tokens
6. Logout clears all tokens

## 📊 Order Lifecycle

| Status             | Triggered By | Description                      |
| ------------------ | ------------ | -------------------------------- |
| Pending Approval   | Buyer        | After checkout                   |
| Processing         | Seller       | After seller approves            |
| Out for Delivery   | Seller       | When dispatched                  |
| Completed          | Seller       | After delivery confirmation      |
| Cancelled/Rejected | Seller       | If order is invalid or cancelled |

## 🔌 API Endpoints

### Authentication

- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user
- `POST /api/auth/refresh` - Refresh access token
- `GET /api/auth/me` - Get current user

### Products

- `GET /api/products` - Get all products (with filters)
- `GET /api/products/:id` - Get product by ID
- `POST /api/products` - Create product (Seller only)
- `PUT /api/products/:id` - Update product (Seller only)
- `DELETE /api/products/:id` - Delete product (Seller only)
- `GET /api/products/seller/my-products` - Get seller's products

### Orders

- `POST /api/orders` - Create order (Buyer only)
- `GET /api/orders/buyer/my-orders` - Get buyer's orders
- `GET /api/orders/seller/my-orders` - Get seller's orders
- `GET /api/orders/:id` - Get order by ID
- `PATCH /api/orders/:id/status` - Update order status (Seller only)
- `GET /api/orders` - Get all orders (Admin only)

### Users

- `GET /api/users` - Get all users (Admin only)
- `GET /api/users/:id` - Get user by ID
- `PATCH /api/users/:id/status` - Update user status (Admin only)
- `PATCH /api/users/profile/me` - Update own profile

## 🚢 Deployment

### Backend Deployment (Render/Railway/Heroku)

1. Create account on deployment platform
2. Connect your GitHub repository
3. Set environment variables
4. Deploy

### Frontend Deployment (Vercel)

1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Follow prompts to deploy
4. Set environment variables in Vercel dashboard

## 🧪 Testing

Run the backend development server:

```bash
cd backend
npm run dev
```

Run the frontend development server:

```bash
cd frontend
npm run dev
```

Visit `http://localhost:3000` and test:

1. User registration and login
2. Product browsing and search
3. Adding items to cart
4. Checkout and order placement
5. Order tracking
6. Seller product management
7. Admin user management

## 🌟 Optional Bonus Features Implemented

- ✅ JWT Refresh Token mechanism
- ✅ Role-based access control
- ✅ Modular backend architecture
- ✅ TypeScript throughout
- ✅ Zod validation
- ✅ Redux Toolkit with RTK Query
- ✅ Cookie-based authentication
- ✅ Multiple image uploads
- ✅ Video preview support
- ✅ Order status history with timestamps
- ✅ Product discount with countdown
- ✅ Seller role permissions (Manager, Accountant, Inventory Staff)

## 📝 Environment Variables

### Backend (.env)

```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ecommerce
JWT_ACCESS_SECRET=your_secret_key
JWT_REFRESH_SECRET=your_refresh_secret_key
JWT_ACCESS_EXPIRY=15m
JWT_REFRESH_EXPIRY=7d
CLOUDINARY_CLOUD_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
```

### Frontend (.env.local)

```
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 👨‍💻 Author

Your Name

- GitHub: [@yourusername](https://github.com/yourusername)
- Email: your.email@example.com

## 🙏 Acknowledgments

- Next.js Documentation
- Express.js Documentation
- MongoDB Documentation
- Redux Toolkit Documentation
- TailwindCSS Documentation

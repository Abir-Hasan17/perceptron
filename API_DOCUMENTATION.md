# API Documentation

Base URL: `http://localhost:5000/api`

## Authentication Endpoints

### Register New User

```http
POST /auth/register
Content-Type: application/json

Request Body:
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "buyer",              // "admin" | "seller" | "buyer"
  "sellerRole": "manager",      // Optional, required if role is "seller"
  "phone": "1234567890",        // Optional
  "address": "123 Main St"      // Optional
}

Response (201):
{
  "message": "User registered successfully",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "buyer"
  }
}
```

### Login

```http
POST /auth/login
Content-Type: application/json

Request Body:
{
  "email": "john@example.com",
  "password": "password123"
}

Response (200):
{
  "message": "Login successful",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "buyer"
  }
}

Sets Cookies:
- accessToken (HttpOnly, 15 min expiry)
- refreshToken (HttpOnly, 7 days expiry)
```

### Logout

```http
POST /auth/logout

Response (200):
{
  "message": "Logout successful"
}

Clears Cookies:
- accessToken
- refreshToken
```

### Refresh Token

```http
POST /auth/refresh

Response (200):
{
  "message": "Token refreshed successfully"
}

Updates Cookie:
- accessToken (new token)
```

### Get Current User

```http
GET /auth/me
Cookie: accessToken=<token>

Response (200):
{
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "buyer",
    "phone": "1234567890",
    "address": "123 Main St"
  }
}
```

## Product Endpoints

### Get All Products

```http
GET /products?category=Electronics&search=phone&minPrice=100&maxPrice=1000&page=1&limit=12

Query Parameters:
- category (optional): Filter by category
- search (optional): Text search in title/description
- minPrice (optional): Minimum price filter
- maxPrice (optional): Maximum price filter
- page (optional, default: 1): Page number
- limit (optional, default: 12): Items per page

Response (200):
{
  "products": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "title": "Wireless Headphones",
      "description": "High-quality wireless headphones",
      "category": "Electronics",
      "price": 3500,
      "discountedPrice": 2999,
      "discountEndDate": "2024-12-31T23:59:59.000Z",
      "images": ["url1.jpg", "url2.jpg"],
      "previewVideo": "video.mp4",
      "seller": {
        "_id": "507f1f77bcf86cd799439012",
        "name": "Seller One",
        "email": "seller1@example.com"
      },
      "stock": 50,
      "isActive": true,
      "createdAt": "2024-01-01T00:00:00.000Z",
      "updatedAt": "2024-01-01T00:00:00.000Z"
    }
  ],
  "pagination": {
    "total": 25,
    "page": 1,
    "pages": 3
  }
}
```

### Get Product by ID

```http
GET /products/:id

Response (200):
{
  "product": {
    "_id": "507f1f77bcf86cd799439011",
    "title": "Wireless Headphones",
    "description": "High-quality wireless headphones",
    "category": "Electronics",
    "price": 3500,
    "discountedPrice": 2999,
    "discountEndDate": "2024-12-31T23:59:59.000Z",
    "images": ["url1.jpg", "url2.jpg"],
    "previewVideo": "video.mp4",
    "seller": {
      "_id": "507f1f77bcf86cd799439012",
      "name": "Seller One",
      "email": "seller1@example.com",
      "phone": "01712345678"
    },
    "stock": 50,
    "isActive": true,
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
}
```

### Create Product (Seller Only)

```http
POST /products
Cookie: accessToken=<seller-token>
Content-Type: multipart/form-data

Form Data:
- title: "Wireless Headphones"
- description: "High-quality wireless headphones"
- category: "Electronics"
- price: 3500
- discountedPrice: 2999 (optional)
- discountEndDate: "2024-12-31" (optional)
- stock: 50
- images: [file1, file2, ...] (max 5)
- previewVideo: file (optional, max 1)

Response (201):
{
  "message": "Product created successfully",
  "product": { ... }
}
```

### Update Product (Seller Only)

```http
PUT /products/:id
Cookie: accessToken=<seller-token>
Content-Type: multipart/form-data

Form Data: (same as create, all fields optional)

Response (200):
{
  "message": "Product updated successfully",
  "product": { ... }
}
```

### Delete Product (Seller Only)

```http
DELETE /products/:id
Cookie: accessToken=<seller-token>

Response (200):
{
  "message": "Product deleted successfully"
}

Note: This is a soft delete (sets isActive to false)
```

### Get Seller's Products

```http
GET /products/seller/my-products
Cookie: accessToken=<seller-token>

Response (200):
{
  "products": [ ... ]
}
```

## Order Endpoints

### Create Order (Buyer Only)

```http
POST /orders
Cookie: accessToken=<buyer-token>
Content-Type: application/json

Request Body:
{
  "items": [
    {
      "product": "507f1f77bcf86cd799439011",
      "quantity": 2
    }
  ],
  "shippingAddress": {
    "name": "John Doe",
    "phone": "1234567890",
    "address": "123 Main St, City"
  },
  "paymentMethod": "cash_on_delivery"  // or "bkash"
}

Response (201):
{
  "message": "Order created successfully",
  "order": {
    "_id": "507f1f77bcf86cd799439013",
    "orderNumber": "ORD-1234567890-1",
    "buyer": { ... },
    "seller": { ... },
    "items": [ ... ],
    "totalAmount": 5998,
    "shippingAddress": { ... },
    "paymentMethod": "cash_on_delivery",
    "paymentStatus": "pending",
    "status": "pending_approval",
    "statusHistory": [
      {
        "status": "pending_approval",
        "timestamp": "2024-01-01T00:00:00.000Z"
      }
    ],
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
}
```

### Get Buyer's Orders

```http
GET /orders/buyer/my-orders
Cookie: accessToken=<buyer-token>

Response (200):
{
  "orders": [ ... ]
}
```

### Get Seller's Orders

```http
GET /orders/seller/my-orders?status=pending_approval
Cookie: accessToken=<seller-token>

Query Parameters:
- status (optional): Filter by order status

Response (200):
{
  "orders": [ ... ]
}
```

### Get Order by ID

```http
GET /orders/:id
Cookie: accessToken=<token>

Response (200):
{
  "order": {
    "_id": "507f1f77bcf86cd799439013",
    "orderNumber": "ORD-1234567890-1",
    "buyer": {
      "_id": "507f1f77bcf86cd799439011",
      "name": "John Doe",
      "email": "john@example.com",
      "phone": "1234567890"
    },
    "seller": { ... },
    "items": [
      {
        "product": { ... },
        "title": "Wireless Headphones",
        "price": 2999,
        "quantity": 2,
        "image": "url.jpg"
      }
    ],
    "totalAmount": 5998,
    "shippingAddress": { ... },
    "paymentMethod": "cash_on_delivery",
    "paymentStatus": "pending",
    "status": "processing",
    "statusHistory": [
      {
        "status": "pending_approval",
        "timestamp": "2024-01-01T00:00:00.000Z"
      },
      {
        "status": "processing",
        "timestamp": "2024-01-01T01:00:00.000Z",
        "note": "Order approved by seller"
      }
    ],
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T01:00:00.000Z"
  }
}
```

### Update Order Status (Seller Only)

```http
PATCH /orders/:id/status
Cookie: accessToken=<seller-token>
Content-Type: application/json

Request Body:
{
  "status": "processing",  // or "out_for_delivery", "completed", "rejected", "cancelled"
  "note": "Order approved and being prepared" (optional)
}

Response (200):
{
  "message": "Order status updated successfully",
  "order": { ... }
}
```

### Get All Orders (Admin Only)

```http
GET /orders?status=pending_approval&seller=507f1f77bcf86cd799439012
Cookie: accessToken=<admin-token>

Query Parameters:
- status (optional): Filter by status
- seller (optional): Filter by seller ID
- buyer (optional): Filter by buyer ID

Response (200):
{
  "orders": [ ... ]
}
```

## User Endpoints

### Get All Users (Admin Only)

```http
GET /users?role=seller&status=active&search=john
Cookie: accessToken=<admin-token>

Query Parameters:
- role (optional): Filter by role
- status (optional): Filter by status
- search (optional): Search by name or email

Response (200):
{
  "users": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "buyer",
      "status": "active",
      "phone": "1234567890",
      "address": "123 Main St",
      "createdAt": "2024-01-01T00:00:00.000Z",
      "updatedAt": "2024-01-01T00:00:00.000Z"
    }
  ]
}
```

### Get User by ID

```http
GET /users/:id
Cookie: accessToken=<token>

Response (200):
{
  "user": { ... }
}
```

### Update User Status (Admin Only)

```http
PATCH /users/:id/status
Cookie: accessToken=<admin-token>
Content-Type: application/json

Request Body:
{
  "status": "suspended"  // or "active", "banned"
}

Response (200):
{
  "message": "User suspended successfully",
  "user": { ... }
}
```

### Update Own Profile

```http
PATCH /users/profile/me
Cookie: accessToken=<token>
Content-Type: application/json

Request Body:
{
  "name": "John Updated",
  "phone": "9876543210",
  "address": "456 New St"
}

Response (200):
{
  "message": "Profile updated successfully",
  "user": { ... }
}
```

## Error Responses

### Validation Error

```http
Status: 400 Bad Request

{
  "message": "Validation error",
  "errors": [
    {
      "path": ["email"],
      "message": "Invalid email address"
    }
  ]
}
```

### Authentication Error

```http
Status: 401 Unauthorized

{
  "message": "Authentication required"
}
```

### Authorization Error

```http
Status: 403 Forbidden

{
  "message": "You do not have permission to access this resource"
}
```

### Not Found Error

```http
Status: 404 Not Found

{
  "message": "Product not found"
}
```

### Server Error

```http
Status: 500 Internal Server Error

{
  "message": "Internal server error"
}
```

## Status Codes Summary

- `200 OK` - Request successful
- `201 Created` - Resource created successfully
- `400 Bad Request` - Invalid input/validation error
- `401 Unauthorized` - Authentication required/invalid
- `403 Forbidden` - Insufficient permissions
- `404 Not Found` - Resource not found
- `500 Internal Server Error` - Server error

## Testing with cURL

### Register

```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","password":"test123","role":"buyer"}'
```

### Login

```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"buyer1@example.com","password":"buyer123"}' \
  -c cookies.txt
```

### Get Products

```bash
curl http://localhost:5000/api/products
```

### Get Current User

```bash
curl http://localhost:5000/api/auth/me \
  -b cookies.txt
```

## Testing with Postman

1. Import the collection
2. Set base URL variable: `{{baseUrl}}` = `http://localhost:5000/api`
3. For authenticated requests:
   - Login first
   - Cookies will be automatically saved
   - Use for subsequent requests

## Rate Limiting (Not Implemented)

For production, consider adding:

- Rate limiting middleware
- Request throttling
- API key authentication for external clients

---

**Note:** All authenticated endpoints require a valid access token in cookies. The token is automatically set upon login and cleared upon logout.

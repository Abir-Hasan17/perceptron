"use client";

import Link from "next/link";
import ProtectedRoute from "@/components/ProtectedRoute";

export default function SellerDashboard() {
  return (
    <ProtectedRoute allowedRoles={["seller"]}>
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">Seller Dashboard</h1>

        <div className="grid md:grid-cols-3 gap-6">
          <Link href="/seller/products" className="group">
            <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition">
              <div className="text-4xl mb-4">📦</div>
              <h2 className="text-xl font-semibold mb-2">My Products</h2>
              <p className="text-gray-600 mb-4">Manage your product listings</p>
              <div className="text-blue-600 font-medium group-hover:text-blue-700">
                Manage Products →
              </div>
            </div>
          </Link>

          <Link href="/seller/orders" className="group">
            <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition">
              <div className="text-4xl mb-4">📋</div>
              <h2 className="text-xl font-semibold mb-2">Orders</h2>
              <p className="text-gray-600 mb-4">
                View and manage customer orders
              </p>
              <div className="text-blue-600 font-medium group-hover:text-blue-700">
                View Orders →
              </div>
            </div>
          </Link>

          <Link href="/seller/products/new" className="group">
            <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition">
              <div className="text-4xl mb-4">➕</div>
              <h2 className="text-xl font-semibold mb-2">Add Product</h2>
              <p className="text-gray-600 mb-4">List a new product for sale</p>
              <div className="text-blue-600 font-medium group-hover:text-blue-700">
                Add New Product →
              </div>
            </div>
          </Link>
        </div>
      </div>
    </ProtectedRoute>
  );
}

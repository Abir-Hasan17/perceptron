"use client";

import Link from "next/link";
import ProtectedRoute from "@/components/ProtectedRoute";

export default function BuyerDashboard() {
  return (
    <ProtectedRoute allowedRoles={["buyer"]}>
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">Buyer Dashboard</h1>

        <div className="grid md:grid-cols-3 gap-6">
          <Link href="/products" className="group">
            <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition">
              <div className="text-4xl mb-4">🛍️</div>
              <h2 className="text-xl font-semibold mb-2">Browse Products</h2>
              <p className="text-gray-600 mb-4">
                Explore our wide range of products
              </p>
              <div className="text-blue-600 font-medium group-hover:text-blue-700">
                Start Shopping →
              </div>
            </div>
          </Link>

          <Link href="/cart" className="group">
            <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition">
              <div className="text-4xl mb-4">🛒</div>
              <h2 className="text-xl font-semibold mb-2">My Cart</h2>
              <p className="text-gray-600 mb-4">
                View and manage your shopping cart
              </p>
              <div className="text-blue-600 font-medium group-hover:text-blue-700">
                View Cart →
              </div>
            </div>
          </Link>

          <Link href="/buyer/orders" className="group">
            <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition">
              <div className="text-4xl mb-4">📦</div>
              <h2 className="text-xl font-semibold mb-2">My Orders</h2>
              <p className="text-gray-600 mb-4">Track and manage your orders</p>
              <div className="text-blue-600 font-medium group-hover:text-blue-700">
                View Orders →
              </div>
            </div>
          </Link>
        </div>
      </div>
    </ProtectedRoute>
  );
}
